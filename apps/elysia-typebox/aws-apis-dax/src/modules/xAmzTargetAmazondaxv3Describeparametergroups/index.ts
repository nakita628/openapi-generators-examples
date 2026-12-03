import { Elysia } from 'elysia'
import {
  DescribeParameterGroupsRequestSchema,
  DescribeParameterGroupsResponseSchema,
  IntegerOptionalSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ParameterGroupSchema,
  ParameterGroupListSchema,
  ParameterGroupNameListSchema,
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DescribeparametergroupsModel } from './model'

export const xAmzTargetAmazondaxv3Describeparametergroups = new Elysia()
  .model({
    DescribeParameterGroupsRequest: DescribeParameterGroupsRequestSchema,
    DescribeParameterGroupsResponse: DescribeParameterGroupsResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ParameterGroup: ParameterGroupSchema,
    ParameterGroupList: ParameterGroupListSchema,
    ParameterGroupNameList: ParameterGroupNameListSchema,
    ParameterGroupNotFoundFault: ParameterGroupNotFoundFaultSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DescribeparametergroupsModel.DescribeParameterGroupsHeaders,
    body: 'DescribeParameterGroupsRequest',
    response: {
      200: 'DescribeParameterGroupsResponse',
      480: 'ParameterGroupNotFoundFault',
      481: 'ServiceLinkedRoleNotFoundFault',
      482: 'InvalidParameterValueException',
      483: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group.',
      operationId: 'DescribeParameterGroups',
    },
  })
