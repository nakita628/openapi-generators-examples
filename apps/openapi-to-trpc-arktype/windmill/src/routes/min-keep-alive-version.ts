import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const minKeepAliveVersionRouter = t.router({
  getMinKeepAliveVersion: t.procedure
    .output(
      type({
        worker: type('string').describe('minimum version for normal workers'),
        agent: type('string').describe('minimum version for agent workers'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
