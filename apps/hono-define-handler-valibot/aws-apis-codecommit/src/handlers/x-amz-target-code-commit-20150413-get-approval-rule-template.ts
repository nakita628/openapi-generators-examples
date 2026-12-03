import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetApprovalRuleTemplateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
  postXAmzTargetCodeCommit20150413GetApprovalRuleTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
