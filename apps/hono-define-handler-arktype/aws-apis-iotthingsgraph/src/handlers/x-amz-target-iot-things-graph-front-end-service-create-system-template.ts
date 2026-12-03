import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
