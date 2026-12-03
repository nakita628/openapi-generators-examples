import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveManagedScalingPolicyInputSchema,
  RemoveManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveManagedScalingPolicy: t.procedure
    .input(RemoveManagedScalingPolicyInputSchema)
    .output(RemoveManagedScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
