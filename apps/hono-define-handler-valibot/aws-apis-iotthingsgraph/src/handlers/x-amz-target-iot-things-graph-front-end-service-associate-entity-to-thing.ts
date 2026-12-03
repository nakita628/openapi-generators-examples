import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
  postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
