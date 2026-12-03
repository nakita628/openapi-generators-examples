import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  GetWebhookEventResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookEventAttemptsResponseSchema,
  ListWebhookEventsResponseSchema,
  ListWebhooksResponseSchema,
  ReplayWebhookEventResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  UpdateWebhookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(type({ 'limit?': 'number.integer', 'after?': 'string.uuid', 'before?': 'string.uuid' }))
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
  getWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(GetWebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(DeleteWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'endpoint?': type('string').describe('The URL where webhook events will be sent.'),
        'events?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('Array of event types to subscribe to.'),
        'status?': type("'enabled' | 'disabled'").describe('The status of the webhook.'),
      }),
    )
    .output(UpdateWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdSigningSecretRotate: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(RotateWebhookSigningSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEvents: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
      }),
    )
    .output(ListWebhookEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEventsEventId: t.procedure
    .input(type({ webhook_id: 'string.uuid', event_id: 'string' }))
    .output(GetWebhookEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdEventsEventIdReplay: t.procedure
    .input(type({ webhook_id: 'string.uuid', event_id: 'string' }))
    .output(ReplayWebhookEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEventsEventIdAttempts: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        event_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
      }),
    )
    .output(ListWebhookEventAttemptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
