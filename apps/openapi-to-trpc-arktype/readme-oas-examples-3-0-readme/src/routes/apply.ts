import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplySchema, JobOpeningSchema } from '../components'

const t = initTRPC.create()

export const applyRouter = t.router({
  getApply: t.procedure.output(type(JobOpeningSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApply: t.procedure.input(ApplySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
