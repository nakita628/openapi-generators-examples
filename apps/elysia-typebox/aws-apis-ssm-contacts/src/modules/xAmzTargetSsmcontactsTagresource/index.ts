import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagResourceResultSchema,
  TagValueSchema,
  TagsListSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsTagresourceModel } from './model'

export const xAmzTargetSsmcontactsTagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResult: TagResourceResultSchema,
    TagValue: TagValueSchema,
    TagsList: TagsListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ServiceQuotaExceededException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Tags a contact or escalation plan. You can tag only contacts and escalation plans in the first region of your replication set.',
      operationId: 'TagResource',
    },
  })
