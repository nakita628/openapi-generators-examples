import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
