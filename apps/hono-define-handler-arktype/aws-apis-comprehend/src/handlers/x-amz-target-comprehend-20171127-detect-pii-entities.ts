import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectPiiEntitiesHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectPiiEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectPiiEntities',
  postXAmzTargetComprehend20171127DetectPiiEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
