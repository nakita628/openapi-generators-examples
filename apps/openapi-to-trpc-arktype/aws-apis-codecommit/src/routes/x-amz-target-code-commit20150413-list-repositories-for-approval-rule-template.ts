import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApprovalRuleTemplateNameSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
          type('unknown').describe(
            'The name of the approval rule template for which you want to list repositories that are associated with that template.',
          ),
        ),
      }),
    )
    .output(ListRepositoriesForApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
