import { Elysia } from 'elysia'
import {
  AvailabilityZoneSchema,
  DescribeReplicationSubnetGroupsMessageSchema,
  DescribeReplicationSubnetGroupsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ReplicationSubnetGroupSchema,
  ReplicationSubnetGroupsSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  StringListSchema,
  SubnetSchema,
  SubnetListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationsubnetgroupsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationsubnetgroups = new Elysia()
  .model({
    AvailabilityZone: AvailabilityZoneSchema,
    DescribeReplicationSubnetGroupsMessage: DescribeReplicationSubnetGroupsMessageSchema,
    DescribeReplicationSubnetGroupsResponse: DescribeReplicationSubnetGroupsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationSubnetGroup: ReplicationSubnetGroupSchema,
    ReplicationSubnetGroups: ReplicationSubnetGroupsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Subnet: SubnetSchema,
    SubnetList: SubnetListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationsubnetgroupsModel.DescribeReplicationSubnetGroupsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationsubnetgroupsModel.DescribeReplicationSubnetGroupsHeaders,
      body: 'DescribeReplicationSubnetGroupsMessage',
      response: { 200: 'DescribeReplicationSubnetGroupsResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description: 'Returns information about the replication subnet groups.',
        operationId: 'DescribeReplicationSubnetGroups',
      },
    },
  )
