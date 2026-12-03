import { Elysia, t } from 'elysia'
import {
  NoAvailableDeliveryChannelExceptionSchema,
  NoSuchConfigurationRecorderExceptionSchema,
  RecorderNameSchema,
  StartConfigurationRecorderRequestSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceStartconfigurationrecorderModel } from './model'

export const xAmzTargetStarlingdoveserviceStartconfigurationrecorder = new Elysia()
  .model({
    NoAvailableDeliveryChannelException: NoAvailableDeliveryChannelExceptionSchema,
    NoSuchConfigurationRecorderException: NoSuchConfigurationRecorderExceptionSchema,
    RecorderName: RecorderNameSchema,
    StartConfigurationRecorderRequest: StartConfigurationRecorderRequestSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceStartconfigurationrecorderModel.StartConfigurationRecorderHeaders,
      body: 'StartConfigurationRecorderRequest',
      response: {
        200: t.Void(),
        480: 'NoSuchConfigurationRecorderException',
        481: 'NoAvailableDeliveryChannelException',
      },
      detail: {
        tags: [],
        description:
          '<p>Starts recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.</p> <p>You must have created at least one delivery channel to successfully start the configuration recorder.</p>',
        operationId: 'StartConfigurationRecorder',
      },
    },
  )
