import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateDirectConnectGatewayHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateDirectConnectGateway',
  postXAmzTargetOvertureServiceCreateDirectConnectGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
