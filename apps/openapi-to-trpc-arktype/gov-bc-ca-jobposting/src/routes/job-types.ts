import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobTypeSchema } from '../components'

const t = initTRPC.create()

export const jobTypesRouter = t.router({
  getJobTypes: t.procedure.output(type(JobTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
