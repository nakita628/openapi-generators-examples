import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetImageRecipePolicyResponseSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyDocumentSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { GetimagerecipepolicyImagerecipearnModel } from './model'

export const getimagerecipepolicyImagerecipearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetImageRecipePolicyResponse: GetImageRecipePolicyResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicyDocument: ResourcePolicyDocumentSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/GetImageRecipePolicy#imageRecipeArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetimagerecipepolicyImagerecipearnModel.GetImageRecipePolicyQuery,
    headers: GetimagerecipepolicyImagerecipearnModel.GetImageRecipePolicyHeaders,
    response: {
      200: 'GetImageRecipePolicyResponse',
      480: 'ServiceException',
      481: 'ServiceUnavailableException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Gets an image recipe policy.',
      operationId: 'GetImageRecipePolicy',
    },
  })
