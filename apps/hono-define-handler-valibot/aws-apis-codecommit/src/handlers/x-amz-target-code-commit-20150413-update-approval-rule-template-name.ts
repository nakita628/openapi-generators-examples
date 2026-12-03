import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
