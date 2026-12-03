import { Elysia, t } from 'elysia'
import {
  DeleteRetentionConfigurationRequestSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchRetentionConfigurationExceptionSchema,
  RetentionConfigurationNameSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteretentionconfigurationModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteretentionconfiguration = new Elysia()
  .model({
    DeleteRetentionConfigurationRequest: DeleteRetentionConfigurationRequestSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchRetentionConfigurationException: NoSuchRetentionConfigurationExceptionSchema,
    RetentionConfigurationName: RetentionConfigurationNameSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteretentionconfigurationModel.DeleteRetentionConfigurationHeaders,
      body: 'DeleteRetentionConfigurationRequest',
      response: {
        200: t.Void(),
        480: 'InvalidParameterValueException',
        481: 'NoSuchRetentionConfigurationException',
      },
      detail: {
        tags: [],
        description: 'Deletes the retention configuration.',
        operationId: 'DeleteRetentionConfiguration',
      },
    },
  )
