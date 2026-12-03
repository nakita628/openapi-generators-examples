import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateServiceTemplateVersionInputSchema,
  CreateServiceTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720CreateServiceTemplateVersion: t.procedure
    .input(CreateServiceTemplateVersionInputSchema)
    .output(CreateServiceTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
