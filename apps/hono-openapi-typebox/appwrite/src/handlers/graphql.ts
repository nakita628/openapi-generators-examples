import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnySchema } from '../components'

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

export const graphqlHandler = new Hono()
  .post(
    '/graphql',
    describeRoute({
      summary: 'GraphQL endpoint',
      operationId: 'graphqlQuery',
      tags: ['graphql'],
      description: 'Execute a GraphQL mutation.',
      responses: {
        '200': {
          description: 'Any',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AnySchema)) } },
        },
      },
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/graphql/mutation',
    describeRoute({
      summary: 'GraphQL endpoint',
      operationId: 'graphqlMutation',
      tags: ['graphql'],
      description: 'Execute a GraphQL mutation.',
      responses: {
        '200': {
          description: 'Any',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AnySchema)) } },
        },
      },
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
