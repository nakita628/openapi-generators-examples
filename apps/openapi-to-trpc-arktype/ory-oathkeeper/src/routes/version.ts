import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure
    .output(type({ version: type('string').describe('The version of Ory Oathkeeper.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
