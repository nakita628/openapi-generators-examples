import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEnvironmentTemplateVersionInputSchema,
  UpdateEnvironmentTemplateVersionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion: t.procedure
    .input(UpdateEnvironmentTemplateVersionInputSchema)
    .output(UpdateEnvironmentTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
