import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const sharedRegionsRouter = t.router({
  getSharedRegions: t.procedure.output(type(RegionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
