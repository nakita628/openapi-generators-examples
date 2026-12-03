import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetImagePolicyResponseSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyDocumentSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { GetimagepolicyImagearnModel } from './model'

export const getimagepolicyImagearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetImagePolicyResponse: GetImagePolicyResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicyDocument: ResourcePolicyDocumentSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/GetImagePolicy#imageArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetimagepolicyImagearnModel.GetImagePolicyQuery,
    headers: GetimagepolicyImagearnModel.GetImagePolicyHeaders,
    response: {
      200: 'GetImagePolicyResponse',
      480: 'ServiceException',
      481: 'ServiceUnavailableException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
    },
    detail: { tags: [], description: 'Gets an image policy.', operationId: 'GetImagePolicy' },
  })
