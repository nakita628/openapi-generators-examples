import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetCommentHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetCommentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetComment',
  postXAmzTargetCodeCommit20150413GetCommentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
