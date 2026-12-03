import { Elysia } from 'elysia'
import {
  ClientRequestTokenStringSchema,
  ComprehendFlywheelArnSchema,
  FlywheelIterationIdSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartFlywheelIterationRequestSchema,
  StartFlywheelIterationResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StartflywheeliterationModel } from './model'

export const xAmzTargetComprehend20171127Startflywheeliteration = new Elysia()
  .model({
    ClientRequestTokenString: ClientRequestTokenStringSchema,
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    FlywheelIterationId: FlywheelIterationIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartFlywheelIterationRequest: StartFlywheelIterationRequestSchema,
    StartFlywheelIterationResponse: StartFlywheelIterationResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.StartFlywheelIteration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127StartflywheeliterationModel.StartFlywheelIterationHeaders,
    body: 'StartFlywheelIterationRequest',
    response: {
      200: 'StartFlywheelIterationResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Start the flywheel iteration.This operation uses any new datasets to train a new model version. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      operationId: 'StartFlywheelIteration',
    },
  })
