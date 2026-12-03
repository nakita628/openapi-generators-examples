import { Elysia } from 'elysia'
import {
  ArnListSchema,
  ListTagsForResourceMessageSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ListtagsforresourceModel } from './model'

export const xAmzTargetAmazondmsv20160101Listtagsforresource = new Elysia()
  .model({
    ArnList: ArnListSchema,
    ListTagsForResourceMessage: ListTagsForResourceMessageSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceMessage',
    response: { 200: 'ListTagsForResourceResponse', 480: 'ResourceNotFoundFault' },
    detail: {
      tags: [],
      description:
        'Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      operationId: 'ListTagsForResource',
    },
  })
