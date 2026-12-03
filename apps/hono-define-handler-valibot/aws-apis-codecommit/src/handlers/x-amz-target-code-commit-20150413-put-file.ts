import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PutFileHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PutFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutFile',
  postXAmzTargetCodeCommit20150413PutFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
