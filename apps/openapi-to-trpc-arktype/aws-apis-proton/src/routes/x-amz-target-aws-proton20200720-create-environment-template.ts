import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEnvironmentTemplateInputSchema,
  CreateEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720CreateEnvironmentTemplate: t.procedure
    .input(CreateEnvironmentTemplateInputSchema)
    .output(CreateEnvironmentTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
