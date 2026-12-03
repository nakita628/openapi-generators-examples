import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SandboxEventSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliveryStatsSchema,
  WebhookDetailSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsSandboxesSandboxID: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'orderAsc?': 'boolean',
        'types?': 'string[]',
      }),
    )
    .output(type(SandboxEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSandboxes: t.procedure
    .input(
      type({
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'orderAsc?': 'boolean',
        'types?': 'string[]',
      }),
    )
    .output(type(SandboxEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooks: t.procedure.output(type(WebhookDetailSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsWebhooks: t.procedure
    .input(WebhookCreateSchema)
    .output(WebhookCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookID: t.procedure
    .input(type({ webhookID: 'string.uuid' }))
    .output(WebhookDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsWebhooksWebhookID: t.procedure
    .input(type({ webhookID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsWebhooksWebhookID: t.procedure
    .input(
      type({
        webhookID: 'string.uuid',
        'enabled?': 'boolean',
        'name?': type('string').describe('Webhook user friendly name'),
        'url?': 'string.url',
        'events?': 'string[]',
        'signatureSecret?': type('string').describe('Secret used to sign the webhook payloads'),
      }),
    )
    .output(WebhookDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDDeliveries: t.procedure
    .input(
      type({
        webhookID: 'string.uuid',
        'cursor?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'orderAsc?': 'boolean',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deliveryStatus?': type("'success' | 'failed'").array(),
        'eventType?': 'string[]',
      }),
    )
    .output(WebhookDeliveriesListPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsWebhooksWebhookIDStats: t.procedure
    .input(
      type({
        webhookID: 'string.uuid',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(WebhookDeliveryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
