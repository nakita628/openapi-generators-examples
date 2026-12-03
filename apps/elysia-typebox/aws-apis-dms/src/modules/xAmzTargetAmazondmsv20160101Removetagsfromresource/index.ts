import { Elysia } from 'elysia'
import {
  KeyListSchema,
  RemoveTagsFromResourceMessageSchema,
  RemoveTagsFromResourceResponseSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101RemovetagsfromresourceModel } from './model'

export const xAmzTargetAmazondmsv20160101Removetagsfromresource = new Elysia()
  .model({
    KeyList: KeyListSchema,
    RemoveTagsFromResourceMessage: RemoveTagsFromResourceMessageSchema,
    RemoveTagsFromResourceResponse: RemoveTagsFromResourceResponseSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101RemovetagsfromresourceModel.RemoveTagsFromResourceHeaders,
    body: 'RemoveTagsFromResourceMessage',
    response: { 200: 'RemoveTagsFromResourceResponse', 480: 'ResourceNotFoundFault' },
    detail: {
      tags: [],
      description:
        'Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      operationId: 'RemoveTagsFromResource',
    },
  })
