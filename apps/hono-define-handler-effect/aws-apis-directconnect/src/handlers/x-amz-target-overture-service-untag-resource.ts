import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUntagResourceHandler } from '../routes'

export const xAmzTargetOvertureServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UntagResource',
  postXAmzTargetOvertureServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
