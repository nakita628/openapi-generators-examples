import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
  OrderFieldSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'orderField?': OrderFieldSchema,
        'topic?': 'string',
        'search?': 'string',
        'read?': "'true' | 'false'",
        'saved?': "'true' | 'false'",
        'createdAfter?': 'string',
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    )
    .output(ListNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(NotificationSendOptionsSchema)
    .output(type(NotificationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUpdate: t.procedure
    .input(UpdateNotificationsRequestSchema)
    .output(type(NotificationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
