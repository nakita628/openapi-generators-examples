import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

const t = initTRPC.create()

export const SuperannuationsRouter = t.router({
  getSuperannuations: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(SuperannuationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperannuations: t.procedure
    .input(BenefitSchema)
    .output(SuperannuationObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperannuationsSuperannuationID: t.procedure
    .input(type({ SuperannuationID: 'string.uuid' }))
    .output(SuperannuationObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
