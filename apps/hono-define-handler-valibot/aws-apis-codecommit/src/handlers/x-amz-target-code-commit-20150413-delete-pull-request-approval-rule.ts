import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
  postXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
