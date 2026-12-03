import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
