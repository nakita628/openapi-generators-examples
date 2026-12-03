import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
