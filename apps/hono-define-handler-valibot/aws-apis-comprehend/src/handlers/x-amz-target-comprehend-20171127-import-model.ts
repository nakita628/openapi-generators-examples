import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ImportModelHandler } from '../routes'

export const xAmzTargetComprehend20171127ImportModelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ImportModel',
  postXAmzTargetComprehend20171127ImportModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
