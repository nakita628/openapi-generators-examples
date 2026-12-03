import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAllocateHostedConnectionHandler } from '../routes'

export const xAmzTargetOvertureServiceAllocateHostedConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateHostedConnection',
  postXAmzTargetOvertureServiceAllocateHostedConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
