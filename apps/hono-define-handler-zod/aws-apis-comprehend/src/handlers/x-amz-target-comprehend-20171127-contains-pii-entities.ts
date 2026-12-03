import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ContainsPiiEntitiesHandler } from '../routes'

export const xAmzTargetComprehend20171127ContainsPiiEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ContainsPiiEntities',
  postXAmzTargetComprehend20171127ContainsPiiEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
