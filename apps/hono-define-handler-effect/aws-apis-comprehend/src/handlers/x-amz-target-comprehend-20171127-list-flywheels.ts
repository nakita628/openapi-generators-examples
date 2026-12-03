import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListFlywheelsHandler } from '../routes'

export const xAmzTargetComprehend20171127ListFlywheelsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListFlywheels',
  postXAmzTargetComprehend20171127ListFlywheelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
