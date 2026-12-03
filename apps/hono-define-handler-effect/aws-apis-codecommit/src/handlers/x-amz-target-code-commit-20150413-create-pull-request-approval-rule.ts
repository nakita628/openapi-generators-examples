import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
  postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
