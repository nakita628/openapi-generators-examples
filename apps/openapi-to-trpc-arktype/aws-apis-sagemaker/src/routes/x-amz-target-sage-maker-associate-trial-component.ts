import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateTrialComponentRequestSchema,
  AssociateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerAssociateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerAssociateTrialComponent: t.procedure
    .input(AssociateTrialComponentRequestSchema)
    .output(AssociateTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
