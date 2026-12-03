import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PostCommentForPullRequestHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PostCommentForPullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
  postXAmzTargetCodeCommit20150413PostCommentForPullRequestHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
