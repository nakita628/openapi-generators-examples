import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(PaginatedEventListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .post(
    '/events/events/',
    describeRoute({
      operationId: 'events_events_create',
      description: 'Event Read-Only Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', EventRequestSchema),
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
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ event_uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ event_uuid: z.uuid() })),
    validator('json', EventRequestSchema),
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
    validator('param', z.object({ event_uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ event_uuid: z.uuid() })),
    validator('json', PatchedEventRequestSchema),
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
          content: { 'application/json': { schema: resolver(z.array(TypeCreateSchema)) } },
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
          content: { 'application/json': { schema: resolver(DataExportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'events_events_stats_retrieve',
      description: 'Get event stats for specified filters and count steps',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventStatsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'events_events_top_per_user_list',
      description: 'Get the top_n events grouped by user count',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EventTopPerUserSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'events_events_volume_list',
      description: 'Get event volume for specified filters and timeframe',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EventVolumeSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'events_notifications_list',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedNotificationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .get(
    '/events/notifications/:uuid/',
    describeRoute({
      operationId: 'events_notifications_retrieve',
      description: 'Notification Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', NotificationRequestSchema),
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
    validator('param', z.object({ uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', PatchedNotificationRequestSchema),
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
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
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
            'application/json': { schema: resolver(PaginatedNotificationRuleListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .post(
    '/events/rules/',
    describeRoute({
      operationId: 'events_rules_create',
      description: 'NotificationRule Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', NotificationRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', NotificationRuleRequestSchema),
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
    validator('param', z.object({ pbm_uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
    validator('json', PatchedNotificationRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ pbm_uuid: z.uuid() })),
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
            'application/json': { schema: resolver(PaginatedNotificationTransportListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .post(
    '/events/transports/',
    describeRoute({
      operationId: 'events_transports_create',
      description: 'NotificationTransport Viewset',
      tags: ['events'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationTransportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', NotificationTransportRequestSchema),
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
          content: { 'application/json': { schema: resolver(NotificationTransportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationTransportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', NotificationTransportRequestSchema),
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
    validator('param', z.object({ uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(NotificationTransportSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', PatchedNotificationTransportRequestSchema),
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
          content: { 'application/json': { schema: resolver(NotificationTransportTestSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '500': { description: 'Failed to test transport' },
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
