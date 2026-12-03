import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchDescribeArnListSchema,
  BoolSchema,
  DescribeResourceGroupsRequestSchema,
  DescribeResourceGroupsResponseSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceGroupSchema,
  ResourceGroupListSchema,
  ResourceGroupTagSchema,
  ResourceGroupTagsSchema,
  TagKeySchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDescriberesourcegroupsModel } from './model'

export const xAmzTargetInspectorserviceDescriberesourcegroups = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchDescribeArnList: BatchDescribeArnListSchema,
    Bool: BoolSchema,
    DescribeResourceGroupsRequest: DescribeResourceGroupsRequestSchema,
    DescribeResourceGroupsResponse: DescribeResourceGroupsResponseSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceGroup: ResourceGroupSchema,
    ResourceGroupList: ResourceGroupListSchema,
    ResourceGroupTag: ResourceGroupTagSchema,
    ResourceGroupTags: ResourceGroupTagsSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DescribeResourceGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceDescriberesourcegroupsModel.DescribeResourceGroupsHeaders,
    body: 'DescribeResourceGroupsRequest',
    response: {
      200: 'DescribeResourceGroupsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Describes the resource groups that are specified by the ARNs of the resource groups.',
      operationId: 'DescribeResourceGroups',
    },
  })
