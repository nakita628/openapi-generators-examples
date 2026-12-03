import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUpdateDirectConnectGatewayHandler } from '../routes'

export const xAmzTargetOvertureServiceUpdateDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.UpdateDirectConnectGateway',
  postXAmzTargetOvertureServiceUpdateDirectConnectGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
