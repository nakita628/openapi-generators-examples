import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: z
          .object({
            consumer_id: z
              .string()
              .nullable()
              .meta({ examples: ['test_user_id'] })
              .exactOptional(),
            entity_type: z
              .string()
              .nullable()
              .meta({ examples: ['Connection'] })
              .exactOptional(),
            event_type: z
              .string()
              .nullable()
              .meta({ examples: ['vault.connection.callable'] })
              .exactOptional(),
            exclude_apis: z
              .string()
              .nullable()
              .meta({ examples: ['vault,proxy'] })
              .exactOptional(),
            service: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z.object({ id: z.string().exactOptional() }).nullable(),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/w/:id/:serviceId',
    sValidator('param', z.object({ id: z.string(), serviceId: z.string() })),
    sValidator('query', z.object({ e: z.string().exactOptional() })),
    sValidator(
      'json',
      z.xor([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks',
    sValidator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks',
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    sValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhook/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    sValidator('param', z.object({ id: z.string(), serviceId: z.string() })),
    sValidator(
      'json',
      z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    sValidator('param', z.object({ id: z.string(), serviceId: z.string() })),
    sValidator(
      'query',
      z.object({ l_id: z.string().exactOptional(), e: z.string().exactOptional() }),
    ),
    sValidator(
      'json',
      z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
