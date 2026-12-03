import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        workspace: 'string',
        'resource?': 'string',
        'opt_fields?': type(
          type.enumerated(
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'offset',
            'path',
            'resource',
            'resource.name',
            'target',
            'uri',
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': type(WebhookResponseSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
        'data?': WebhookRequestSchema,
      }),
    )
    .output(
      type({
        'data?': WebhookResponseSchema,
        'X-Hook-Secret?': type('string').describe(
          'The secret to be used to verify future webhook event signatures.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookGid: t.procedure
    .input(
      type({
        webhook_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
      }),
    )
    .output(type({ 'data?': WebhookResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookGid: t.procedure
    .input(
      type({
        webhook_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
        'data?': WebhookUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': WebhookResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookGid: t.procedure
    .input(type({ webhook_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
