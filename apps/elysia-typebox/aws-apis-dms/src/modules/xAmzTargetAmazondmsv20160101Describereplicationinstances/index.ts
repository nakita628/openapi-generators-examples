import { Elysia } from 'elysia'
import {
  AvailabilityZoneSchema,
  BooleanSchema,
  BooleanOptionalSchema,
  DescribeReplicationInstancesMessageSchema,
  DescribeReplicationInstancesResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  ReplicationInstanceSchema,
  ReplicationInstanceIpv6AddressListSchema,
  ReplicationInstanceListSchema,
  ReplicationInstancePrivateIpAddressListSchema,
  ReplicationInstancePublicIpAddressListSchema,
  ReplicationPendingModifiedValuesSchema,
  ReplicationSubnetGroupSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  StringListSchema,
  SubnetSchema,
  SubnetListSchema,
  TStampSchema,
  VpcSecurityGroupMembershipSchema,
  VpcSecurityGroupMembershipListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationinstancesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationinstances = new Elysia()
  .model({
    AvailabilityZone: AvailabilityZoneSchema,
    Boolean: BooleanSchema,
    BooleanOptional: BooleanOptionalSchema,
    DescribeReplicationInstancesMessage: DescribeReplicationInstancesMessageSchema,
    DescribeReplicationInstancesResponse: DescribeReplicationInstancesResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationInstance: ReplicationInstanceSchema,
    ReplicationInstanceIpv6AddressList: ReplicationInstanceIpv6AddressListSchema,
    ReplicationInstanceList: ReplicationInstanceListSchema,
    ReplicationInstancePrivateIpAddressList: ReplicationInstancePrivateIpAddressListSchema,
    ReplicationInstancePublicIpAddressList: ReplicationInstancePublicIpAddressListSchema,
    ReplicationPendingModifiedValues: ReplicationPendingModifiedValuesSchema,
    ReplicationSubnetGroup: ReplicationSubnetGroupSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Subnet: SubnetSchema,
    SubnetList: SubnetListSchema,
    TStamp: TStampSchema,
    VpcSecurityGroupMembership: VpcSecurityGroupMembershipSchema,
    VpcSecurityGroupMembershipList: VpcSecurityGroupMembershipListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationinstancesModel.DescribeReplicationInstancesQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationinstancesModel.DescribeReplicationInstancesHeaders,
      body: 'DescribeReplicationInstancesMessage',
      response: { 200: 'DescribeReplicationInstancesResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description:
          'Returns information about replication instances for your account in the current region.',
        operationId: 'DescribeReplicationInstances',
      },
    },
  )
