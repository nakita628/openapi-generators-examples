import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413CreatePullRequestHandler } from '../routes'

export const xAmzTargetCodeCommit20150413CreatePullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
  postXAmzTargetCodeCommit20150413CreatePullRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
