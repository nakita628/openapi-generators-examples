import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResponseItemSchema } from '../components'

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

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(ResponseItemSchema))) },
        },
        description: 'Balance reponse',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Check Balance',
    tags: ['Balance'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
