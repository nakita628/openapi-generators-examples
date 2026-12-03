import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
