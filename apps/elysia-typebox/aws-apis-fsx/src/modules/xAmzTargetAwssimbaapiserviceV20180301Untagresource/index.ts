import { Elysia } from 'elysia'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  NotServiceResourceErrorSchema,
  ResourceARNSchema,
  ResourceDoesNotSupportTaggingSchema,
  ResourceNotFoundSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301UntagresourceModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Untagresource = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    InternalServerError: InternalServerErrorSchema,
    NotServiceResourceError: NotServiceResourceErrorSchema,
    ResourceARN: ResourceARNSchema,
    ResourceDoesNotSupportTagging: ResourceDoesNotSupportTaggingSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: {
      200: 'UntagResourceResponse',
      480: 'BadRequest',
      481: 'InternalServerError',
      482: 'ResourceNotFound',
      483: 'NotServiceResourceError',
      484: 'ResourceDoesNotSupportTagging',
    },
    detail: {
      tags: [],
      description: 'This action removes a tag from an Amazon FSx resource.',
      operationId: 'UntagResource',
    },
  })
