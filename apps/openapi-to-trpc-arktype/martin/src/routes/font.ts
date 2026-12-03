import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const fontRouter = t.router({
  getFontFontstackStartEnd: t.procedure
    .input(
      type({
        fontstack: 'string',
        start: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        end: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
