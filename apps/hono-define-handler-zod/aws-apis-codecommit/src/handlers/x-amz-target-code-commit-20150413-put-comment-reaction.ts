import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PutCommentReactionHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PutCommentReactionHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
  postXAmzTargetCodeCommit20150413PutCommentReactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
