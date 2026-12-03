import { Elysia } from 'elysia'
import {
  ListTagsInputSchema,
  ListTagsMaxResultsSchema,
  ListTagsOutputSchema,
  NextTokenSchema,
  ResourceArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtagsModel } from './model'

export const xAmzTargetSagemakerListtags = new Elysia()
  .model({
    ListTagsInput: ListTagsInputSchema,
    ListTagsMaxResults: ListTagsMaxResultsSchema,
    ListTagsOutput: ListTagsOutputSchema,
    NextToken: NextTokenSchema,
    ResourceArn: ResourceArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListtagsModel.ListTagsQuery,
    headers: XAmzTargetSagemakerListtagsModel.ListTagsHeaders,
    body: 'ListTagsInput',
    response: { 200: 'ListTagsOutput' },
    detail: {
      tags: [],
      description: 'Returns the tags for the specified SageMaker resource.',
      operationId: 'ListTags',
    },
  })
