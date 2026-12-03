import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  ResourceArnNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagLimitExceededExceptionSchema,
  TagPolicyViolationExceptionSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { TagresourceModel } from './model'

export const tagresource = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    ResourceArnNotFoundException: ResourceArnNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagLimitExceededException: TagLimitExceededExceptionSchema,
    TagPolicyViolationException: TagPolicyViolationExceptionSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/tagresource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TagresourceModel.TagResourceHeaders,
    body: TagresourceModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidParameterException',
      481: 'MalformedArnException',
      482: 'UnknownResourceException',
      483: 'TagLimitExceededException',
      484: 'ResourceArnNotFoundException',
      485: 'TagPolicyViolationException',
      486: 'ServerInternalException',
      487: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share.</p> <p>The tags on a managed permission are the same for all versions of the managed permission.</p>',
      operationId: 'TagResource',
    },
  })
