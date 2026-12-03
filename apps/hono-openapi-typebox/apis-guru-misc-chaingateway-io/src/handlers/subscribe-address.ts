import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SubscribeAddressSchema, SubscribeAddressRequestSchema } from '../components'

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

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
  describeRoute({
    deprecated: false,
    description:
      "Creates a new subscription/IPN for the given address (and contractaddress). You will receive a notification to the given url every time a deposit is received. Unsubscribe the address before sending tokens/ETH from it or you won't get reliable notifications anymore.\r\n",
    operationId: 'subscribeAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
              ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
              ok: true,
              url: 'https://yoururl.com/ipnreceiver.php',
            },
            schema: resolver(toStandardSchemaV1(SubscribeAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'subscribeAddress',
    tags: ['Subscription/IPN Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SubscribeAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
