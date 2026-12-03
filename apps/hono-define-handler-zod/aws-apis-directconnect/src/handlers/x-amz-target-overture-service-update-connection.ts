import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUpdateConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceUpdateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateConnection',
  postXAmzTargetOvertureServiceUpdateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
