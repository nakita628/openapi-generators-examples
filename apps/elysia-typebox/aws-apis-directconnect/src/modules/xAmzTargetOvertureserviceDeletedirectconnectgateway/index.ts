import { Elysia } from 'elysia'
import {
  DeleteDirectConnectGatewayRequestSchema,
  DeleteDirectConnectGatewayResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewaySchema,
  DirectConnectGatewayIdSchema,
  DirectConnectGatewayNameSchema,
  DirectConnectGatewayStateSchema,
  DirectConnectServerExceptionSchema,
  LongAsnSchema,
  OwnerAccountSchema,
  StateChangeErrorSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDeletedirectconnectgatewayModel } from './model'

export const xAmzTargetOvertureserviceDeletedirectconnectgateway = new Elysia()
  .model({
    DeleteDirectConnectGatewayRequest: DeleteDirectConnectGatewayRequestSchema,
    DeleteDirectConnectGatewayResult: DeleteDirectConnectGatewayResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGateway: DirectConnectGatewaySchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectGatewayName: DirectConnectGatewayNameSchema,
    DirectConnectGatewayState: DirectConnectGatewayStateSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    LongAsn: LongAsnSchema,
    OwnerAccount: OwnerAccountSchema,
    StateChangeError: StateChangeErrorSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DeleteDirectConnectGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceDeletedirectconnectgatewayModel.DeleteDirectConnectGatewayHeaders,
    body: 'DeleteDirectConnectGatewayRequest',
    response: {
      200: 'DeleteDirectConnectGatewayResult',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway.',
      operationId: 'DeleteDirectConnectGateway',
    },
  })
