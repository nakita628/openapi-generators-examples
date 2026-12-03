import { Elysia } from 'elysia'
import {
  AvailabilityZoneSchema,
  BooleanSchema,
  BooleanOptionalSchema,
  DeleteReplicationInstanceMessageSchema,
  DeleteReplicationInstanceResponseSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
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
import { XAmzTargetAmazondmsv20160101DeletereplicationinstanceModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletereplicationinstance = new Elysia()
  .model({
    AvailabilityZone: AvailabilityZoneSchema,
    Boolean: BooleanSchema,
    BooleanOptional: BooleanOptionalSchema,
    DeleteReplicationInstanceMessage: DeleteReplicationInstanceMessageSchema,
    DeleteReplicationInstanceResponse: DeleteReplicationInstanceResponseSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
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
  .post('/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101DeletereplicationinstanceModel.DeleteReplicationInstanceHeaders,
    body: 'DeleteReplicationInstanceMessage',
    response: {
      200: 'DeleteReplicationInstanceResponse',
      480: 'InvalidResourceStateFault',
      481: 'ResourceNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified replication instance.</p> <note> <p>You must delete any migration tasks that are associated with the replication instance before you can delete it.</p> </note> <p/>',
      operationId: 'DeleteReplicationInstance',
    },
  })
