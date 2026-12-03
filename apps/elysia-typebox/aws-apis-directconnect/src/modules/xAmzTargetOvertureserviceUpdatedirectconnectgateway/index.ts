import { Elysia } from 'elysia'
import {
  DirectConnectClientExceptionSchema,
  DirectConnectGatewaySchema,
  DirectConnectGatewayIdSchema,
  DirectConnectGatewayNameSchema,
  DirectConnectGatewayStateSchema,
  DirectConnectServerExceptionSchema,
  LongAsnSchema,
  OwnerAccountSchema,
  StateChangeErrorSchema,
  UpdateDirectConnectGatewayRequestSchema,
  UpdateDirectConnectGatewayResponseSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceUpdatedirectconnectgatewayModel } from './model'

export const xAmzTargetOvertureserviceUpdatedirectconnectgateway = new Elysia()
  .model({
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGateway: DirectConnectGatewaySchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectGatewayName: DirectConnectGatewayNameSchema,
    DirectConnectGatewayState: DirectConnectGatewayStateSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    LongAsn: LongAsnSchema,
    OwnerAccount: OwnerAccountSchema,
    StateChangeError: StateChangeErrorSchema,
    UpdateDirectConnectGatewayRequest: UpdateDirectConnectGatewayRequestSchema,
    UpdateDirectConnectGatewayResponse: UpdateDirectConnectGatewayResponseSchema,
  })
  .post('/#X-Amz-Target=OvertureService.UpdateDirectConnectGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceUpdatedirectconnectgatewayModel.UpdateDirectConnectGatewayHeaders,
    body: 'UpdateDirectConnectGatewayRequest',
    response: {
      200: 'UpdateDirectConnectGatewayResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: 'Updates the name of a current Direct Connect gateway.',
      operationId: 'UpdateDirectConnectGateway',
    },
  })
