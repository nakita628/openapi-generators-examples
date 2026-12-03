import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectEntitiesHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectEntities',
  postXAmzTargetComprehend20171127DetectEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
