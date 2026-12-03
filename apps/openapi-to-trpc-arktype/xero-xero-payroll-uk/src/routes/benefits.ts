import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BenefitObjectSchema, BenefitSchema, BenefitsSchema } from '../components'

const t = initTRPC.create()

export const BenefitsRouter = t.router({
  getBenefits: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(BenefitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBenefits: t.procedure
    .input(BenefitSchema)
    .output(BenefitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBenefitsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(BenefitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
