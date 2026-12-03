import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchGetRepositoryScanningConfigurationRequestSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
  InvalidParameterExceptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryScanningConfigurationSchema,
  RepositoryScanningConfigurationFailureSchema,
  RepositoryScanningConfigurationFailureListSchema,
  RepositoryScanningConfigurationListSchema,
  ScanFrequencySchema,
  ScanOnPushFlagSchema,
  ScanningConfigurationFailureCodeSchema,
  ScanningConfigurationFailureReasonSchema,
  ScanningConfigurationRepositoryNameListSchema,
  ScanningRepositoryFilterSchema,
  ScanningRepositoryFilterListSchema,
  ScanningRepositoryFilterTypeSchema,
  ScanningRepositoryFilterValueSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921BatchgetrepositoryscanningconfigurationModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Batchgetrepositoryscanningconfiguration =
  new Elysia()
    .model({
      Arn: ArnSchema,
      BatchGetRepositoryScanningConfigurationRequest:
        BatchGetRepositoryScanningConfigurationRequestSchema,
      BatchGetRepositoryScanningConfigurationResponse:
        BatchGetRepositoryScanningConfigurationResponseSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
      RepositoryScanningConfiguration: RepositoryScanningConfigurationSchema,
      RepositoryScanningConfigurationFailure: RepositoryScanningConfigurationFailureSchema,
      RepositoryScanningConfigurationFailureList: RepositoryScanningConfigurationFailureListSchema,
      RepositoryScanningConfigurationList: RepositoryScanningConfigurationListSchema,
      ScanFrequency: ScanFrequencySchema,
      ScanOnPushFlag: ScanOnPushFlagSchema,
      ScanningConfigurationFailureCode: ScanningConfigurationFailureCodeSchema,
      ScanningConfigurationFailureReason: ScanningConfigurationFailureReasonSchema,
      ScanningConfigurationRepositoryNameList: ScanningConfigurationRepositoryNameListSchema,
      ScanningRepositoryFilter: ScanningRepositoryFilterSchema,
      ScanningRepositoryFilterList: ScanningRepositoryFilterListSchema,
      ScanningRepositoryFilterType: ScanningRepositoryFilterTypeSchema,
      ScanningRepositoryFilterValue: ScanningRepositoryFilterValueSchema,
      ServerException: ServerExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAmazonec2containerregistryV20150921BatchgetrepositoryscanningconfigurationModel.BatchGetRepositoryScanningConfigurationHeaders,
        body: 'BatchGetRepositoryScanningConfigurationRequest',
        response: {
          200: 'BatchGetRepositoryScanningConfigurationResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'RepositoryNotFoundException',
          483: 'ValidationException',
        },
        detail: {
          tags: [],
          description: 'Gets the scanning configuration for one or more repositories.',
          operationId: 'BatchGetRepositoryScanningConfiguration',
        },
      },
    )
