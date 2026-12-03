import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreateApprovalRuleTemplateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
  postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
