import { Elysia } from 'elysia'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../../components/schemas'
import { GraphqlModel } from './model'

export const graphql = new Elysia()
  .model({ GraphQLRequest: GraphQLRequestSchema, GraphQLResponse: GraphQLResponseSchema })
  .post('/graphql', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GraphQLRequest',
    response: { 200: 'GraphQLResponse' },
    detail: {
      tags: [],
      summary: 'Perform a GraphQL Query',
      description: 'Performs a GraphQL Query',
      operationId: 'postGraphQL',
    },
  })
