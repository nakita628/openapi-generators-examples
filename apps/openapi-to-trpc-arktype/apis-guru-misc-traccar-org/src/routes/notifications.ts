import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationSchema, NotificationTypeSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(NotificationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(NotificationSchema)
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure.output(type(NotificationTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putNotificationsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'always?': 'boolean',
        'attributes?': type({}),
        'calendarId?': 'number.integer',
        'mail?': 'boolean',
        'sms?': 'boolean',
        'type?': 'string',
        'web?': 'boolean',
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
