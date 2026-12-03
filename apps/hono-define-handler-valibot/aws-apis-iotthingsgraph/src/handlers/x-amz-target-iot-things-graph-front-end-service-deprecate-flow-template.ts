import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
