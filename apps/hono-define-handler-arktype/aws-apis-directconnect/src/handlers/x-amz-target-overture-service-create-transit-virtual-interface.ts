import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateTransitVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateTransitVirtualInterface',
  postXAmzTargetOvertureServiceCreateTransitVirtualInterfaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
