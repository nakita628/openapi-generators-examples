import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsMarkReadJson: t.procedure
    .input(
      type({
        'id?': type('number.integer').describe(
          '(optional) Leave off to mark all notifications as\nread',
        ),
      }),
    )
    .output(type({ 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
