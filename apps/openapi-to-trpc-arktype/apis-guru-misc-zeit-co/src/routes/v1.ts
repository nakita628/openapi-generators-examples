import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IntegrationsWebhooks: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(type(WebhookSchema).array().describe('An Array of webhooks for the given account'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsWebhooks: t.procedure
    .input(
      type({
        'teamId?': 'string',
        name: type('string').describe('A name to assign to the webhook'),
        url: type('string').describe('The URL ZEIT will post to when events happen'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IntegrationsWebhooksId: t.procedure.input(type({ 'teamId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
