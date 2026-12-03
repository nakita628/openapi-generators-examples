import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventListSchema,
  EventSchema,
  EventTypeListSchema,
  PatchRequestSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureResponseSchema,
  VerifyWebhookSignatureSchema,
  WebhookIdsListSchema,
  WebhookListSchema,
  WebhookLookupListSchema,
  WebhookSchema,
  WebhooksLookupSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1NotificationsWebhooks: t.procedure
    .input(type({ 'anchor_type?': "'APPLICATION' | 'ACCOUNT'" }))
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1NotificationsWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string', body: PatchRequestSchema }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksWebhookIdEventTypes: t.procedure
    .input(type({ webhook_id: 'string' }))
    .output(EventTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksLookup: t.procedure.output(WebhookLookupListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1NotificationsWebhooksLookup: t.procedure.output(WebhooksLookupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(type({ webhook_lookup_id: 'string' }))
    .output(WebhooksLookupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NotificationsWebhooksLookupWebhookLookupId: t.procedure
    .input(type({ webhook_lookup_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsVerifyWebhookSignature: t.procedure
    .input(VerifyWebhookSignatureSchema)
    .output(VerifyWebhookSignatureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NotificationsWebhooksEvents: t.procedure
    .input(
      type({
        'page_size?': 'number.integer',
        'start_time?': 'string',
        'end_time?': 'string',
        'transaction_id?': 'string',
        'event_type?': 'string',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationsWebhooksEventsEventId: t.procedure
    .input(
      type({
        event_id: type('string')
          .and(/^[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsWebhooksEventsEventIdResend: t.procedure
    .input(
      type({
        event_id: type('string')
          .and(/^[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'webhook_ids?': WebhookIdsListSchema,
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsSimulateEvent: t.procedure
    .input(SimulateEventSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
