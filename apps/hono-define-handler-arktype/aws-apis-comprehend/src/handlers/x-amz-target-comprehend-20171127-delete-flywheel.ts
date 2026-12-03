import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DeleteFlywheelHandler } from '../routes'

export const xAmzTargetComprehend20171127DeleteFlywheelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DeleteFlywheel',
  postXAmzTargetComprehend20171127DeleteFlywheelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
