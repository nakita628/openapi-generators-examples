import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EventActionsSchema,
  EventRequestSchema,
  NotificationRequestSchema,
  NotificationRuleRequestSchema,
  NotificationTransportRequestSchema,
  PatchedEventRequestSchema,
  PatchedNotificationRequestSchema,
  PatchedNotificationRuleRequestSchema,
  PatchedNotificationTransportRequestSchema,
  SeverityEnumSchema,
  TransportModeEnumSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/events/',
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/events/', sValidator('json', EventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/events/:event_uuid/',
    sValidator('param', z.object({ event_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/events/:event_uuid/',
    sValidator('param', z.object({ event_uuid: z.uuid() })),
    sValidator('json', EventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/events/:event_uuid/',
    sValidator('param', z.object({ event_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/events/:event_uuid/',
    sValidator('param', z.object({ event_uuid: z.uuid() })),
    sValidator('json', PatchedEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/events/actions/', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/events/export/',
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/stats/',
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        count_steps: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1)),
        ),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/top_per_user/',
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        top_n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(15)
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/volume/',
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        history_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(7)
          .exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/',
    sValidator(
      'query',
      z.object({
        body: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        event: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        seen: z.stringbool().exactOptional(),
        severity: SeverityEnumSchema.exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/notifications/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/notifications/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', NotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/notifications/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/notifications/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/notifications/mark_all_seen/', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/',
    sValidator(
      'query',
      z.object({
        destination_group__name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        severity: SeverityEnumSchema.meta({
          description: 'Controls which severity level the created notifications will have.\n\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/rules/', sValidator('json', NotificationRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/rules/:pbm_uuid/', sValidator('param', z.object({ pbm_uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/rules/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', NotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', PatchedNotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/',
    sValidator(
      'query',
      z.object({
        mode: TransportModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        send_once: z.stringbool().exactOptional(),
        webhook_url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/transports/', sValidator('json', NotificationTransportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/transports/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/transports/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', NotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/events/transports/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/events/transports/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedNotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/:uuid/test/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
