import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApprovalRuleTemplateNameInputSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName: t.procedure
    .input(UpdateApprovalRuleTemplateNameInputSchema)
    .output(UpdateApprovalRuleTemplateNameOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
