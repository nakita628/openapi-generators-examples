import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceConfirmTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
  postXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
