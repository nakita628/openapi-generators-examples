import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AnySchema } from '../components'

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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AnySchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AnySchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
