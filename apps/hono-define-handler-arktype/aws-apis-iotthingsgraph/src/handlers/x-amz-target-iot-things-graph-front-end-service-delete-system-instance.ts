import { Hono } from 'hono'
import { postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceHandler } from '../routes'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
