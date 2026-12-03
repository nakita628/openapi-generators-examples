import { Elysia } from 'elysia'
import {
  GetRegistryScanningConfigurationRequestSchema,
  GetRegistryScanningConfigurationResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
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
import { XAmzTargetAmazonec2containerregistryV20150921GetregistryscanningconfigurationModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getregistryscanningconfiguration =
  new Elysia()
    .model({
      GetRegistryScanningConfigurationRequest: GetRegistryScanningConfigurationRequestSchema,
      GetRegistryScanningConfigurationResponse: GetRegistryScanningConfigurationResponseSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      RegistryId: RegistryIdSchema,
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
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAmazonec2containerregistryV20150921GetregistryscanningconfigurationModel.GetRegistryScanningConfigurationHeaders,
        body: 'GetRegistryScanningConfigurationRequest',
        response: {
          200: 'GetRegistryScanningConfigurationResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'ValidationException',
        },
        detail: {
          tags: [],
          description: 'Retrieves the scanning configuration for a registry.',
          operationId: 'GetRegistryScanningConfiguration',
        },
      },
    )
