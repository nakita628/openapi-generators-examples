import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookBaseInfoSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(type(WebhookInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhookBaseInfoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: 'string',
        'externalAddress?': 'string | null',
        'name?': 'string | null',
        'teamId?': 'string | null',
      }),
    )
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(type({ webhookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksWebhookIdDisable: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdEnable: t.procedure
    .input(type({ webhookId: 'string' }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
