import { Elysia, t } from 'elysia'
import {
  DeleteConfigurationRecorderRequestSchema,
  NoSuchConfigurationRecorderExceptionSchema,
  RecorderNameSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteconfigurationrecorderModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteconfigurationrecorder = new Elysia()
  .model({
    DeleteConfigurationRecorderRequest: DeleteConfigurationRecorderRequestSchema,
    NoSuchConfigurationRecorderException: NoSuchConfigurationRecorderExceptionSchema,
    RecorderName: RecorderNameSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteconfigurationrecorderModel.DeleteConfigurationRecorderHeaders,
      body: 'DeleteConfigurationRecorderRequest',
      response: { 200: t.Void(), 480: 'NoSuchConfigurationRecorderException' },
      detail: {
        tags: [],
        description:
          '<p>Deletes the configuration recorder.</p> <p>After the configuration recorder is deleted, Config will not record resource configuration changes until you create a new configuration recorder.</p> <p>This action does not delete the configuration information that was previously recorded. You will be able to access the previously recorded information by using the <code>GetResourceConfigHistory</code> action, but you will not be able to access this information in the Config console until you create a new configuration recorder.</p>',
        operationId: 'DeleteConfigurationRecorder',
      },
    },
  )
