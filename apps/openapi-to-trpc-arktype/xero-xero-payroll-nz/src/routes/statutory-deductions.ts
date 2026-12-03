import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatutoryDeductionObjectSchema, StatutoryDeductionsSchema } from '../components'

const t = initTRPC.create()

export const StatutoryDeductionsRouter = t.router({
  getStatutoryDeductions: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(StatutoryDeductionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryDeductionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(StatutoryDeductionObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
