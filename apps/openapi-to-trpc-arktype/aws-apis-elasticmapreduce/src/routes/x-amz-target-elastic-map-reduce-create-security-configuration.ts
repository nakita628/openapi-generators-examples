import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSecurityConfigurationInputSchema,
  CreateSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceCreateSecurityConfiguration: t.procedure
    .input(CreateSecurityConfigurationInputSchema)
    .output(CreateSecurityConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
