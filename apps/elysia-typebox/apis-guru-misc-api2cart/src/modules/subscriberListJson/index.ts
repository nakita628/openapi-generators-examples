import { Elysia } from 'elysia'
import { SubscriberSchema } from '../../components/schemas'
import { SubscriberListJsonModel } from './model'

export const subscriberListJson = new Elysia()
  .model({ Subscriber: SubscriberSchema })
  .get('/subscriber.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriberListJsonModel.SubscriberListQuery,
    response: { 200: SubscriberListJsonModel.SubscriberListResponse200 },
    detail: {
      tags: ['subscriber'],
      description: 'Get subscribers list',
      operationId: 'SubscriberList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
