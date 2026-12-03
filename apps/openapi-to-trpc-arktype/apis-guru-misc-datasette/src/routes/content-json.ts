import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contentJsonRouter = t.router({
  getContentJson: t.procedure
    .input(type({ sql: 'string', _shape: "'array'" }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
