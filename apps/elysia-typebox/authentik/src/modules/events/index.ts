import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  ContentTypeSchema,
  DataExportSchema,
  EventSchema,
  EventActionsSchema,
  EventRequestSchema,
  EventStatsSchema,
  EventTopPerUserSchema,
  EventVolumeSchema,
  GenericErrorSchema,
  GroupSchema,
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
  PaginationSchema,
  PartialUserSchema,
  PatchedEventRequestSchema,
  PatchedNotificationRequestSchema,
  PatchedNotificationRuleRequestSchema,
  PatchedNotificationTransportRequestSchema,
  RelatedGroupSchema,
  RoleSchema,
  SeverityEnumSchema,
  ThemedUrlsSchema,
  TransportModeEnumSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    ContentType: ContentTypeSchema,
    DataExport: DataExportSchema,
    Event: EventSchema,
    EventActions: EventActionsSchema,
    EventRequest: EventRequestSchema,
    EventStats: EventStatsSchema,
    EventTopPerUser: EventTopPerUserSchema,
    EventVolume: EventVolumeSchema,
    GenericError: GenericErrorSchema,
    Group: GroupSchema,
    Notification: NotificationSchema,
    NotificationRequest: NotificationRequestSchema,
    NotificationRule: NotificationRuleSchema,
    NotificationRuleRequest: NotificationRuleRequestSchema,
    NotificationTransport: NotificationTransportSchema,
    NotificationTransportRequest: NotificationTransportRequestSchema,
    NotificationTransportTest: NotificationTransportTestSchema,
    PaginatedEventList: PaginatedEventListSchema,
    PaginatedNotificationList: PaginatedNotificationListSchema,
    PaginatedNotificationRuleList: PaginatedNotificationRuleListSchema,
    PaginatedNotificationTransportList: PaginatedNotificationTransportListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PatchedEventRequest: PatchedEventRequestSchema,
    PatchedNotificationRequest: PatchedNotificationRequestSchema,
    PatchedNotificationRuleRequest: PatchedNotificationRuleRequestSchema,
    PatchedNotificationTransportRequest: PatchedNotificationTransportRequestSchema,
    RelatedGroup: RelatedGroupSchema,
    Role: RoleSchema,
    SeverityEnum: SeverityEnumSchema,
    ThemedUrls: ThemedUrlsSchema,
    TransportModeEnum: TransportModeEnumSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/events/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_listQuery,
    response: { 200: 'PaginatedEventList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventRequest',
    response: { 201: 'Event', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/events/:event_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_events_retrieveParams,
    response: { 200: 'Event', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/events/events/:event_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_events_updateParams,
    body: 'EventRequest',
    response: { 200: 'Event', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/events/events/:event_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_events_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/events/events/:event_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_events_partial_updateParams,
    body: 'PatchedEventRequest',
    response: { 200: 'Event', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      operationId: 'events_events_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/events/actions', () => { throw new Error('Not implemented') }, {
    response: {
      200: EventsModel.events_events_actions_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get all actions',
      operationId: 'events_events_actions_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/events/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_export_createQuery,
    response: { 201: 'DataExport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      operationId: 'events_events_export_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/events/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_stats_retrieveQuery,
    response: { 200: 'EventStats', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Get event stats for specified filters and count steps',
      operationId: 'events_events_stats_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/events/top_per_user', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_top_per_user_listQuery,
    response: {
      200: EventsModel.events_events_top_per_user_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get the top_n events grouped by user count',
      operationId: 'events_events_top_per_user_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/events/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_volume_listQuery,
    response: {
      200: EventsModel.events_events_volume_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get event volume for specified filters and timeframe',
      operationId: 'events_events_volume_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_notifications_listQuery,
    response: { 200: 'PaginatedNotificationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Notification Viewset',
      operationId: 'events_notifications_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/notifications/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_notifications_retrieveParams,
    response: { 200: 'Notification', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Notification Viewset',
      operationId: 'events_notifications_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/events/notifications/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_notifications_updateParams,
    body: 'NotificationRequest',
    response: { 200: 'Notification', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Notification Viewset',
      operationId: 'events_notifications_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/events/notifications/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_notifications_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Notification Viewset',
      operationId: 'events_notifications_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/events/notifications/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_notifications_partial_updateParams,
    body: 'PatchedNotificationRequest',
    response: { 200: 'Notification', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'Notification Viewset',
      operationId: 'events_notifications_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/notifications/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_notifications_used_by_listParams,
    response: {
      200: EventsModel.events_notifications_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
      operationId: 'events_notifications_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/notifications/mark_all_seen', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: "Mark all the user's notifications as seen",
      operationId: 'events_notifications_mark_all_seen_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_rules_listQuery,
    response: { 200: 'PaginatedNotificationRuleList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationRuleRequest',
    response: { 201: 'NotificationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/rules/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_rules_retrieveParams,
    response: { 200: 'NotificationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/events/rules/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_rules_updateParams,
    body: 'NotificationRuleRequest',
    response: { 200: 'NotificationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/events/rules/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_rules_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/events/rules/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_rules_partial_updateParams,
    body: 'PatchedNotificationRuleRequest',
    response: { 200: 'NotificationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationRule Viewset',
      operationId: 'events_rules_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/rules/:pbm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_rules_used_by_listParams,
    response: {
      200: EventsModel.events_rules_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
      operationId: 'events_rules_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/transports', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_transports_listQuery,
    response: {
      200: 'PaginatedNotificationTransportList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/transports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationTransportRequest',
    response: { 201: 'NotificationTransport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/transports/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_retrieveParams,
    response: { 200: 'NotificationTransport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/events/transports/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_updateParams,
    body: 'NotificationTransportRequest',
    response: { 200: 'NotificationTransport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/events/transports/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/events/transports/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_partial_updateParams,
    body: 'PatchedNotificationTransportRequest',
    response: { 200: 'NotificationTransport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      operationId: 'events_transports_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/events/transports/:uuid/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_test_createParams,
    response: {
      200: 'NotificationTransportTest',
      400: 'ValidationError',
      403: 'GenericError',
      500: t.Void(),
    },
    detail: {
      tags: ['events'],
      description:
        'Send example notification using selected transport. Requires\nModify permissions.',
      operationId: 'events_transports_test_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/events/transports/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.events_transports_used_by_listParams,
    response: {
      200: EventsModel.events_transports_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
      operationId: 'events_transports_used_by_list',
      security: [{ authentik: [] }],
    },
  })
