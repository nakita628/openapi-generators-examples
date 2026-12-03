import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const txRouter = t.router({
  postTxSubmit: t.procedure
    .output(
      type('string.hex').narrow(
        (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
