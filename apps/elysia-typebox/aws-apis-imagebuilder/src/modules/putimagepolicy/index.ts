import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ForbiddenExceptionSchema,
  ImageBuildVersionArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  PutImagePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { PutimagepolicyModel } from './model'

export const putimagepolicy = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PutImagePolicyResponse: PutImagePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .put('/PutImagePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutimagepolicyModel.PutImagePolicyHeaders,
    body: PutimagepolicyModel.PutImagePolicyBody,
    response: {
      200: 'PutImagePolicyResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'InvalidParameterValueException',
      485: 'ResourceNotFoundException',
      486: 'ForbiddenException',
      487: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Applies a policy to an image. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImagePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      operationId: 'PutImagePolicy',
    },
  })
