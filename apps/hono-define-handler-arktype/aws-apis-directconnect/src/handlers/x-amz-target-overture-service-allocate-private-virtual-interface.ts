import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface',
  postXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
