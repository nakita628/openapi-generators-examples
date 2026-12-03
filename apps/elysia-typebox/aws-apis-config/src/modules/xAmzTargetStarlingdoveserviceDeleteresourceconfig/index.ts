import { Elysia, t } from 'elysia'
import {
  DeleteResourceConfigRequestSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  ResourceIdSchema,
  ResourceTypeStringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteresourceconfigModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteresourceconfig = new Elysia()
  .model({
    DeleteResourceConfigRequest: DeleteResourceConfigRequestSchema,
    NoRunningConfigurationRecorderException: NoRunningConfigurationRecorderExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceTypeString: ResourceTypeStringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceDeleteresourceconfigModel.DeleteResourceConfigHeaders,
    body: 'DeleteResourceConfigRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'NoRunningConfigurationRecorderException',
    },
    detail: {
      tags: [],
      description:
        'Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. ',
      operationId: 'DeleteResourceConfig',
    },
  })
