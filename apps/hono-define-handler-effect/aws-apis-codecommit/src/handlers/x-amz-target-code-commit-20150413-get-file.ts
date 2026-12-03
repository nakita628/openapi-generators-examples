import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetFileHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetFile',
  postXAmzTargetCodeCommit20150413GetFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
