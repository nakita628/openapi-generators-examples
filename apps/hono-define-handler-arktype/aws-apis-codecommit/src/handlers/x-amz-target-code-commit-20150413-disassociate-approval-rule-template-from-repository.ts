import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
