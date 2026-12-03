import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateConnection',
  postXAmzTargetOvertureServiceCreateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
