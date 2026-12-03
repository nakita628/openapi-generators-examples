import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceTagResourceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
  postXAmzTargetIotThingsGraphFrontEndServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
