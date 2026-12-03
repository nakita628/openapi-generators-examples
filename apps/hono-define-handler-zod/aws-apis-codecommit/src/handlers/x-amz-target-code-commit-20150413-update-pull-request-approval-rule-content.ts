import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
