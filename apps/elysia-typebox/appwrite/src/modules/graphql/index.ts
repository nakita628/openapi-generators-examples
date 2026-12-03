import { Elysia } from 'elysia'
import { AnySchema } from '../../components/schemas'
import { GraphqlModel } from './model'

export const graphql = new Elysia()
  .model({ Any: AnySchema })
  .post('/graphql', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Any' },
    detail: {
      tags: ['graphql'],
      summary: 'GraphQL endpoint',
      description: 'Execute a GraphQL mutation.',
      operationId: 'graphqlQuery',
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    },
  })
  .post('/graphql/mutation', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Any' },
    detail: {
      tags: ['graphql'],
      summary: 'GraphQL endpoint',
      description: 'Execute a GraphQL mutation.',
      operationId: 'graphqlMutation',
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    },
  })
