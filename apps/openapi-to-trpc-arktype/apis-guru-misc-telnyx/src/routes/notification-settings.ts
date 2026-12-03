import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationSettingSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettings: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[notification_profile_id][eq]?': 'string',
        'filter[notification_channel][eq]?': 'string',
        'filter[notification_event_condition_id][eq]?': 'string',
        'filter[associated_record_type][eq]?': "'account' | 'phone_number'",
        'filter[status][eq]?':
          "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
      }),
    )
    .output(
      type({ 'data?': type(NotificationSettingSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingSchema)
    .output(type({ 'data?': NotificationSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
