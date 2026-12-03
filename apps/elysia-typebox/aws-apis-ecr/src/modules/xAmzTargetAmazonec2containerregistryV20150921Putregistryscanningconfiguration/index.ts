import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  PutRegistryScanningConfigurationRequestSchema,
  PutRegistryScanningConfigurationResponseSchema,
  RegistryScanningConfigurationSchema,
  RegistryScanningRuleSchema,
  RegistryScanningRuleListSchema,
  ScanFrequencySchema,
  ScanTypeSchema,
  ScanningRepositoryFilterSchema,
  ScanningRepositoryFilterListSchema,
  ScanningRepositoryFilterTypeSchema,
  ScanningRepositoryFilterValueSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutregistryscanningconfigurationModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putregistryscanningconfiguration =
  new Elysia()
    .model({
      InvalidParameterException: InvalidParameterExceptionSchema,
      PutRegistryScanningConfigurationRequest: PutRegistryScanningConfigurationRequestSchema,
      PutRegistryScanningConfigurationResponse: PutRegistryScanningConfigurationResponseSchema,
      RegistryScanningConfiguration: RegistryScanningConfigurationSchema,
      RegistryScanningRule: RegistryScanningRuleSchema,
      RegistryScanningRuleList: RegistryScanningRuleListSchema,
      ScanFrequency: ScanFrequencySchema,
      ScanType: ScanTypeSchema,
      ScanningRepositoryFilter: ScanningRepositoryFilterSchema,
      ScanningRepositoryFilterList: ScanningRepositoryFilterListSchema,
      ScanningRepositoryFilterType: ScanningRepositoryFilterTypeSchema,
      ScanningRepositoryFilterValue: ScanningRepositoryFilterValueSchema,
      ServerException: ServerExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAmazonec2containerregistryV20150921PutregistryscanningconfigurationModel.PutRegistryScanningConfigurationHeaders,
        body: 'PutRegistryScanningConfigurationRequest',
        response: {
          200: 'PutRegistryScanningConfigurationResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'ValidationException',
        },
        detail: {
          tags: [],
          description: 'Creates or updates the scanning configuration for your private registry.',
          operationId: 'PutRegistryScanningConfiguration',
        },
      },
    )
