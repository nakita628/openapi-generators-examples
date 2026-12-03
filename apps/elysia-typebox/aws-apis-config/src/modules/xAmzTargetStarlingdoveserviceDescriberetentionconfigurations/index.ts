import { Elysia } from 'elysia'
import {
  DescribeRetentionConfigurationsRequestSchema,
  DescribeRetentionConfigurationsResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NextTokenSchema,
  NoSuchRetentionConfigurationExceptionSchema,
  RetentionConfigurationSchema,
  RetentionConfigurationListSchema,
  RetentionConfigurationNameSchema,
  RetentionConfigurationNameListSchema,
  RetentionPeriodInDaysSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescriberetentionconfigurations = new Elysia()
  .model({
    DescribeRetentionConfigurationsRequest: DescribeRetentionConfigurationsRequestSchema,
    DescribeRetentionConfigurationsResponse: DescribeRetentionConfigurationsResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NextToken: NextTokenSchema,
    NoSuchRetentionConfigurationException: NoSuchRetentionConfigurationExceptionSchema,
    RetentionConfiguration: RetentionConfigurationSchema,
    RetentionConfigurationList: RetentionConfigurationListSchema,
    RetentionConfigurationName: RetentionConfigurationNameSchema,
    RetentionConfigurationNameList: RetentionConfigurationNameListSchema,
    RetentionPeriodInDays: RetentionPeriodInDaysSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel.DescribeRetentionConfigurationsQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescriberetentionconfigurationsModel.DescribeRetentionConfigurationsHeaders,
      body: 'DescribeRetentionConfigurationsRequest',
      response: {
        200: 'DescribeRetentionConfigurationsResponse',
        480: 'InvalidParameterValueException',
        481: 'NoSuchRetentionConfigurationException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the details of one or more retention configurations. If the retention configuration name is not specified, this action returns the details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
        operationId: 'DescribeRetentionConfigurations',
      },
    },
  )
