import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
