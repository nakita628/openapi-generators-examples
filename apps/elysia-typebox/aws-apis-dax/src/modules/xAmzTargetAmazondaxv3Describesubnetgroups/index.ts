import { Elysia } from 'elysia'
import {
  DescribeSubnetGroupsRequestSchema,
  DescribeSubnetGroupsResponseSchema,
  IntegerOptionalSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  StringSchema,
  SubnetSchema,
  SubnetGroupSchema,
  SubnetGroupListSchema,
  SubnetGroupNameListSchema,
  SubnetGroupNotFoundFaultSchema,
  SubnetListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondaxv3DescribesubnetgroupsModel } from './model'

export const xAmzTargetAmazondaxv3Describesubnetgroups = new Elysia()
  .model({
    DescribeSubnetGroupsRequest: DescribeSubnetGroupsRequestSchema,
    DescribeSubnetGroupsResponse: DescribeSubnetGroupsResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    ServiceLinkedRoleNotFoundFault: ServiceLinkedRoleNotFoundFaultSchema,
    String: StringSchema,
    Subnet: SubnetSchema,
    SubnetGroup: SubnetGroupSchema,
    SubnetGroupList: SubnetGroupListSchema,
    SubnetGroupNameList: SubnetGroupNameListSchema,
    SubnetGroupNotFoundFault: SubnetGroupNotFoundFaultSchema,
    SubnetList: SubnetListSchema,
  })
  .post('/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondaxv3DescribesubnetgroupsModel.DescribeSubnetGroupsHeaders,
    body: 'DescribeSubnetGroupsRequest',
    response: {
      200: 'DescribeSubnetGroupsResponse',
      480: 'SubnetGroupNotFoundFault',
      481: 'ServiceLinkedRoleNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.',
      operationId: 'DescribeSubnetGroups',
    },
  })
