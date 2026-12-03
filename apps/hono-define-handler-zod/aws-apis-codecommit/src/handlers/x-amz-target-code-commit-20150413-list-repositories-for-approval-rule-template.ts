import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
