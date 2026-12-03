import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
