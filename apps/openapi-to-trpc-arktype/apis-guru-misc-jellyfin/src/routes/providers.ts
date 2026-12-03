import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersSubtitlesSubtitlesId: t.procedure
    .input(type({ id: type('string').describe('The item id.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
