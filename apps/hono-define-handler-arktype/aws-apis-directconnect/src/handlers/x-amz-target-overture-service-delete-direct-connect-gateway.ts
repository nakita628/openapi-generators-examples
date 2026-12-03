import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteDirectConnectGatewayHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteDirectConnectGateway',
  postXAmzTargetOvertureServiceDeleteDirectConnectGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
