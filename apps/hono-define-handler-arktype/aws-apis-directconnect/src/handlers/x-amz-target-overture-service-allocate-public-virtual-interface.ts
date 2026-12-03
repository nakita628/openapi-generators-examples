import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceAllocatePublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface',
  postXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
