import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PostCommentReplyHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PostCommentReplyHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
  postXAmzTargetCodeCommit20150413PostCommentReplyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
