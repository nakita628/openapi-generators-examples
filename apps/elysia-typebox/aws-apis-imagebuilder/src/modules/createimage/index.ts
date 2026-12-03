import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  CreateImageResponseSchema,
  EcrConfigurationSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ImageBuildVersionArnSchema,
  ImageTestsTimeoutMinutesSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NullableBooleanSchema,
  ResourceInUseExceptionSchema,
  ServiceExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { CreateimageModel } from './model'

export const createimage = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    CreateImageResponse: CreateImageResponseSchema,
    EcrConfiguration: EcrConfigurationSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    ImageTestsTimeoutMinutes: ImageTestsTimeoutMinutesSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NullableBoolean: NullableBooleanSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StringList: StringListSchema,
    TagValue: TagValueSchema,
  })
  .put('/CreateImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateimageModel.CreateImageHeaders,
    body: CreateimageModel.CreateImageBody,
    response: {
      200: 'CreateImageResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'ResourceInUseException',
      488: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new image. This request will create a new image along with all of the configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a ContainerRecipeArn or an ImageRecipeArn.',
      operationId: 'CreateImage',
    },
  })
