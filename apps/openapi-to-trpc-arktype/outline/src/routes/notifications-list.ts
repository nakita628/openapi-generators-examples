import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const notificationsListRouter = t.router({
  postNotificationsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          'eventType?': type('string').describe(
            'Filter to notifications of a specific event type.',
          ),
          'archived?': type('boolean').describe(
            'When true, only archived notifications are returned.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(NotificationSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
