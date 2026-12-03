import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
