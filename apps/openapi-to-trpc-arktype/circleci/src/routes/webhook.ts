import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhook: t.procedure
    .input(type({ 'scope-id': 'string.uuid', 'scope-type': "'project'", 'is-enabled?': 'boolean' }))
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhook: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookWebhookId: t.procedure
    .input(
      type({
        webhook_id: 'string.uuid',
        'name?': type('string').describe('Name of the webhook.'),
        'events?': type("'workflow-completed' | 'job-completed'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Events that will trigger the webhook.'),
        'url?': type('string').describe(
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        ),
        'signing-secret?': type('string').describe(
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        ),
        'verify-tls?': type('boolean').describe(
          'Whether to enforce TLS certificate verification when delivering the webhook.',
        ),
        'is-enabled?': type('boolean').describe(
          'Whether the webhook is enabled. Omit it to keep the current value.',
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhookId: t.procedure
    .input(type({ webhook_id: 'string.uuid' }))
    .output(WebhookDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
