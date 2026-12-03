import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetPullRequestApprovalStatesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
  postXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
