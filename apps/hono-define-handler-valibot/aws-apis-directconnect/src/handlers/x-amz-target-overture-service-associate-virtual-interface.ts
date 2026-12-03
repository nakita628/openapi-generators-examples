import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAssociateVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceAssociateVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AssociateVirtualInterface',
  postXAmzTargetOvertureServiceAssociateVirtualInterfaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
