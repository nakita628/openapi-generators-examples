import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SigninSchema } from '../components'

const t = initTRPC.create()

export const signinsRouter = t.router({
  getSignins: t.procedure
    .input(
      type({
        'less_than?': 'number.integer',
        'return_count?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(SigninSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
