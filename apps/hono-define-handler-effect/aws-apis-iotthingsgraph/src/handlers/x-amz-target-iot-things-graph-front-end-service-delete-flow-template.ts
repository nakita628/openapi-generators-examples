import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
