import { Elysia } from 'elysia'
import {
  AvailabilityZoneSchema,
  BooleanSchema,
  BooleanOptionalSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  RebootReplicationInstanceMessageSchema,
  RebootReplicationInstanceResponseSchema,
  ReplicationInstanceSchema,
  ReplicationInstanceIpv6AddressListSchema,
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
import { XAmzTargetAmazondmsv20160101RebootreplicationinstanceModel } from './model'

export const xAmzTargetAmazondmsv20160101Rebootreplicationinstance = new Elysia()
  .model({
    AvailabilityZone: AvailabilityZoneSchema,
    Boolean: BooleanSchema,
    BooleanOptional: BooleanOptionalSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    RebootReplicationInstanceMessage: RebootReplicationInstanceMessageSchema,
    RebootReplicationInstanceResponse: RebootReplicationInstanceResponseSchema,
    ReplicationInstance: ReplicationInstanceSchema,
    ReplicationInstanceIpv6AddressList: ReplicationInstanceIpv6AddressListSchema,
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
  .post('/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101RebootreplicationinstanceModel.RebootReplicationInstanceHeaders,
    body: 'RebootReplicationInstanceMessage',
    response: {
      200: 'RebootReplicationInstanceResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description:
        'Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.',
      operationId: 'RebootReplicationInstance',
    },
  })
