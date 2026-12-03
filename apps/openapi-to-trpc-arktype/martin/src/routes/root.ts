import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSourceIds: t.procedure.input(type({ source_ids: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSourceIdsZXY: t.procedure
    .input(
      type({
        source_ids: 'string',
        z: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        x: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        y: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
