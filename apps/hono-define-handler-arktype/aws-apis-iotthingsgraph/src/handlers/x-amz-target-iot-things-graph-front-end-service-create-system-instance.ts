import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
