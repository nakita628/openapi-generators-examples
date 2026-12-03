import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetPullRequestHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetPullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
  postXAmzTargetCodeCommit20150413GetPullRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
