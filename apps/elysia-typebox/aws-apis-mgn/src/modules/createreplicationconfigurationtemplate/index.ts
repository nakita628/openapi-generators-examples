import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  BooleanSchema,
  EC2InstanceTypeSchema,
  PositiveIntegerSchema,
  ReplicationConfigurationDataPlaneRoutingSchema,
  ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ReplicationConfigurationEbsEncryptionSchema,
  ReplicationConfigurationTemplateSchema,
  ReplicationConfigurationTemplateIDSchema,
  ReplicationServersSecurityGroupsIDsSchema,
  SecurityGroupIDSchema,
  SubnetIDSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatereplicationconfigurationtemplateModel } from './model'

export const createreplicationconfigurationtemplate = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    Boolean: BooleanSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    PositiveInteger: PositiveIntegerSchema,
    ReplicationConfigurationDataPlaneRouting: ReplicationConfigurationDataPlaneRoutingSchema,
    ReplicationConfigurationDefaultLargeStagingDiskType:
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
    ReplicationConfigurationEbsEncryption: ReplicationConfigurationEbsEncryptionSchema,
    ReplicationConfigurationTemplate: ReplicationConfigurationTemplateSchema,
    ReplicationConfigurationTemplateID: ReplicationConfigurationTemplateIDSchema,
    ReplicationServersSecurityGroupsIDs: ReplicationServersSecurityGroupsIDsSchema,
    SecurityGroupID: SecurityGroupIDSchema,
    SubnetID: SubnetIDSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/CreateReplicationConfigurationTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      CreatereplicationconfigurationtemplateModel.CreateReplicationConfigurationTemplateHeaders,
    body: CreatereplicationconfigurationtemplateModel.CreateReplicationConfigurationTemplateBody,
    response: {
      201: 'ReplicationConfigurationTemplate',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates a new ReplicationConfigurationTemplate.',
      operationId: 'CreateReplicationConfigurationTemplate',
    },
  })
