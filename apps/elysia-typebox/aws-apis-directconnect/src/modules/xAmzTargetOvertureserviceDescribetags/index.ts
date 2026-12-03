import { Elysia } from 'elysia'
import {
  DescribeTagsRequestSchema,
  DescribeTagsResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  ResourceArnSchema,
  ResourceArnListSchema,
  ResourceTagSchema,
  ResourceTagListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribetagsModel } from './model'

export const xAmzTargetOvertureserviceDescribetags = new Elysia()
  .model({
    DescribeTagsRequest: DescribeTagsRequestSchema,
    DescribeTagsResponse: DescribeTagsResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnList: ResourceArnListSchema,
    ResourceTag: ResourceTagSchema,
    ResourceTagList: ResourceTagListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribetagsModel.DescribeTagsHeaders,
    body: 'DescribeTagsRequest',
    response: {
      200: 'DescribeTagsResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: 'Describes the tags associated with the specified Direct Connect resources.',
      operationId: 'DescribeTags',
    },
  })
