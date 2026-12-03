import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
