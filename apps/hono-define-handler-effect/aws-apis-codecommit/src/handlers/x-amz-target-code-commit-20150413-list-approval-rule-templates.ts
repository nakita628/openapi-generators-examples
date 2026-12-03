import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListApprovalRuleTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
