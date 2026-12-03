import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UntagresourceModel } from './model'

export const untagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagresourceModel.UntagResourceHeaders,
    body: UntagresourceModel.UntagResourceBody,
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServiceException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Removes a tag or list of tags from a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
      operationId: 'UntagResource',
    },
  })
