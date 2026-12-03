import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'action?': 'string',
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/events/', sValidator('json', EventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/events/:event_uuid/',
    sValidator('param', type({ event_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/events/:event_uuid/',
    sValidator('param', type({ event_uuid: 'string.uuid' })),
    sValidator('json', EventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/events/:event_uuid/',
    sValidator('param', type({ event_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/events/:event_uuid/',
    sValidator('param', type({ event_uuid: 'string.uuid' })),
    sValidator('json', PatchedEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/events/actions/', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/events/export/',
    sValidator(
      'query',
      type({
        'action?': 'string',
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/stats/',
    sValidator(
      'query',
      type({
        'action?': 'string',
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        count_steps: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        ),
        'ordering?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/top_per_user/',
    sValidator(
      'query',
      type({
        'action?': 'string',
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'top_n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/volume/',
    sValidator(
      'query',
      type({
        'action?': 'string',
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'history_days?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/',
    sValidator(
      'query',
      type({
        'body?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severity?': SeverityEnumSchema,
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/notifications/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', NotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/notifications/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/notifications/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/notifications/mark_all_seen/', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/',
    sValidator(
      'query',
      type({
        'destination_group__name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.\n\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/rules/', sValidator('json', NotificationRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/rules/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    sValidator('json', NotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    sValidator('json', PatchedNotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    sValidator('param', type({ pbm_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/',
    sValidator(
      'query',
      type({
        'mode?': TransportModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'send_once?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'webhook_url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/transports/', sValidator('json', NotificationTransportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/transports/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/transports/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', NotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/transports/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/transports/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedNotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/:uuid/test/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
