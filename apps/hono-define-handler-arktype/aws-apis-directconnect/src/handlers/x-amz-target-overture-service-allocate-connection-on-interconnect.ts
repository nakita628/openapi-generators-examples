import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAllocateConnectionOnInterconnectHandler } from '../routes'

export const xAmzTargetOvertureServiceAllocateConnectionOnInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect',
  postXAmzTargetOvertureServiceAllocateConnectionOnInterconnectHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
