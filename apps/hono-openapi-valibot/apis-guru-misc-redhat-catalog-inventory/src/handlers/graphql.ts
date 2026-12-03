import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../components'

export const graphqlHandler = new Hono().post(
  '/graphql',
  describeRoute({
    description: 'Performs a GraphQL Query',
    operationId: 'postGraphQL',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GraphQLResponseSchema) } },
        description: 'GraphQL Query Response',
      },
    },
    summary: 'Perform a GraphQL Query',
  }),
  validator('json', GraphQLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
