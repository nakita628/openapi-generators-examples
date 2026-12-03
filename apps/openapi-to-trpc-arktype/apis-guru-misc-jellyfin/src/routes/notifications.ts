import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NameIdPairSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../components'

const t = initTRPC.create()

export const NotificationsRouter = t.router({
  postNotificationsAdmin: t.procedure
    .input(
      type({
        'url?': type('string | null').describe('The URL of the notification.'),
        'level?': NotificationLevelSchema,
        'name?': type('string | null').describe('The name of the notification.'),
        'description?': type('string | null').describe('The description of the notification.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsServices: t.procedure.output(type(NameIdPairSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure.output(type(NotificationTypeInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(NotificationResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdRead: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserIdSummary: t.procedure
    .input(type({ userId: 'string' }))
    .output(NotificationsSummaryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdUnread: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
