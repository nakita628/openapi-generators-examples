import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
