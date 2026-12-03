import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
  postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
