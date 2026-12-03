import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const studioRouter = t.router({
  getStudioStudioId: t.procedure
    .input(type({ studioId: 'number' }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
