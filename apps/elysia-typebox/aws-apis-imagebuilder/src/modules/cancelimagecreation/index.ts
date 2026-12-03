import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  CancelImageCreationResponseSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ImageBuildVersionArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceInUseExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { CancelimagecreationModel } from './model'

export const cancelimagecreation = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    CancelImageCreationResponse: CancelImageCreationResponseSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .put('/CancelImageCreation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelimagecreationModel.CancelImageCreationHeaders,
    body: CancelimagecreationModel.CancelImageCreationBody,
    response: {
      200: 'CancelImageCreationResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'CancelImageCreation cancels the creation of Image. This operation can only be used on images in a non-terminal state.',
      operationId: 'CancelImageCreation',
    },
  })
