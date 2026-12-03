import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413UntagResourceHandler } from '../routes'

export const xAmzTargetCodeCommit20150413UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
  postXAmzTargetCodeCommit20150413UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
