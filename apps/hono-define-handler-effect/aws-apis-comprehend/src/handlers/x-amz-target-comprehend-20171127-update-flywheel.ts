import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127UpdateFlywheelHandler } from '../routes'

export const xAmzTargetComprehend20171127UpdateFlywheelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.UpdateFlywheel',
  postXAmzTargetComprehend20171127UpdateFlywheelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
