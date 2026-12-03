import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationEventConditionsRouter = t.router({
  getNotificationEventConditions: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[associated_record_type][eq]?': "'account' | 'phone_number'",
      }),
    )
    .output(
      type({
        'data?': type(NotificationEventConditionSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
