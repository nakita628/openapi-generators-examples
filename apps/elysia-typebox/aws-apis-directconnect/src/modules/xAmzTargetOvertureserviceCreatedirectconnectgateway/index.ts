import { Elysia } from 'elysia'
import {
  CreateDirectConnectGatewayRequestSchema,
  CreateDirectConnectGatewayResultSchema,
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
import { XAmzTargetOvertureserviceCreatedirectconnectgatewayModel } from './model'

export const xAmzTargetOvertureserviceCreatedirectconnectgateway = new Elysia()
  .model({
    CreateDirectConnectGatewayRequest: CreateDirectConnectGatewayRequestSchema,
    CreateDirectConnectGatewayResult: CreateDirectConnectGatewayResultSchema,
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
  .post('/#X-Amz-Target=OvertureService.CreateDirectConnectGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceCreatedirectconnectgatewayModel.CreateDirectConnectGatewayHeaders,
    body: 'CreateDirectConnectGatewayRequest',
    response: {
      200: 'CreateDirectConnectGatewayResult',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Creates a Direct Connect gateway, which is an intermediate object that enables you to connect a set of virtual interfaces and virtual private gateways. A Direct Connect gateway is global and visible in any Amazon Web Services Region after it is created. The virtual interfaces and virtual private gateways that are connected through a Direct Connect gateway can be in different Amazon Web Services Regions. This enables you to connect to a VPC in any Region, regardless of the Region in which the virtual interfaces are located, and pass traffic between them.',
      operationId: 'CreateDirectConnectGateway',
    },
  })
