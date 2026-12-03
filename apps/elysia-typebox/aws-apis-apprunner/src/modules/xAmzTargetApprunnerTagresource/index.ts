import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerTagresourceModel } from './model'

export const xAmzTargetApprunnerTagresource = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AppRunner.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServiceErrorException',
      482: 'InvalidRequestException',
      483: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        'Add tags to, or update the tag values of, an App Runner resource. A tag is a key-value pair.',
      operationId: 'TagResource',
    },
  })
