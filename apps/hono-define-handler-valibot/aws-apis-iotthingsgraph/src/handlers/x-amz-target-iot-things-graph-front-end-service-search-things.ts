import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
