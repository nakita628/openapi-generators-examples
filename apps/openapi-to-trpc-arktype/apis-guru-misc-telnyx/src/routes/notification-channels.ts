import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationChannelSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationChannelsRouter = t.router({
  getNotificationChannels: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[channel_type_id][eq]?': "'webhook' | 'sms' | 'email' | 'voice'",
      }),
    )
    .output(
      type({ 'data?': type(NotificationChannelSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationChannels: t.procedure
    .input(NotificationChannelSchema)
    .output(type({ 'data?': NotificationChannelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationChannelsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationChannelSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationChannelsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationChannelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationChannelsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'channel_destination?': type('string').describe(
          'The destination associated with the channel type.',
        ),
        'channel_type_id?': type("'sms' | 'voice' | 'email' | 'webhook'").describe(
          'A Channel Type ID',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'notification_profile_id?': type('string').describe(
          'A UUID reference to the associated Notification Profile.',
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
      }),
    )
    .output(type({ 'data?': NotificationChannelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
