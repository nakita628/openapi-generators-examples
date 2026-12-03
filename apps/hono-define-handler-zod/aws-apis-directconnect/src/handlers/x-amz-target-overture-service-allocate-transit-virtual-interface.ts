import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface',
  postXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
