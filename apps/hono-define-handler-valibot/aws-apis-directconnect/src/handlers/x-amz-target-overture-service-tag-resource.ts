import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceTagResourceHandler } from '../routes'

export const xAmzTargetOvertureServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.TagResource',
  postXAmzTargetOvertureServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
