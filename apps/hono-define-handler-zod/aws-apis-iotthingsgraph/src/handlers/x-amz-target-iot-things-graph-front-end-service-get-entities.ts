import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
  postXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
