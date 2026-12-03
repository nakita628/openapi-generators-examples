import { Elysia } from 'elysia'
import {
  ConfirmPublicVirtualInterfaceRequestSchema,
  ConfirmPublicVirtualInterfaceResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceStateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceConfirmpublicvirtualinterfaceModel } from './model'

export const xAmzTargetOvertureserviceConfirmpublicvirtualinterface = new Elysia()
  .model({
    ConfirmPublicVirtualInterfaceRequest: ConfirmPublicVirtualInterfaceRequestSchema,
    ConfirmPublicVirtualInterfaceResponse: ConfirmPublicVirtualInterfaceResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceState: VirtualInterfaceStateSchema,
  })
  .post('/#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceConfirmpublicvirtualinterfaceModel.ConfirmPublicVirtualInterfaceHeaders,
    body: 'ConfirmPublicVirtualInterfaceRequest',
    response: {
      200: 'ConfirmPublicVirtualInterfaceResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Accepts ownership of a public virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the specified virtual interface is created and made available to handle traffic.</p>',
      operationId: 'ConfirmPublicVirtualInterface',
    },
  })
