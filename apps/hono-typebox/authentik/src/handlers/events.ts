import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        actions: Type.Optional(Type.Array(EventActionsSchema)),
        brand_name: Type.Optional(Type.String()),
        client_ip: Type.Optional(Type.String()),
        context_authorized_app: Type.Optional(Type.String()),
        context_device: Type.Optional(Type.String()),
        context_model_app: Type.Optional(Type.String()),
        context_model_name: Type.Optional(Type.String()),
        context_model_pk: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/events/', tbValidator('json', EventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/events/:event_uuid/',
    tbValidator('param', Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/events/:event_uuid/',
    tbValidator('param', Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', EventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/events/:event_uuid/',
    tbValidator('param', Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/events/:event_uuid/',
    tbValidator('param', Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/events/actions/', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/events/export/',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        actions: Type.Optional(Type.Array(EventActionsSchema)),
        brand_name: Type.Optional(Type.String()),
        client_ip: Type.Optional(Type.String()),
        context_authorized_app: Type.Optional(Type.String()),
        context_device: Type.Optional(Type.String()),
        context_model_app: Type.Optional(Type.String()),
        context_model_name: Type.Optional(Type.String()),
        context_model_pk: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/stats/',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        actions: Type.Optional(Type.Array(EventActionsSchema)),
        brand_name: Type.Optional(Type.String()),
        client_ip: Type.Optional(Type.String()),
        context_authorized_app: Type.Optional(Type.String()),
        context_device: Type.Optional(Type.String()),
        context_model_app: Type.Optional(Type.String()),
        context_model_name: Type.Optional(Type.String()),
        context_model_pk: Type.Optional(Type.String()),
        count_steps: Type.Array(Type.String({ minLength: 1 })),
        ordering: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/top_per_user/',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        actions: Type.Optional(Type.Array(EventActionsSchema)),
        brand_name: Type.Optional(Type.String()),
        client_ip: Type.Optional(Type.String()),
        context_authorized_app: Type.Optional(Type.String()),
        context_device: Type.Optional(Type.String()),
        context_model_app: Type.Optional(Type.String()),
        context_model_name: Type.Optional(Type.String()),
        context_model_pk: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        top_n: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/volume/',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        actions: Type.Optional(Type.Array(EventActionsSchema)),
        brand_name: Type.Optional(Type.String()),
        client_ip: Type.Optional(Type.String()),
        context_authorized_app: Type.Optional(Type.String()),
        context_device: Type.Optional(Type.String()),
        context_model_app: Type.Optional(Type.String()),
        context_model_name: Type.Optional(Type.String()),
        context_model_pk: Type.Optional(Type.String()),
        history_days: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '7' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/',
    tbValidator(
      'query',
      Type.Object({
        body: Type.Optional(Type.String()),
        created: Type.Optional(Type.String({ format: 'date-time' })),
        event: Type.Optional(Type.String({ format: 'uuid' })),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        seen: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        severity: Type.Optional(SeverityEnumSchema),
        user: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/notifications/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', NotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/notifications/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/notifications/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/notifications/mark_all_seen/', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/',
    tbValidator(
      'query',
      Type.Object({
        destination_group__name: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        severity: Type.Optional(SeverityEnumSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/rules/', tbValidator('json', NotificationRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/rules/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', NotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedNotificationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    tbValidator('param', Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/',
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(TransportModeEnumSchema),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        send_once: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        webhook_url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/transports/', tbValidator('json', NotificationTransportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/transports/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/transports/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', NotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/transports/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/transports/:uuid/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedNotificationTransportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/:uuid/test/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/used_by/',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
