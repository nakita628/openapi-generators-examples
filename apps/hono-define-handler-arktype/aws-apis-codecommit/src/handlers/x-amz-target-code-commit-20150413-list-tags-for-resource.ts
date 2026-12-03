import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413ListTagsForResourceHandler } from '../routes'

export const xAmzTargetCodeCommit20150413ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
  postXAmzTargetCodeCommit20150413ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
