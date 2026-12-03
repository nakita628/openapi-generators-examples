import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetTokenSchema, GetTokenRequestSchema } from '../components'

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

export const getTokenHandler = new Hono().post(
  '/getToken',
  describeRoute({
    deprecated: false,
    description:
      'Returns information about a specific ERC20 token like name, symbol, decimal places and total supply.',
    operationId: 'getToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
              decimals: 2,
              name: 'Bitfranken',
              ok: true,
              supply: 76507131570,
              symbol: 'BIFRA',
            },
            schema: resolver(toStandardSchemaV1(GetTokenSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getToken',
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
  validator('json', toStandardSchemaV1(GetTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
