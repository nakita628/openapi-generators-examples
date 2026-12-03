import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127CreateFlywheelHandler } from '../routes'

export const xAmzTargetComprehend20171127CreateFlywheelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateFlywheel',
  postXAmzTargetComprehend20171127CreateFlywheelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
