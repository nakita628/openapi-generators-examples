import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UpdateCommentHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UpdateCommentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
  postXAmzTargetCodeCommit20150413UpdateCommentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
