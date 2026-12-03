import { Elysia } from 'elysia'
import {
  ListTagsRequestSchema,
  ListTagsResultSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218ListtagsModel } from './model'

export const xAmzTargetOpsworks20130218Listtags = new Elysia()
  .model({
    ListTagsRequest: ListTagsRequestSchema,
    ListTagsResult: ListTagsResultSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.ListTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218ListtagsModel.ListTagsHeaders,
    body: 'ListTagsRequest',
    response: {
      200: 'ListTagsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of tags that are applied to the specified stack or layer.',
      operationId: 'ListTags',
    },
  })
