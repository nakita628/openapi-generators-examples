import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
  postXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
