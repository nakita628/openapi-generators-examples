import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceCreatePrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface',
  postXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
