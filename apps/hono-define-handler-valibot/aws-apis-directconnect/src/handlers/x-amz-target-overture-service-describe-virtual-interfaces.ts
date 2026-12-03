import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeVirtualInterfacesHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeVirtualInterfacesHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeVirtualInterfaces',
  postXAmzTargetOvertureServiceDescribeVirtualInterfacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
