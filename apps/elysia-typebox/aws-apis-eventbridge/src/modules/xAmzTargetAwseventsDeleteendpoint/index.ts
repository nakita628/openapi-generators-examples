import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteEndpointRequestSchema,
  DeleteEndpointResponseSchema,
  EndpointNameSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeleteendpointModel } from './model'

export const xAmzTargetAwseventsDeleteendpoint = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteEndpointRequest: DeleteEndpointRequestSchema,
    DeleteEndpointResponse: DeleteEndpointResponseSchema,
    EndpointName: EndpointNameSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeleteendpointModel.DeleteEndpointHeaders,
    body: 'DeleteEndpointRequest',
    response: {
      200: 'DeleteEndpointResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Delete an existing global endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
      operationId: 'DeleteEndpoint',
    },
  })
