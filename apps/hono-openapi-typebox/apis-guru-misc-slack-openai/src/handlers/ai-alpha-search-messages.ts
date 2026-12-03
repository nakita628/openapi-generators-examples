import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResultSchema, SearchRequestSchema } from '../components'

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

export const aiAlphaSearchMessagesHandler = new Hono().post(
  '/ai.alpha.search.messages',
  describeRoute({
    description: 'Search for messages matching a query',
    operationId: 'ai_alpha_search_messages',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Boolean({
                    description: 'Boolean indicating whether or not the request was successful',
                  }),
                  results: Type.Optional(Type.Array(ResultSchema)),
                }),
              ),
            ),
          },
        },
        description: 'Success response',
      },
    },
  }),
  validator('json', toStandardSchemaV1(SearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
