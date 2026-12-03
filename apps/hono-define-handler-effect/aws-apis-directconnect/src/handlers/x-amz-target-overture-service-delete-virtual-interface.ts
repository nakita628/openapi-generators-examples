import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteVirtualInterfaceHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteVirtualInterface',
  postXAmzTargetOvertureServiceDeleteVirtualInterfaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
