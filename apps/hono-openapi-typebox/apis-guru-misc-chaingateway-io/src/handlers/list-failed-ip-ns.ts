import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ListFailedIPNsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const listFailedIpNsHandler = new Hono().post(
  '/listFailedIPNs',
  describeRoute({
    deprecated: false,
    description: 'Returns all subscriptions/IPNs created with an account.',
    operationId: 'listFailedIPNs',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              failed_ipns: [
                {
                  action: 'deposit',
                  amount: '496588.7771277759',
                  contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
                  ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
                  id: '17766',
                  timestamp: '2020-09-19 14:33:01',
                  url: 'https://yoururl.com/ipnreceiver.php',
                },
              ],
              ok: true,
            },
            schema: resolver(toStandardSchemaV1(ListFailedIPNsSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'listFailedIPNs',
    tags: ['Subscription/IPN Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
