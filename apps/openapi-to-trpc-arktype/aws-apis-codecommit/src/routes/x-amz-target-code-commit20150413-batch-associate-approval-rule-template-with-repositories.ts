import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesRouter =
  t.router({
    postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories: t.procedure
      .input(BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema)
      .output(BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
