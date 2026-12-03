import { Elysia } from 'elysia'
import {
  InvalidParameterValueExceptionSchema,
  MaxNumberOfRetentionConfigurationsExceededExceptionSchema,
  PutRetentionConfigurationRequestSchema,
  PutRetentionConfigurationResponseSchema,
  RetentionConfigurationSchema,
  RetentionConfigurationNameSchema,
  RetentionPeriodInDaysSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutretentionconfigurationModel } from './model'

export const xAmzTargetStarlingdoveservicePutretentionconfiguration = new Elysia()
  .model({
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MaxNumberOfRetentionConfigurationsExceededException:
      MaxNumberOfRetentionConfigurationsExceededExceptionSchema,
    PutRetentionConfigurationRequest: PutRetentionConfigurationRequestSchema,
    PutRetentionConfigurationResponse: PutRetentionConfigurationResponseSchema,
    RetentionConfiguration: RetentionConfigurationSchema,
    RetentionConfigurationName: RetentionConfigurationNameSchema,
    RetentionPeriodInDays: RetentionPeriodInDaysSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveservicePutretentionconfigurationModel.PutRetentionConfigurationHeaders,
    body: 'PutRetentionConfigurationRequest',
    response: {
      200: 'PutRetentionConfigurationResponse',
      480: 'InvalidParameterValueException',
      481: 'MaxNumberOfRetentionConfigurationsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the <code>RetentionConfiguration</code> object and names the object as <b>default</b>. When you have a <code>RetentionConfiguration</code> object named <b>default</b>, calling the API modifies the default object. </p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
      operationId: 'PutRetentionConfiguration',
    },
  })
