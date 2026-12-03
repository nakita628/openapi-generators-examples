import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateApprovalRuleTemplateWithRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository: t.procedure
      .input(AssociateApprovalRuleTemplateWithRepositoryInputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
