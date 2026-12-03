import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ForbiddenExceptionSchema,
  ImageRecipeArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  PutImageRecipePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { PutimagerecipepolicyModel } from './model'

export const putimagerecipepolicy = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImageRecipeArn: ImageRecipeArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PutImageRecipePolicyResponse: PutImageRecipePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .put('/PutImageRecipePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutimagerecipepolicyModel.PutImageRecipePolicyHeaders,
    body: PutimagerecipepolicyModel.PutImageRecipePolicyBody,
    response: {
      200: 'PutImageRecipePolicyResponse',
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
        'Applies a policy to an image recipe. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImageRecipePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
      operationId: 'PutImageRecipePolicy',
    },
  })
