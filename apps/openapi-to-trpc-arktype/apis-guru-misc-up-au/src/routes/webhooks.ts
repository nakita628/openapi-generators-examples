import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookDeliveryLogsResponseSchema,
  ListWebhooksResponseSchema,
  WebhookEventCallbackSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(type({ 'page[size]?': 'number.integer' }))
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhooksWebhookIdLogs: t.procedure
    .input(type({ webhookId: 'string', 'page[size]?': 'number.integer' }))
    .output(ListWebhookDeliveryLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdPing: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(WebhookEventCallbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
