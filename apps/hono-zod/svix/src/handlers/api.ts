import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  OrderingSchema,
  ApplicationPatchSchema,
  EndpointInSchema,
  EndpointUpdateSchema,
  EndpointPatchSchema,
  EndpointSecretRotateInSchema,
  EventExampleInSchema,
  RecoverInSchema,
  EndpointHeadersPatchInSchema,
  EndpointHeadersInSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  EventTypePatchSchema,
  MessageInSchema,
  BulkExpungeContentsInSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/health', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/auth/logout',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app',
    sValidator(
      'query',
      z.object({
        get_if_exists: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/app/:app_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .patch('/api/v1/app/:app_id', sValidator('json', ApplicationPatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/app/:app_id/endpoint',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('json', EndpointPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EventExampleInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['user.signup'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
        include_archived: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true` archived (deleted but not expunged) items are included in the response',
          })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true` the full item (including the schema) is included in the response',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expunge: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    sValidator('json', EventTypePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/bulk-expunge',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', BulkExpungeContentsInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the HTTP status code' }),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id',
    sValidator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the HTTP status code' }),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Filter the attempts based on the attempted endpoint',
            examples: ['unique-ep-identifier'],
          })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
