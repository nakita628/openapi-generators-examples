import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookRequestSchema, WebhookUpdateRequestSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        offset: v.optional(v.string()),
        workspace: v.string(),
        resource: v.optional(v.string()),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: WebhookRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_gid',
    sValidator('param', v.object({ webhook_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhook_gid',
    sValidator('param', v.object({ webhook_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: WebhookUpdateRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_gid',
    sValidator('param', v.object({ webhook_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
