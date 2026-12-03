import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ContainerRecipeArnSchema,
  ForbiddenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  PutContainerRecipePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { PutcontainerrecipepolicyModel } from './model'

export const putcontainerrecipepolicy = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ContainerRecipeArn: ContainerRecipeArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PutContainerRecipePolicyResponse: PutContainerRecipePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .put('/PutContainerRecipePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutcontainerrecipepolicyModel.PutContainerRecipePolicyHeaders,
    body: PutcontainerrecipepolicyModel.PutContainerRecipePolicyBody,
    response: {
      200: 'PutContainerRecipePolicyResponse',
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
        'Applies a policy to a container image. We recommend that you call the RAM API CreateResourceShare (https://docs.aws.amazon.com//ram/latest/APIReference/API_CreateResourceShare.html) to share resources. If you call the Image Builder API <code>PutContainerImagePolicy</code>, you must also call the RAM API PromoteResourceShareCreatedFromPolicy (https://docs.aws.amazon.com//ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html) in order for the resource to be visible to all principals with whom the resource is shared.',
      operationId: 'PutContainerRecipePolicy',
    },
  })
