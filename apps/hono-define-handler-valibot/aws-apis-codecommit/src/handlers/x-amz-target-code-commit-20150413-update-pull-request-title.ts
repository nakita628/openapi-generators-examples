import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdatePullRequestTitleHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdatePullRequestTitleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
  postXAmzTargetCodeCommit20150413UpdatePullRequestTitleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
