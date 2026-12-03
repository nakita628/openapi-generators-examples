import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreatePublicVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceCreatePublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreatePublicVirtualInterface',
  postXAmzTargetOvertureServiceCreatePublicVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
