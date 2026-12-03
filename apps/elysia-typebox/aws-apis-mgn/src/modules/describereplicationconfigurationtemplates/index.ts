import { Elysia } from 'elysia'
import {
  ARNSchema,
  BooleanSchema,
  DescribeReplicationConfigurationTemplatesResponseSchema,
  EC2InstanceTypeSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  ReplicationConfigurationDataPlaneRoutingSchema,
  ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ReplicationConfigurationEbsEncryptionSchema,
  ReplicationConfigurationTemplateSchema,
  ReplicationConfigurationTemplateIDSchema,
  ReplicationConfigurationTemplatesSchema,
  ReplicationServersSecurityGroupsIDsSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIDSchema,
  SubnetIDSchema,
  TagValueSchema,
  TagsMapSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribereplicationconfigurationtemplatesModel } from './model'

export const describereplicationconfigurationtemplates = new Elysia()
  .model({
    ARN: ARNSchema,
    Boolean: BooleanSchema,
    DescribeReplicationConfigurationTemplatesResponse:
      DescribeReplicationConfigurationTemplatesResponseSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    ReplicationConfigurationDataPlaneRouting: ReplicationConfigurationDataPlaneRoutingSchema,
    ReplicationConfigurationDefaultLargeStagingDiskType:
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
    ReplicationConfigurationEbsEncryption: ReplicationConfigurationEbsEncryptionSchema,
    ReplicationConfigurationTemplate: ReplicationConfigurationTemplateSchema,
    ReplicationConfigurationTemplateID: ReplicationConfigurationTemplateIDSchema,
    ReplicationConfigurationTemplates: ReplicationConfigurationTemplatesSchema,
    ReplicationServersSecurityGroupsIDs: ReplicationServersSecurityGroupsIDsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupID: SecurityGroupIDSchema,
    SubnetID: SubnetIDSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeReplicationConfigurationTemplates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query:
      DescribereplicationconfigurationtemplatesModel.DescribeReplicationConfigurationTemplatesQuery,
    headers:
      DescribereplicationconfigurationtemplatesModel.DescribeReplicationConfigurationTemplatesHeaders,
    body: DescribereplicationconfigurationtemplatesModel.DescribeReplicationConfigurationTemplatesBody,
    response: {
      200: 'DescribeReplicationConfigurationTemplatesResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs.',
      operationId: 'DescribeReplicationConfigurationTemplates',
    },
  })
