import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetEthereumBalanceSchema, GetEthereumBalanceRequestSchema } from '../components'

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

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  describeRoute({
    deprecated: false,
    description: 'Returns the ethereum balance of a given address.',
    operationId: 'getEthereumBalance',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              balance: 0.009956019840987648,
              ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
              ok: true,
            },
            schema: resolver(toStandardSchemaV1(GetEthereumBalanceSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getEthereumBalance',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetEthereumBalanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
