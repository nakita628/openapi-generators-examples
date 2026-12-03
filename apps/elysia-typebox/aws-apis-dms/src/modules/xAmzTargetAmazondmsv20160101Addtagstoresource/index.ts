import { Elysia } from 'elysia'
import {
  AddTagsToResourceMessageSchema,
  AddTagsToResourceResponseSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101AddtagstoresourceModel } from './model'

export const xAmzTargetAmazondmsv20160101Addtagstoresource = new Elysia()
  .model({
    AddTagsToResourceMessage: AddTagsToResourceMessageSchema,
    AddTagsToResourceResponse: AddTagsToResourceResponseSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101AddtagstoresourceModel.AddTagsToResourceHeaders,
    body: 'AddTagsToResourceMessage',
    response: { 200: 'AddTagsToResourceResponse', 480: 'ResourceNotFoundFault' },
    detail: {
      tags: [],
      description:
        'Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      operationId: 'AddTagsToResource',
    },
  })
