import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../components'

export const graphqlHandler = new Hono().post(
  '/graphql',
  describeRoute({
    summary: 'Perform a GraphQL Query',
    operationId: 'postGraphQL',
    description: 'Performs a GraphQL Query',
    responses: {
      '200': {
        description: 'GraphQL Query Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GraphQLResponseSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GraphQLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
