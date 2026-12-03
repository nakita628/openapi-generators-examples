import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  AvailabilityZoneSchema,
  CreateReplicationSubnetGroupMessageSchema,
  CreateReplicationSubnetGroupResponseSchema,
  InvalidSubnetSchema,
  ReplicationSubnetGroupSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  StringListSchema,
  SubnetSchema,
  SubnetIdentifierListSchema,
  SubnetListSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101CreatereplicationsubnetgroupModel } from './model'

export const xAmzTargetAmazondmsv20160101Createreplicationsubnetgroup = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    CreateReplicationSubnetGroupMessage: CreateReplicationSubnetGroupMessageSchema,
    CreateReplicationSubnetGroupResponse: CreateReplicationSubnetGroupResponseSchema,
    InvalidSubnet: InvalidSubnetSchema,
    ReplicationSubnetGroup: ReplicationSubnetGroupSchema,
    ReplicationSubnetGroupDoesNotCoverEnoughAZs: ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
    ResourceAlreadyExistsFault: ResourceAlreadyExistsFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Subnet: SubnetSchema,
    SubnetIdentifierList: SubnetIdentifierListSchema,
    SubnetList: SubnetListSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101CreatereplicationsubnetgroupModel.CreateReplicationSubnetGroupHeaders,
      body: 'CreateReplicationSubnetGroupMessage',
      response: {
        200: 'CreateReplicationSubnetGroupResponse',
        480: 'AccessDeniedFault',
        481: 'ResourceAlreadyExistsFault',
        482: 'ResourceNotFoundFault',
        483: 'ResourceQuotaExceededFault',
        484: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        485: 'InvalidSubnet',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>',
        operationId: 'CreateReplicationSubnetGroup',
      },
    },
  )
