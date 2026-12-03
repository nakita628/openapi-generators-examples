import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
  postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
