import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectEntitiesHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectEntities',
  postXAmzTargetComprehend20171127BatchDetectEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
