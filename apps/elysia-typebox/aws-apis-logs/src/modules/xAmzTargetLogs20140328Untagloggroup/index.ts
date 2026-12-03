import { Elysia, t } from 'elysia'
import {
  LogGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagListSchema,
  UntagLogGroupRequestSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328UntagloggroupModel } from './model'

export const xAmzTargetLogs20140328Untagloggroup = new Elysia()
  .model({
    LogGroupName: LogGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    UntagLogGroupRequest: UntagLogGroupRequestSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.UntagLogGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328UntagloggroupModel.UntagLogGroupHeaders,
    body: 'UntagLogGroupRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<important> <p>The UntagLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_UntagResource.html">UntagResource</a> instead.</p> </important> <p>Removes the specified tags from the specified log group.</p> <p>To list the tags for a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a>. To add tags, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_TagResource.html">TagResource</a>.</p> <p>CloudWatch Logs doesn’t support IAM policies that prevent users from assigning specified tags to log groups using the <code>aws:Resource/<i>key-name</i> </code> or <code>aws:TagKeys</code> condition keys. </p>',
      operationId: 'UntagLogGroup',
    },
  })
