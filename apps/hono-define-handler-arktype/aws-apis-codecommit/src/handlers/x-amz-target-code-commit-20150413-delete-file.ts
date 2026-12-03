import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413DeleteFileHandler } from '../routes'

export const xAmzTargetCodeCommit20150413DeleteFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteFile',
  postXAmzTargetCodeCommit20150413DeleteFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
