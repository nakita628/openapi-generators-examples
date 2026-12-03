import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetCommentsForPullRequestHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetCommentsForPullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
  postXAmzTargetCodeCommit20150413GetCommentsForPullRequestHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
