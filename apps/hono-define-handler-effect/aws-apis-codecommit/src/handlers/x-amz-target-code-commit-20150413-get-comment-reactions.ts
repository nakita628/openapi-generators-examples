import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetCommentReactionsHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetCommentReactionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
  postXAmzTargetCodeCommit20150413GetCommentReactionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
