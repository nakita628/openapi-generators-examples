import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
