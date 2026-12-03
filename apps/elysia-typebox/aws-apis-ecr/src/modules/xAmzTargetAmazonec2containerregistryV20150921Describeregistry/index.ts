import { Elysia } from 'elysia'
import {
  DescribeRegistryRequestSchema,
  DescribeRegistryResponseSchema,
  InvalidParameterExceptionSchema,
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
import { XAmzTargetAmazonec2containerregistryV20150921DescriberegistryModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Describeregistry = new Elysia()
  .model({
    DescribeRegistryRequest: DescribeRegistryRequestSchema,
    DescribeRegistryResponse: DescribeRegistryResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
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
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRegistry',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DescriberegistryModel.DescribeRegistryHeaders,
      body: 'DescribeRegistryRequest',
      response: {
        200: 'DescribeRegistryResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'ValidationException',
      },
      detail: {
        tags: [],
        description:
          'Describes the settings for a registry. The replication configuration for a repository can be created or updated with the <a>PutReplicationConfiguration</a> API action.',
        operationId: 'DescribeRegistry',
      },
    },
  )
