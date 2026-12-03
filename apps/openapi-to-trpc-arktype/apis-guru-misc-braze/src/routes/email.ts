import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const emailRouter = t.router({
  getEmailHardBounces: t.procedure
    .input(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'email?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailUnsubscribes: t.procedure
    .input(
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'sort_direction?': 'string',
        'email?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
