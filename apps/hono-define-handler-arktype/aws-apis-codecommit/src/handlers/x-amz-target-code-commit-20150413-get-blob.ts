import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetBlobHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetBlobHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
  postXAmzTargetCodeCommit20150413GetBlobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
