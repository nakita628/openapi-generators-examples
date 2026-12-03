import { Elysia, t } from 'elysia'
import {
  ConnectorIdSchema,
  DeleteConnectorRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteconnectorModel } from './model'

export const xAmzTargetTransferserviceDeleteconnector = new Elysia()
  .model({
    ConnectorId: ConnectorIdSchema,
    DeleteConnectorRequest: DeleteConnectorRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteConnector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteconnectorModel.DeleteConnectorHeaders,
    body: 'DeleteConnectorRequest',
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Deletes the agreement that's specified in the provided <code>ConnectorId</code>.",
      operationId: 'DeleteConnector',
    },
  })
