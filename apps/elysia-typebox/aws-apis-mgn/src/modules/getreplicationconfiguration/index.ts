import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  BoundedStringSchema,
  EC2InstanceTypeSchema,
  PositiveIntegerSchema,
  ReplicationConfigurationSchema,
  ReplicationConfigurationDataPlaneRoutingSchema,
  ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ReplicationConfigurationEbsEncryptionSchema,
  ReplicationConfigurationReplicatedDiskSchema,
  ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
  ReplicationConfigurationReplicatedDisksSchema,
  ReplicationServersSecurityGroupsIDsSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIDSchema,
  SmallBoundedStringSchema,
  SourceServerIDSchema,
  SubnetIDSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { GetreplicationconfigurationModel } from './model'

export const getreplicationconfiguration = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    BoundedString: BoundedStringSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    PositiveInteger: PositiveIntegerSchema,
    ReplicationConfiguration: ReplicationConfigurationSchema,
    ReplicationConfigurationDataPlaneRouting: ReplicationConfigurationDataPlaneRoutingSchema,
    ReplicationConfigurationDefaultLargeStagingDiskType:
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
    ReplicationConfigurationEbsEncryption: ReplicationConfigurationEbsEncryptionSchema,
    ReplicationConfigurationReplicatedDisk: ReplicationConfigurationReplicatedDiskSchema,
    ReplicationConfigurationReplicatedDiskStagingDiskType:
      ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
    ReplicationConfigurationReplicatedDisks: ReplicationConfigurationReplicatedDisksSchema,
    ReplicationServersSecurityGroupsIDs: ReplicationServersSecurityGroupsIDsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupID: SecurityGroupIDSchema,
    SmallBoundedString: SmallBoundedStringSchema,
    SourceServerID: SourceServerIDSchema,
    SubnetID: SubnetIDSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/GetReplicationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetreplicationconfigurationModel.GetReplicationConfigurationHeaders,
    body: GetreplicationconfigurationModel.GetReplicationConfigurationBody,
    response: {
      200: 'ReplicationConfiguration',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists all ReplicationConfigurations, filtered by Source Server ID.',
      operationId: 'GetReplicationConfiguration',
    },
  })
