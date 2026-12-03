import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortainerWebhookSchema, WebhooksWebhookCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(type({ 'filters?': 'string' }))
    .output(type(PortainerWebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhooksWebhookCreatePayloadSchema)
    .output(PortainerWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(type({ id: 'number.integer', 'RegistryID?': 'number.integer' }))
    .output(PortainerWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooksId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
