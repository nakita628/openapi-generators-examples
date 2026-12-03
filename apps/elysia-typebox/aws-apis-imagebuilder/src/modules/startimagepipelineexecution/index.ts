import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ImageBuildVersionArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StartImagePipelineExecutionResponseSchema,
} from '../../components/schemas'
import { StartimagepipelineexecutionModel } from './model'

export const startimagepipelineexecution = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartImagePipelineExecutionResponse: StartImagePipelineExecutionResponseSchema,
  })
  .put('/StartImagePipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StartimagepipelineexecutionModel.StartImagePipelineExecutionHeaders,
    body: StartimagepipelineexecutionModel.StartImagePipelineExecutionBody,
    response: {
      200: 'StartImagePipelineExecutionResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
      485: 'IdempotentParameterMismatchException',
      486: 'ForbiddenException',
      487: 'CallRateLimitExceededException',
      488: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Manually triggers a pipeline to create an image.',
      operationId: 'StartImagePipelineExecution',
    },
  })
