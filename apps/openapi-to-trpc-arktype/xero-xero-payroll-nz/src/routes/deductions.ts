import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeductionObjectSchema, DeductionSchema, DeductionsSchema } from '../components'

const t = initTRPC.create()

export const DeductionsRouter = t.router({
  getDeductions: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(DeductionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeductions: t.procedure
    .input(DeductionSchema)
    .output(DeductionObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeductionsDeductionId: t.procedure
    .input(type({ deductionId: 'string.uuid' }))
    .output(DeductionObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
