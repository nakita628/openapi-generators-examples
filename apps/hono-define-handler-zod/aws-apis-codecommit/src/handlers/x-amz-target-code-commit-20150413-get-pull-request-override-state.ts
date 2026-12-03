import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetPullRequestOverrideStateHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetPullRequestOverrideStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
  postXAmzTargetCodeCommit20150413GetPullRequestOverrideStateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
