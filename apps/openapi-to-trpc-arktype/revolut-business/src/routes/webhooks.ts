import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  UrlSchema,
  WebhookEventTypeSchema,
  WebhookEventsSchema,
  WebhookV2BasicSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(type({ webhook_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'url?': UrlSchema.describe(
          'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
        ),
        'events?': type(WebhookEventTypeSchema)
          .array()
          .describe('A list of event types to subscribe to.'),
      }),
    )
    .output(WebhookV2BasicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'expiration_period?': type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ).describe(
          'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
        ),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdFailedEvents: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'created_before?': 'string',
      }),
    )
    .output(WebhookEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
