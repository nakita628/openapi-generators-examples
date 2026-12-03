import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceUntagResourceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
  postXAmzTargetIotThingsGraphFrontEndServiceUntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
