import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
