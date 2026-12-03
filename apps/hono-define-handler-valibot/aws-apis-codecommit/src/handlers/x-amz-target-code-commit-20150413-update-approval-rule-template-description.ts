import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
