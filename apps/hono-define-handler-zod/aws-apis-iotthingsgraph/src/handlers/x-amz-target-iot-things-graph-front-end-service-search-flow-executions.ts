import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
