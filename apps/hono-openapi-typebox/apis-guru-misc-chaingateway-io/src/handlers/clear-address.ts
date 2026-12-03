import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClearAddressSchema, ClearAddressRequestSchema } from '../components'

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

export const clearAddressHandler = new Hono().post(
  '/clearAddress',
  describeRoute({
    deprecated: false,
    description:
      'Sends all available ethereum funds of an address to a specified receiver address.',
    operationId: 'clearAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              amount: 0.02300916225,
              ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
              gas: 0.0025199999999999997,
              newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
              ok: true,
              total: '0.025529162250000000',
              txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
            },
            schema: resolver(toStandardSchemaV1(ClearAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'clearAddress',
    tags: ['Transaction Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ClearAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
