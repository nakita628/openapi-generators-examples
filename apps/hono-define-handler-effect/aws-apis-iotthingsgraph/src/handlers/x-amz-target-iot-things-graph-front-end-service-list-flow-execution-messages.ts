import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
