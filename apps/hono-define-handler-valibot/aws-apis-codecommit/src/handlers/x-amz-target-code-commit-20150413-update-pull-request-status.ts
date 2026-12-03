import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdatePullRequestStatusHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdatePullRequestStatusHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
  postXAmzTargetCodeCommit20150413UpdatePullRequestStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
