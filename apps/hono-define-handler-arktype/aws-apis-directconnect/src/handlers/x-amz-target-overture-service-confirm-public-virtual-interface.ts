import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceConfirmPublicVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface',
  postXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
