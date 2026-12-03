import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(type(RegionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
