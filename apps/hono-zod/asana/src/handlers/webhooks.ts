import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookRequestSchema, WebhookUpdateRequestSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        resource: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: WebhookRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_gid',
    sValidator('param', z.object({ webhook_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_gid',
    sValidator('param', z.object({ webhook_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
                'resource',
                'resource.name',
                'target',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: WebhookUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_gid',
    sValidator('param', z.object({ webhook_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
