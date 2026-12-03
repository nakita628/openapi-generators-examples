import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
  postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
