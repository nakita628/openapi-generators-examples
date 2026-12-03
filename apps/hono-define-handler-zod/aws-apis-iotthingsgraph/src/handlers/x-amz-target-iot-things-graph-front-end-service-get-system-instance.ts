import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
