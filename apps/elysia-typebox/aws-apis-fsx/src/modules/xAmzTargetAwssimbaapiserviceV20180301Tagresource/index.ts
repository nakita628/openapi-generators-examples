import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  NotServiceResourceErrorSchema,
  ResourceARNSchema,
  ResourceDoesNotSupportTaggingSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301TagresourceModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Tagresource = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    InternalServerError: InternalServerErrorSchema,
    NotServiceResourceError: NotServiceResourceErrorSchema,
    ResourceARN: ResourceARNSchema,
    ResourceDoesNotSupportTagging: ResourceDoesNotSupportTaggingSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301TagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'BadRequest',
      481: 'InternalServerError',
      482: 'ResourceNotFound',
      483: 'NotServiceResourceError',
      484: 'ResourceDoesNotSupportTagging',
    },
    detail: { tags: [], description: 'Tags an Amazon FSx resource.', operationId: 'TagResource' },
  })
