import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DataExportSchema,
  EventSchema,
  EventActionsSchema,
  EventRequestSchema,
  EventStatsSchema,
  EventTopPerUserSchema,
  EventVolumeSchema,
  NotificationSchema,
  NotificationRequestSchema,
  NotificationRuleSchema,
  NotificationRuleRequestSchema,
  NotificationTransportSchema,
  NotificationTransportRequestSchema,
  NotificationTransportTestSchema,
  PaginatedEventListSchema,
  PaginatedNotificationListSchema,
  PaginatedNotificationRuleListSchema,
  PaginatedNotificationTransportListSchema,
  PatchedEventRequestSchema,
  PatchedNotificationRequestSchema,
  PatchedNotificationRuleRequestSchema,
  PatchedNotificationTransportRequestSchema,
  SeverityEnumSchema,
  TransportModeEnumSchema,
  TypeCreateSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const eventsHandler = new Hono()
  .get(
    '/events/events/',
    describeRoute({
      operationId: 'events_events_list',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedEventListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/events/',
    describeRoute({
      operationId: 'events_events_create',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/:event_uuid/',
    describeRoute({
      operationId: 'events_events_retrieve',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/events/:event_uuid/',
    describeRoute({
      operationId: 'events_events_update',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/events/:event_uuid/',
    describeRoute({
      operationId: 'events_events_destroy',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/events/:event_uuid/',
    describeRoute({
      operationId: 'events_events_partial_update',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ event_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/actions/',
    describeRoute({
      operationId: 'events_events_actions_list',
      description: 'Get all actions',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TypeCreateSchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/events/export/',
    describeRoute({
      operationId: 'events_events_export_create',
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExportSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/stats/',
    describeRoute({
      operationId: 'events_events_stats_retrieve',
      description: 'Get event stats for specified filters and count steps',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventStatsSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/top_per_user/',
    describeRoute({
      operationId: 'events_events_top_per_user_list',
      description: 'Get the top_n events grouped by user count',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventTopPerUserSchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/volume/',
    describeRoute({
      operationId: 'events_events_volume_list',
      description: 'Get event volume for specified filters and timeframe',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventVolumeSchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/',
    describeRoute({
      operationId: 'events_notifications_list',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedNotificationListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/',
    describeRoute({
      operationId: 'events_notifications_retrieve',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/notifications/:uuid/',
    describeRoute({
      operationId: 'events_notifications_update',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(NotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/notifications/:uuid/',
    describeRoute({
      operationId: 'events_notifications_destroy',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/notifications/:uuid/',
    describeRoute({
      operationId: 'events_notifications_partial_update',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    describeRoute({
      operationId: 'events_notifications_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/notifications/mark_all_seen/',
    describeRoute({
      operationId: 'events_notifications_mark_all_seen_create',
      description: "Mark all the user's notifications as seen",
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Marked tasks as read successfully.' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/',
    describeRoute({
      operationId: 'events_rules_list',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedNotificationRuleListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/rules/',
    describeRoute({
      operationId: 'events_rules_create',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(NotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/',
    describeRoute({
      operationId: 'events_rules_retrieve',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/rules/:pbm_uuid/',
    describeRoute({
      operationId: 'events_rules_update',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(NotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    describeRoute({
      operationId: 'events_rules_destroy',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    describeRoute({
      operationId: 'events_rules_partial_update',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedNotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    describeRoute({
      operationId: 'events_rules_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/',
    describeRoute({
      operationId: 'events_transports_list',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedNotificationTransportListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/',
    describeRoute({
      operationId: 'events_transports_create',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationTransportSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(NotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/',
    describeRoute({
      operationId: 'events_transports_retrieve',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationTransportSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/transports/:uuid/',
    describeRoute({
      operationId: 'events_transports_update',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationTransportSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(NotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/transports/:uuid/',
    describeRoute({
      operationId: 'events_transports_destroy',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/transports/:uuid/',
    describeRoute({
      operationId: 'events_transports_partial_update',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationTransportSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedNotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/:uuid/test/',
    describeRoute({
      operationId: 'events_transports_test_create',
      description:
        'Send example notification using selected transport. Requires\nModify permissions.',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationTransportTestSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '500': { description: 'Failed to test transport' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/used_by/',
    describeRoute({
      operationId: 'events_transports_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
