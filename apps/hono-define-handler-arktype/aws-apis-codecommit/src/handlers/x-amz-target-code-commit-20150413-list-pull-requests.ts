import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListPullRequestsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListPullRequestsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
  postXAmzTargetCodeCommit20150413ListPullRequestsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
