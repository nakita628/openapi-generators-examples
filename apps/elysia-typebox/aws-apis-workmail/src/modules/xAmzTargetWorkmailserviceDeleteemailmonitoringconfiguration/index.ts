import { Elysia } from 'elysia'
import {
  DeleteEmailMonitoringConfigurationRequestSchema,
  DeleteEmailMonitoringConfigurationResponseSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteemailmonitoringconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceDeleteemailmonitoringconfiguration = new Elysia()
  .model({
    DeleteEmailMonitoringConfigurationRequest: DeleteEmailMonitoringConfigurationRequestSchema,
    DeleteEmailMonitoringConfigurationResponse: DeleteEmailMonitoringConfigurationResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceDeleteemailmonitoringconfigurationModel.DeleteEmailMonitoringConfigurationHeaders,
      body: 'DeleteEmailMonitoringConfigurationRequest',
      response: {
        200: 'DeleteEmailMonitoringConfigurationResponse',
        480: 'InvalidParameterException',
        481: 'OrganizationNotFoundException',
        482: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description: 'Deletes the email monitoring configuration for a specified organization.',
        operationId: 'DeleteEmailMonitoringConfiguration',
      },
    },
  )
