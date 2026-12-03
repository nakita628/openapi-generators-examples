import { Elysia } from 'elysia'
import {
  ComprehendEndpointArnSchema,
  DeleteEndpointRequestSchema,
  DeleteEndpointResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DeleteendpointModel } from './model'

export const xAmzTargetComprehend20171127Deleteendpoint = new Elysia()
  .model({
    ComprehendEndpointArn: ComprehendEndpointArnSchema,
    DeleteEndpointRequest: DeleteEndpointRequestSchema,
    DeleteEndpointResponse: DeleteEndpointResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DeleteEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DeleteendpointModel.DeleteEndpointHeaders,
    body: 'DeleteEndpointRequest',
    response: {
      200: 'DeleteEndpointResponse',
      480: 'InvalidRequestException',
      481: 'ResourceInUseException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be deleted in order for the model to be deleted. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      operationId: 'DeleteEndpoint',
    },
  })
