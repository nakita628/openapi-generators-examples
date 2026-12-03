import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
