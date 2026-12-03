import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { _200OKSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiMailServicePvtProvidersEmailProviderDkim: t.procedure
    .input(type({ EmailProvider: 'string' }))
    .output(_200OKSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
