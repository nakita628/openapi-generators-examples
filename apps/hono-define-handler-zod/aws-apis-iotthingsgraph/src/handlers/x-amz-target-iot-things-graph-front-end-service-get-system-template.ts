import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
