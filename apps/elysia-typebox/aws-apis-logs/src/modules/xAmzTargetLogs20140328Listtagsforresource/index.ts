import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328ListtagsforresourceModel } from './model'

export const xAmzTargetLogs20140328Listtagsforresource = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Displays the tags associated with a CloudWatch Logs resource. Currently, log groups and destinations support tagging.',
      operationId: 'ListTagsForResource',
    },
  })
