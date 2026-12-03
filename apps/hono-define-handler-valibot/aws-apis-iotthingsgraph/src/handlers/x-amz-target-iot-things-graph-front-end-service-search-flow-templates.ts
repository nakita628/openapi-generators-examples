import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
