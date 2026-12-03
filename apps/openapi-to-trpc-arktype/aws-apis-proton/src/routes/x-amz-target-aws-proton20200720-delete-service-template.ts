import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceTemplateInputSchema, DeleteServiceTemplateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteServiceTemplateRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteServiceTemplate: t.procedure
    .input(DeleteServiceTemplateInputSchema)
    .output(DeleteServiceTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
