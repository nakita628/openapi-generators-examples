import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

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

export const queryHandler = new Hono().post(
  '/query',
  describeRoute({
    description:
      'The `Query` operation searches a namespace, using a query vector. It retrieves the ids of the most similar items in a namespace, along with their similarity scores.',
    operationId: 'Query',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(QueryResponseSchema)) },
        },
        description: 'A successful response',
      },
    },
    summary: 'Query',
    tags: ['Vector Operations'],
  }),
  validator('json', toStandardSchemaV1(QueryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
