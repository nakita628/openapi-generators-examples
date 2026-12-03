import { Elysia } from 'elysia'
import {
  DescribeTagsRequestSchema,
  DescribeTagsResultSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribetagsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribetags = new Elysia()
  .model({
    DescribeTagsRequest: DescribeTagsRequestSchema,
    DescribeTagsResult: DescribeTagsResultSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDescribetagsModel.DescribeTagsHeaders,
    body: 'DescribeTagsRequest',
    response: { 200: 'DescribeTagsResult', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Describes the specified tags for the specified WorkSpaces resource.',
      operationId: 'DescribeTags',
    },
  })
