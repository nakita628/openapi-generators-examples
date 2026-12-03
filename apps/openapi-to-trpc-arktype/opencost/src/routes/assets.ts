import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssetsResponseSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(type({ window: 'string' }))
    .output(AssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
