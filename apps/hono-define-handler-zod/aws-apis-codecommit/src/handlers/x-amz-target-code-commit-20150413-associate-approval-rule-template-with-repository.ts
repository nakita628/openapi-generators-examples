import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    postXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
