import { Elysia, t } from 'elysia'
import { PetSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ Pet: PetSchema })
  .post('/webhooks/newPet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 200: t.Void() },
    detail: { tags: ['Webhooks'], operationId: 'postWebhooksNewPet' },
  })
