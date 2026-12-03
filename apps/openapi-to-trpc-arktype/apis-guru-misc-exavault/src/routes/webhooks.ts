import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      type({ 'include?': 'string', 'offset?': 'number.integer >= 0', 'limit?': 'number.integer' }),
    )
    .output(WebhookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      type({
        endpointUrl: type('string.url').describe(
          'The endpoint is where the webhook request will be sent.',
        ),
        'resource?': type('string').describe(
          'Resource identifier for the top folder this webhook is associated with',
        ),
        'responseVersion?': type("'v1' | 'v2'").describe(
          'What version of webhook request should be sent to the endpoint URL when messages are sent',
        ),
        'triggers?': WebhookTriggersSchema,
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksRegenerateTokenId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksResendActivityId: t.procedure
    .input(type({ activityId: 'string' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(type({ id: 'number.integer', 'include?': 'string' }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'endpointUrl?': type('string.url').describe(
          'New endpoint URL to use for the webhook configuration',
        ),
        'resource?': type('string').describe(
          'Resource identifier of the top folder watched by this webhook.',
        ),
        'responseVersion?': type("'v2' | 'v1'").describe(
          'Version of the webhooks message to send to the endpoint',
        ),
        'triggers?': WebhookTriggersSchema,
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
