import { Elysia } from 'elysia'
import {
  ListTagsLogGroupRequestSchema,
  ListTagsLogGroupResponseSchema,
  LogGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328ListtagsloggroupModel } from './model'

export const xAmzTargetLogs20140328Listtagsloggroup = new Elysia()
  .model({
    ListTagsLogGroupRequest: ListTagsLogGroupRequestSchema,
    ListTagsLogGroupResponse: ListTagsLogGroupResponseSchema,
    LogGroupName: LogGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.ListTagsLogGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328ListtagsloggroupModel.ListTagsLogGroupHeaders,
    body: 'ListTagsLogGroupRequest',
    response: {
      200: 'ListTagsLogGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<important> <p>The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a> instead.</p> </important> <p>Lists the tags for the specified log group.</p>',
      operationId: 'ListTagsLogGroup',
    },
  })
