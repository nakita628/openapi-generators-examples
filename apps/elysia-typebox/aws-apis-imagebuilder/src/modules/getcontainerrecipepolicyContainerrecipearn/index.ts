import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetContainerRecipePolicyResponseSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyDocumentSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { GetcontainerrecipepolicyContainerrecipearnModel } from './model'

export const getcontainerrecipepolicyContainerrecipearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetContainerRecipePolicyResponse: GetContainerRecipePolicyResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicyDocument: ResourcePolicyDocumentSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/GetContainerRecipePolicy#containerRecipeArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetcontainerrecipepolicyContainerrecipearnModel.GetContainerRecipePolicyQuery,
    headers: GetcontainerrecipepolicyContainerrecipearnModel.GetContainerRecipePolicyHeaders,
    response: {
      200: 'GetContainerRecipePolicyResponse',
      480: 'ServiceException',
      481: 'ServiceUnavailableException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the policy for a container recipe.',
      operationId: 'GetContainerRecipePolicy',
    },
  })
