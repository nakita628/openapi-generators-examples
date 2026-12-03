import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
