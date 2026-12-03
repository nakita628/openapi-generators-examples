import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationEventSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationEventsRouter = t.router({
  getNotificationEvents: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(NotificationEventSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
