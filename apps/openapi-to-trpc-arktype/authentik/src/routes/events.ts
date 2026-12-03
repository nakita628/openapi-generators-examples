import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataExportSchema,
  EventActionsSchema,
  EventRequestSchema,
  EventSchema,
  EventStatsSchema,
  EventTopPerUserSchema,
  EventVolumeSchema,
  NotificationRuleRequestSchema,
  NotificationRuleSchema,
  NotificationSchema,
  NotificationTransportRequestSchema,
  NotificationTransportSchema,
  NotificationTransportTestSchema,
  PaginatedEventListSchema,
  PaginatedNotificationListSchema,
  PaginatedNotificationRuleListSchema,
  PaginatedNotificationTransportListSchema,
  SeverityEnumSchema,
  TransportModeEnumSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEvents: t.procedure
    .input(
      type({
        'action?': 'string',
        'actions?': type(EventActionsSchema).array(),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(PaginatedEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEvents: t.procedure
    .input(EventRequestSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsEventUuid: t.procedure
    .input(type({ event_uuid: 'string.uuid' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventsEventUuid: t.procedure
    .input(
      type({
        event_uuid: 'string.uuid',
        'user?': type({ '[string]': 'unknown' }),
        action: EventActionsSchema,
        app: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'context?': type({ '[string]': 'unknown' }),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'brand?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventsEventUuid: t.procedure
    .input(type({ event_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsEventsEventUuid: t.procedure
    .input(
      type({
        event_uuid: 'string.uuid',
        'user?': type({ '[string]': 'unknown' }),
        'action?': EventActionsSchema,
        'app?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'context?': type({ '[string]': 'unknown' }),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'brand?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsActions: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsEventsExport: t.procedure
    .input(
      type({
        'action?': 'string',
        'actions?': type(EventActionsSchema).array(),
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
    )
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsStats: t.procedure
    .input(
      type({
        'action?': 'string',
        'actions?': type(EventActionsSchema).array(),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        count_steps: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'ordering?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(EventStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsTopPerUser: t.procedure
    .input(
      type({
        'action?': 'string',
        'actions?': type(EventActionsSchema).array(),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'top_n?': 'number.integer',
        'username?': 'string',
      }),
    )
    .output(type(EventTopPerUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsVolume: t.procedure
    .input(
      type({
        'action?': 'string',
        'actions?': type(EventActionsSchema).array(),
        'brand_name?': 'string',
        'client_ip?': 'string',
        'context_authorized_app?': 'string',
        'context_device?': 'string',
        'context_model_app?': 'string',
        'context_model_name?': 'string',
        'context_model_pk?': 'string',
        'history_days?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
        'username?': 'string',
      }),
    )
    .output(type(EventVolumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotifications: t.procedure
    .input(
      type({
        'body?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'seen?': 'boolean',
        'severity?': SeverityEnumSchema,
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsNotificationsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'hyperlink?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'hyperlink_label?': 'string | null',
        'event?': EventRequestSchema,
        'seen?': 'boolean',
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsNotificationsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsNotificationsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'hyperlink?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'hyperlink_label?': 'string | null',
        'event?': EventRequestSchema,
        'seen?': 'boolean',
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsNotificationsMarkAllSeen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsRules: t.procedure
    .input(
      type({
        'destination_group__name?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.\n\n',
        ),
      }),
    )
    .output(PaginatedNotificationRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsRules: t.procedure
    .input(NotificationRuleRequestSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsRulesPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.',
        ),
        'destination_group?': type('string.uuid | null').describe(
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        ),
        'destination_event_user?': type('boolean').describe(
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        ),
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsRulesPbmUuid: t.procedure.input(type({ pbm_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsRulesPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.',
        ),
        'destination_group?': type('string.uuid | null').describe(
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        ),
        'destination_event_user?': type('boolean').describe(
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        ),
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuidUsedBy: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransports: t.procedure
    .input(
      type({
        'mode?': TransportModeEnumSchema,
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'send_once?': 'boolean',
        'webhook_url?': 'string',
      }),
    )
    .output(PaginatedNotificationTransportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransports: t.procedure
    .input(NotificationTransportRequestSchema)
    .output(NotificationTransportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(NotificationTransportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsTransportsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': TransportModeEnumSchema,
        'webhook_url?': 'string.url',
        'webhook_ca?': type('string.uuid | null').describe(
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
        ),
        'webhook_mapping_body?': type('string.uuid | null').describe(
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        ),
        'webhook_mapping_headers?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'email_subject_prefix?': 'string',
        'email_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'send_once?': type('boolean').describe(
          'Only send notification once, for example when sending a webhook into a chat channel.',
        ),
      }),
    )
    .output(NotificationTransportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsTransportsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsTransportsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': TransportModeEnumSchema,
        'webhook_url?': 'string.url',
        'webhook_ca?': type('string.uuid | null').describe(
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
        ),
        'webhook_mapping_body?': type('string.uuid | null').describe(
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        ),
        'webhook_mapping_headers?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'email_subject_prefix?': 'string',
        'email_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'send_once?': type('boolean').describe(
          'Only send notification once, for example when sending a webhook into a chat channel.',
        ),
      }),
    )
    .output(NotificationTransportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransportsUuidTest: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(NotificationTransportTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
