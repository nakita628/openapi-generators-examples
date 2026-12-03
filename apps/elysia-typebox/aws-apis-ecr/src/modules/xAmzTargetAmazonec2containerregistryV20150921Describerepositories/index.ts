import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreationTimestampSchema,
  DescribeRepositoriesRequestSchema,
  DescribeRepositoriesResponseSchema,
  EncryptionConfigurationSchema,
  EncryptionTypeSchema,
  ImageScanningConfigurationSchema,
  ImageTagMutabilitySchema,
  InvalidParameterExceptionSchema,
  KmsKeySchema,
  MaxResultsSchema,
  NextTokenSchema,
  RegistryIdSchema,
  RepositorySchema,
  RepositoryListSchema,
  RepositoryNameSchema,
  RepositoryNameListSchema,
  RepositoryNotFoundExceptionSchema,
  ScanOnPushFlagSchema,
  ServerExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DescriberepositoriesModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Describerepositories = new Elysia()
  .model({
    Arn: ArnSchema,
    CreationTimestamp: CreationTimestampSchema,
    DescribeRepositoriesRequest: DescribeRepositoriesRequestSchema,
    DescribeRepositoriesResponse: DescribeRepositoriesResponseSchema,
    EncryptionConfiguration: EncryptionConfigurationSchema,
    EncryptionType: EncryptionTypeSchema,
    ImageScanningConfiguration: ImageScanningConfigurationSchema,
    ImageTagMutability: ImageTagMutabilitySchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKey: KmsKeySchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    RegistryId: RegistryIdSchema,
    Repository: RepositorySchema,
    RepositoryList: RepositoryListSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameList: RepositoryNameListSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ScanOnPushFlag: ScanOnPushFlagSchema,
    ServerException: ServerExceptionSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerregistryV20150921DescriberepositoriesModel.DescribeRepositoriesQuery,
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DescriberepositoriesModel.DescribeRepositoriesHeaders,
      body: 'DescribeRepositoriesRequest',
      response: {
        200: 'DescribeRepositoriesResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Describes image repositories in a registry.',
        operationId: 'DescribeRepositories',
      },
    },
  )
