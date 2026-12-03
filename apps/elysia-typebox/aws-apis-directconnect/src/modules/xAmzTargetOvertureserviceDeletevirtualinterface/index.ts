import { Elysia } from 'elysia'
import {
  DeleteVirtualInterfaceRequestSchema,
  DeleteVirtualInterfaceResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceStateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDeletevirtualinterfaceModel } from './model'

export const xAmzTargetOvertureserviceDeletevirtualinterface = new Elysia()
  .model({
    DeleteVirtualInterfaceRequest: DeleteVirtualInterfaceRequestSchema,
    DeleteVirtualInterfaceResponse: DeleteVirtualInterfaceResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceState: VirtualInterfaceStateSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DeleteVirtualInterface', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDeletevirtualinterfaceModel.DeleteVirtualInterfaceHeaders,
    body: 'DeleteVirtualInterfaceRequest',
    response: {
      200: 'DeleteVirtualInterfaceResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: 'Deletes a virtual interface.',
      operationId: 'DeleteVirtualInterface',
    },
  })
