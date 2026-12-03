import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeleteCommentContentHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeleteCommentContentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
  postXAmzTargetCodeCommit20150413DeleteCommentContentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
