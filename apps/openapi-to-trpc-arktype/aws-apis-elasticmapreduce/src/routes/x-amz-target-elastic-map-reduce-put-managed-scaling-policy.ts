import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutManagedScalingPolicyInputSchema,
  PutManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutManagedScalingPolicy: t.procedure
    .input(PutManagedScalingPolicyInputSchema)
    .output(PutManagedScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
