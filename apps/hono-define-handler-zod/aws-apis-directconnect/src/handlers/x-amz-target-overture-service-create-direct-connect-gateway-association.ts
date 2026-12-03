import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation',
    postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
