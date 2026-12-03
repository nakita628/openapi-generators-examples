import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  AvailabilityZoneSchema,
  InvalidSubnetSchema,
  ModifyReplicationSubnetGroupMessageSchema,
  ModifyReplicationSubnetGroupResponseSchema,
  ReplicationSubnetGroupSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  StringListSchema,
  SubnetSchema,
  SubnetAlreadyInUseSchema,
  SubnetIdentifierListSchema,
  SubnetListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ModifyreplicationsubnetgroupModel } from './model'

export const xAmzTargetAmazondmsv20160101Modifyreplicationsubnetgroup = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    InvalidSubnet: InvalidSubnetSchema,
    ModifyReplicationSubnetGroupMessage: ModifyReplicationSubnetGroupMessageSchema,
    ModifyReplicationSubnetGroupResponse: ModifyReplicationSubnetGroupResponseSchema,
    ReplicationSubnetGroup: ReplicationSubnetGroupSchema,
    ReplicationSubnetGroupDoesNotCoverEnoughAZs: ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Subnet: SubnetSchema,
    SubnetAlreadyInUse: SubnetAlreadyInUseSchema,
    SubnetIdentifierList: SubnetIdentifierListSchema,
    SubnetList: SubnetListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101ModifyreplicationsubnetgroupModel.ModifyReplicationSubnetGroupHeaders,
      body: 'ModifyReplicationSubnetGroupMessage',
      response: {
        200: 'ModifyReplicationSubnetGroupResponse',
        480: 'AccessDeniedFault',
        481: 'ResourceNotFoundFault',
        482: 'ResourceQuotaExceededFault',
        483: 'SubnetAlreadyInUse',
        484: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        485: 'InvalidSubnet',
      },
      detail: {
        tags: [],
        description: 'Modifies the settings for the specified replication subnet group.',
        operationId: 'ModifyReplicationSubnetGroup',
      },
    },
  )
