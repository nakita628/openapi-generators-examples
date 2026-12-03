import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  LogGroupArnSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutEmailMonitoringConfigurationRequestSchema,
  PutEmailMonitoringConfigurationResponseSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutemailmonitoringconfigurationModel } from './model'

export const xAmzTargetWorkmailservicePutemailmonitoringconfiguration = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupArn: LogGroupArnSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PutEmailMonitoringConfigurationRequest: PutEmailMonitoringConfigurationRequestSchema,
    PutEmailMonitoringConfigurationResponse: PutEmailMonitoringConfigurationResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailservicePutemailmonitoringconfigurationModel.PutEmailMonitoringConfigurationHeaders,
      body: 'PutEmailMonitoringConfigurationRequest',
      response: {
        200: 'PutEmailMonitoringConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'OrganizationNotFoundException',
        483: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description:
          'Creates or updates the email monitoring configuration for a specified organization.',
        operationId: 'PutEmailMonitoringConfiguration',
      },
    },
  )
