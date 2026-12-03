import { Elysia } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OutputTagListSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
  TaggableResourceArnSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceListtagsforresourceModel } from './model'

export const xAmzTargetFmrsserviceListtagsforresource = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OutputTagList: OutputTagListSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
    TaggableResourceArn: TaggableResourceArnSchema,
  })
  .post('/#X-Amz-Target=FmrsService.ListTagsForResource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetFmrsserviceListtagsforresourceModel.ListTagsForResourceQuery,
    headers: XAmzTargetFmrsserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns all the tags associated with an Amazon Web Services resource.',
      operationId: 'ListTagsForResource',
    },
  })
