import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingNumbers: t.procedure
    .input(
      type({
        'id-exclusive-required': 'number > 10 & number < 20 & number % 2',
        'id-exclusive-required-schema-v4': 'number > 10 & number < 20 & number % 2',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
