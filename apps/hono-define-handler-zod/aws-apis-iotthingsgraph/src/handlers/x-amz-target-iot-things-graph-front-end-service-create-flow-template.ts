import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
