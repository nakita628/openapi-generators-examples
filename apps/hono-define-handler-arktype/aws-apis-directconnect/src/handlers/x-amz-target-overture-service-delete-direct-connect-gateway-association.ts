import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
