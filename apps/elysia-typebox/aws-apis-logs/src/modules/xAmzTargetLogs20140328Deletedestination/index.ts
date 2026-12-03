import { Elysia, t } from 'elysia'
import {
  DeleteDestinationRequestSchema,
  DestinationNameSchema,
  InvalidParameterExceptionSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletedestinationModel } from './model'

export const xAmzTargetLogs20140328Deletedestination = new Elysia()
  .model({
    DeleteDestinationRequest: DeleteDestinationRequestSchema,
    DestinationName: DestinationNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteDestination', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeletedestinationModel.DeleteDestinationHeaders,
    body: 'DeleteDestinationRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified destination, and eventually disables all the subscription filters that publish to it. This operation does not delete the physical resource encapsulated by the destination.',
      operationId: 'DeleteDestination',
    },
  })
