import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesHandler } from '../routes'

export const xAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes',
  postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
