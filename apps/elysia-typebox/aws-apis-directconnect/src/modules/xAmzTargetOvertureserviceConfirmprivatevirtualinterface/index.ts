import { Elysia } from 'elysia'
import {
  ConfirmPrivateVirtualInterfaceRequestSchema,
  ConfirmPrivateVirtualInterfaceResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  VirtualGatewayIdSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceStateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceConfirmprivatevirtualinterfaceModel } from './model'

export const xAmzTargetOvertureserviceConfirmprivatevirtualinterface = new Elysia()
  .model({
    ConfirmPrivateVirtualInterfaceRequest: ConfirmPrivateVirtualInterfaceRequestSchema,
    ConfirmPrivateVirtualInterfaceResponse: ConfirmPrivateVirtualInterfaceResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    VirtualGatewayId: VirtualGatewayIdSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceState: VirtualInterfaceStateSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceConfirmprivatevirtualinterfaceModel.ConfirmPrivateVirtualInterfaceHeaders,
      body: 'ConfirmPrivateVirtualInterfaceRequest',
      response: {
        200: 'ConfirmPrivateVirtualInterfaceResponse',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Accepts ownership of a private virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the virtual interface is created and attached to the specified virtual private gateway or Direct Connect gateway, and is made available to handle traffic.</p>',
        operationId: 'ConfirmPrivateVirtualInterface',
      },
    },
  )
