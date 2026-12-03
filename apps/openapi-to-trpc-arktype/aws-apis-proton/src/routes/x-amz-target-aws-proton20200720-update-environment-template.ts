import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEnvironmentTemplateInputSchema,
  UpdateEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplate: t.procedure
    .input(UpdateEnvironmentTemplateInputSchema)
    .output(UpdateEnvironmentTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
