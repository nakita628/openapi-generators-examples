import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventTypeNameSchema,
  MetaSchema,
  NotificationSettingCreateSchema,
  NotificationSettingSchema,
  NotificationSettingTrafficSourceSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettings: t.procedure
    .input(
      type({
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'active?': 'boolean',
        'traffic_source?': NotificationSettingTrafficSourceSchema,
      }),
    )
    .output(type({ data: type(NotificationSettingSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingCreateSchema)
    .output(type({ data: NotificationSettingSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsNotificationSettingId: t.procedure
    .input(type({ notification_setting_id: 'string' }))
    .output(type({ data: NotificationSettingSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsNotificationSettingId: t.procedure
    .input(type({ notification_setting_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsNotificationSettingId: t.procedure
    .input(
      type({
        notification_setting_id: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Short description for this notification destination. Shown in the Paddle Dashboard.',
          ),
        'destination?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Webhook endpoint URL or email address.'),
        'active?': type('boolean').describe(
          'Whether Paddle should try to deliver events to this notification destination.',
        ),
        'api_version?': type('number.integer >= 1').describe(
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
        ),
        'include_sensitive_fields?': type('boolean').describe(
          'Whether potentially sensitive fields should be sent to this notification destination.',
        ),
        'subscribed_events?': type(EventTypeNameSchema)
          .array()
          .describe(
            'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
          ),
        'traffic_source?': NotificationSettingTrafficSourceSchema.describe(
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
        ),
      }),
    )
    .output(type({ data: NotificationSettingSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
