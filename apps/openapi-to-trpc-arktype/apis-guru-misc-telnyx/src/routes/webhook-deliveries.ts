import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSimpleSchema, WebhookDeliverySchema } from '../components'

const t = initTRPC.create()

export const webhookDeliveriesRouter = t.router({
  getWebhookDeliveries: t.procedure
    .input(
      type({
        'filter[status][eq]?': "'delivered' | 'failed'",
        'filter[webhook][contains]?': 'string',
        'filter[attempts][contains]?': 'string',
        'filter[started_at][gte]?': 'string',
        'filter[started_at][lte]?': 'string',
        'filter[finished_at][gte]?': 'string',
        'filter[finished_at][lte]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(WebhookDeliverySchema).array(), 'meta?': PaginationMetaSimpleSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookDeliveriesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': WebhookDeliverySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
