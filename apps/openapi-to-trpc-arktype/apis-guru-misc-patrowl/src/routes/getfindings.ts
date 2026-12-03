import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FindingsSchema } from '../components'

const t = initTRPC.create()

export const getfindingsRouter = t.router({
  getGetfindingsScanId: t.procedure
    .input(type({ scanId: 'number.integer' }))
    .output(FindingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
