import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetComponentPolicyResponseSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyDocumentSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { GetcomponentpolicyComponentarnModel } from './model'

export const getcomponentpolicyComponentarn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetComponentPolicyResponse: GetComponentPolicyResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicyDocument: ResourcePolicyDocumentSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/GetComponentPolicy#componentArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetcomponentpolicyComponentarnModel.GetComponentPolicyQuery,
    headers: GetcomponentpolicyComponentarnModel.GetComponentPolicyHeaders,
    response: {
      200: 'GetComponentPolicyResponse',
      480: 'ServiceException',
      481: 'ServiceUnavailableException',
      482: 'ResourceNotFoundException',
      483: 'InvalidRequestException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Gets a component policy.',
      operationId: 'GetComponentPolicy',
    },
  })
