import { Elysia, t } from 'elysia'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  RecorderNameSchema,
  StopConfigurationRecorderRequestSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceStopconfigurationrecorderModel } from './model'

export const xAmzTargetStarlingdoveserviceStopconfigurationrecorder = new Elysia()
  .model({
    NoSuchConfigurationRecorderException: NoSuchConfigurationRecorderExceptionSchema,
    RecorderName: RecorderNameSchema,
    StopConfigurationRecorderRequest: StopConfigurationRecorderRequestSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveserviceStopconfigurationrecorderModel.StopConfigurationRecorderHeaders,
    body: 'StopConfigurationRecorderRequest',
    response: { 200: t.Void(), 480: 'NoSuchConfigurationRecorderException' },
    detail: {
      tags: [],
      description:
        'Stops recording configurations of the Amazon Web Services resources you have selected to record in your Amazon Web Services account.',
      operationId: 'StopConfigurationRecorder',
    },
  })
