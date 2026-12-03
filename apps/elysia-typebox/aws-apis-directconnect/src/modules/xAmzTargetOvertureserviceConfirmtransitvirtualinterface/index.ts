import { Elysia } from 'elysia'
import {
  ConfirmTransitVirtualInterfaceRequestSchema,
  ConfirmTransitVirtualInterfaceResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceStateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceConfirmtransitvirtualinterfaceModel } from './model'

export const xAmzTargetOvertureserviceConfirmtransitvirtualinterface = new Elysia()
  .model({
    ConfirmTransitVirtualInterfaceRequest: ConfirmTransitVirtualInterfaceRequestSchema,
    ConfirmTransitVirtualInterfaceResponse: ConfirmTransitVirtualInterfaceResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceState: VirtualInterfaceStateSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceConfirmtransitvirtualinterfaceModel.ConfirmTransitVirtualInterfaceHeaders,
      body: 'ConfirmTransitVirtualInterfaceRequest',
      response: {
        200: 'ConfirmTransitVirtualInterfaceResponse',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          '<p>Accepts ownership of a transit virtual interface created by another Amazon Web Services account.</p> <p> After the owner of the transit virtual interface makes this call, the specified transit virtual interface is created and made available to handle traffic.</p>',
        operationId: 'ConfirmTransitVirtualInterface',
      },
    },
  )
