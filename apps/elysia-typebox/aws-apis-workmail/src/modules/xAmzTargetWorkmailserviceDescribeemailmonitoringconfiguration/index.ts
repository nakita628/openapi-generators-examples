import { Elysia } from 'elysia'
import {
  DescribeEmailMonitoringConfigurationRequestSchema,
  DescribeEmailMonitoringConfigurationResponseSchema,
  InvalidParameterExceptionSchema,
  LogGroupArnSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribeemailmonitoringconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceDescribeemailmonitoringconfiguration = new Elysia()
  .model({
    DescribeEmailMonitoringConfigurationRequest: DescribeEmailMonitoringConfigurationRequestSchema,
    DescribeEmailMonitoringConfigurationResponse:
      DescribeEmailMonitoringConfigurationResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupArn: LogGroupArnSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceDescribeemailmonitoringconfigurationModel.DescribeEmailMonitoringConfigurationHeaders,
      body: 'DescribeEmailMonitoringConfigurationRequest',
      response: {
        200: 'DescribeEmailMonitoringConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'OrganizationNotFoundException',
        483: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description:
          'Describes the current email monitoring configuration for a specified organization.',
        operationId: 'DescribeEmailMonitoringConfiguration',
      },
    },
  )
