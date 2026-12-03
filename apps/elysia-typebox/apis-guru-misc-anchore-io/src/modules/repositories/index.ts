import { Elysia } from 'elysia'
import { SubscriptionSchema, SubscriptionListSchema } from '../../components/schemas'
import { RepositoriesModel } from './model'

export const repositories = new Elysia()
  .model({ Subscription: SubscriptionSchema, SubscriptionList: SubscriptionListSchema })
  .post('/repositories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RepositoriesModel.add_repositoryQuery,
    headers: RepositoriesModel.add_repositoryHeaders,
    response: { 200: 'SubscriptionList' },
    detail: {
      tags: ['Repository Credentials'],
      summary: 'Add repository to watch',
      operationId: 'add_repository',
    },
  })
