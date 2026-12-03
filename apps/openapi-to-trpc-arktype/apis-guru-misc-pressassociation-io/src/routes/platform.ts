import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatform: t.procedure
    .input(type({ 'aliases?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformId: t.procedure
    .input(type({ platformId: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformIdRegion: t.procedure
    .input(type({ platformId: 'string', 'aliases?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
