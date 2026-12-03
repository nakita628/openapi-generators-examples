import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateWebhookRequestSchema,
  ExecuteWebhookEventRequestSchema,
  ExecuteWebhookEventsRequestSchema,
  ResolveWebhookEventRequestSchema,
  ResolveWebhookEventsRequestSchema,
  UpdateWebhookRequestSchema,
} from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(
          v.partial(
            v.object({
              consumer_id: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['test_user_id'] }),
              ),
              entity_type: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Connection'] })),
              event_type: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['vault.connection.callable'] }),
              ),
              exclude_apis: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['vault,proxy'] }),
              ),
              service: v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(v.partial(v.object({ id: v.string() }))),
              ),
            }),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    sValidator('param', v.object({ id: v.string(), serviceId: v.string() })),
    sValidator('query', v.partial(v.object({ e: v.string() }))),
    sValidator(
      'json',
      v.union([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks',
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    sValidator('param', v.object({ id: v.string(), serviceId: v.string() })),
    sValidator(
      'json',
      v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    sValidator('param', v.object({ id: v.string(), serviceId: v.string() })),
    sValidator('query', v.partial(v.object({ l_id: v.string(), e: v.string() }))),
    sValidator(
      'json',
      v.union([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
