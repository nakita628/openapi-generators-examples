import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEnvironmentTemplateInputSchema,
  DeleteEnvironmentTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentTemplate: t.procedure
    .input(DeleteEnvironmentTemplateInputSchema)
    .output(DeleteEnvironmentTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
