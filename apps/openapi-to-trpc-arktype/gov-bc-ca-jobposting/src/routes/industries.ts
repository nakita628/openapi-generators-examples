import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndustrySchema } from '../components'

const t = initTRPC.create()

export const IndustriesRouter = t.router({
  getIndustries: t.procedure.output(type(IndustrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
