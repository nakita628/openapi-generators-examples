import { Elysia } from 'elysia'
import { A2CDateTimeSchema } from '../../components/schemas'
import { AccountFailedWebhooksJsonModel } from './model'

export const accountFailedWebhooksJson = new Elysia()
  .model({ A2CDateTime: A2CDateTimeSchema })
  .get('/account.failed_webhooks.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountFailedWebhooksJsonModel.AccountFailedWebhooksQuery,
    response: { 200: AccountFailedWebhooksJsonModel.AccountFailedWebhooksResponse200 },
    detail: {
      tags: ['account'],
      description: 'List webhooks that was not delivered to the callback.',
      operationId: 'AccountFailedWebhooks',
      security: [{ api_key: [] }],
    },
  })
