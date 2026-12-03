import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateConfigurationItemsToApplicationRequestSchema,
  AssociateConfigurationItemsToApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationRouter =
  t.router({
    postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication: t.procedure
      .input(AssociateConfigurationItemsToApplicationRequestSchema)
      .output(AssociateConfigurationItemsToApplicationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
