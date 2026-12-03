import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler } from '../routes'

export const xAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
