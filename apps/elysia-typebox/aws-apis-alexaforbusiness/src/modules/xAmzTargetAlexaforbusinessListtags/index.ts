import { Elysia } from 'elysia'
import {
  ArnSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListtagsModel } from './model'

export const xAmzTargetAlexaforbusinessListtags = new Elysia()
  .model({
    Arn: ArnSchema,
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResponse: ListTagsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ListTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessListtagsModel.ListTagsQuery,
    headers: XAmzTargetAlexaforbusinessListtagsModel.ListTagsHeaders,
    body: 'ListTagsRequest',
    response: { 200: 'ListTagsResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Lists all tags for the specified resource.',
      operationId: 'ListTags',
    },
  })
