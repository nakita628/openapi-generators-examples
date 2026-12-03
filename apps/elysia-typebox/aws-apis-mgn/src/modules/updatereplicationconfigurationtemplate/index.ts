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
  ResourceNotFoundExceptionSchema,
  SecurityGroupIDSchema,
  SubnetIDSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatereplicationconfigurationtemplateModel } from './model'

export const updatereplicationconfigurationtemplate = new Elysia()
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
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupID: SecurityGroupIDSchema,
    SubnetID: SubnetIDSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UpdateReplicationConfigurationTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      UpdatereplicationconfigurationtemplateModel.UpdateReplicationConfigurationTemplateHeaders,
    body: UpdatereplicationconfigurationtemplateModel.UpdateReplicationConfigurationTemplateBody,
    response: {
      200: 'ReplicationConfigurationTemplate',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Updates multiple ReplicationConfigurationTemplates by ID.',
      operationId: 'UpdateReplicationConfigurationTemplate',
    },
  })
