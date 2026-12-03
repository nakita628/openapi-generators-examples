import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
