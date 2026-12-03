import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
