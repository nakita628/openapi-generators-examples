import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSecurityConfigurationInputSchema,
  DeleteSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteSecurityConfiguration: t.procedure
    .input(DeleteSecurityConfigurationInputSchema)
    .output(DeleteSecurityConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
