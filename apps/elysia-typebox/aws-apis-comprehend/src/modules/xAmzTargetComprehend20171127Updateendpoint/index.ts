import { Elysia } from 'elysia'
import {
  ComprehendEndpointArnSchema,
  ComprehendFlywheelArnSchema,
  ComprehendModelArnSchema,
  IamRoleArnSchema,
  InferenceUnitsIntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateEndpointRequestSchema,
  UpdateEndpointResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127UpdateendpointModel } from './model'

export const xAmzTargetComprehend20171127Updateendpoint = new Elysia()
  .model({
    ComprehendEndpointArn: ComprehendEndpointArnSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    ComprehendModelArn: ComprehendModelArnSchema,
    IamRoleArn: IamRoleArnSchema,
    InferenceUnitsInteger: InferenceUnitsIntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateEndpointRequest: UpdateEndpointRequestSchema,
    UpdateEndpointResponse: UpdateEndpointResponseSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.UpdateEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127UpdateendpointModel.UpdateEndpointHeaders,
    body: 'UpdateEndpointRequest',
    response: {
      200: 'UpdateEndpointResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceInUseException',
      483: 'ResourceLimitExceededException',
      484: 'ResourceNotFoundException',
      485: 'ResourceUnavailableException',
      486: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      operationId: 'UpdateEndpoint',
    },
  })
