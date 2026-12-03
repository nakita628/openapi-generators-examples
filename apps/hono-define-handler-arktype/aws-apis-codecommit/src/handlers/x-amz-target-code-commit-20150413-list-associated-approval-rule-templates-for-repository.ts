import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
