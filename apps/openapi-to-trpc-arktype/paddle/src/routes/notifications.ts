import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetaSchema,
  NotificationLogSchema,
  NotificationReplaySchema,
  NotificationSchema,
  NotificationStatusQueryEnumSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      type({
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'notification_setting_id?': 'string[]',
        'order_by?': 'string',
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'status?': type(NotificationStatusQueryEnumSchema).array(),
        'filter?': 'string',
        'to?': 'string',
        'from?': 'string',
      }),
    )
    .output(type({ data: type(NotificationSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationId: t.procedure
    .input(type({ notification_id: 'string' }))
    .output(type({ data: NotificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationIdLogs: t.procedure
    .input(
      type({ 'after?': 'string', 'per_page?': 'number.integer <= 200', notification_id: 'string' }),
    )
    .output(type({ data: type(NotificationLogSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationIdReplay: t.procedure
    .input(type({ notification_id: 'string' }))
    .output(type({ data: NotificationReplaySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
