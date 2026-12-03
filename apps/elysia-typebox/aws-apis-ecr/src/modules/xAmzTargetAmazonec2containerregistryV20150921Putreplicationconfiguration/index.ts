import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  PutReplicationConfigurationRequestSchema,
  PutReplicationConfigurationResponseSchema,
  RegionSchema,
  RegistryIdSchema,
  ReplicationConfigurationSchema,
  ReplicationDestinationSchema,
  ReplicationDestinationListSchema,
  ReplicationRuleSchema,
  ReplicationRuleListSchema,
  RepositoryFilterSchema,
  RepositoryFilterListSchema,
  RepositoryFilterTypeSchema,
  RepositoryFilterValueSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutreplicationconfigurationModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putreplicationconfiguration = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutReplicationConfigurationRequest: PutReplicationConfigurationRequestSchema,
    PutReplicationConfigurationResponse: PutReplicationConfigurationResponseSchema,
    Region: RegionSchema,
    RegistryId: RegistryIdSchema,
    ReplicationConfiguration: ReplicationConfigurationSchema,
    ReplicationDestination: ReplicationDestinationSchema,
    ReplicationDestinationList: ReplicationDestinationListSchema,
    ReplicationRule: ReplicationRuleSchema,
    ReplicationRuleList: ReplicationRuleListSchema,
    RepositoryFilter: RepositoryFilterSchema,
    RepositoryFilterList: RepositoryFilterListSchema,
    RepositoryFilterType: RepositoryFilterTypeSchema,
    RepositoryFilterValue: RepositoryFilterValueSchema,
    ServerException: ServerExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921PutreplicationconfigurationModel.PutReplicationConfigurationHeaders,
      body: 'PutReplicationConfigurationRequest',
      response: {
        200: 'PutReplicationConfigurationResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the <a>DescribeRegistry</a> API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECR</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p> <note> <p>When configuring cross-account replication, the destination account must grant the source account permission to replicate. This permission is controlled using a registry permissions policy. For more information, see <a>PutRegistryPolicy</a>.</p> </note>',
        operationId: 'PutReplicationConfiguration',
      },
    },
  )
