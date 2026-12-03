import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          repositoryName: type(RepositoryNameSchema).and(
            type('unknown').describe(
              'The name of the repository for which you want to list all associated approval rule templates.',
            ),
          ),
        }),
      )
      .output(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
