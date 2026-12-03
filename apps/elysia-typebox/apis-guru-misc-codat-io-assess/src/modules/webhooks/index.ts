import { Elysia, t } from 'elysia'
import { AccountCategoriesUpdatedWebhookSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ AccountCategoriesUpdatedWebhook: AccountCategoriesUpdatedWebhookSchema })
  .post('/webhooks/Account categories updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCategoriesUpdatedWebhook',
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postWebhooksAccount categories updated' },
  })
