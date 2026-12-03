import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413TagResourceHandler } from '../routes'

export const xAmzTargetCodeCommit20150413TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.TagResource',
  postXAmzTargetCodeCommit20150413TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
