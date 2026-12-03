import { Elysia, t } from 'elysia'
import {
  AllSupportedSchema,
  ConfigurationRecorderSchema,
  IncludeGlobalResourceTypesSchema,
  InvalidConfigurationRecorderNameExceptionSchema,
  InvalidRecordingGroupExceptionSchema,
  InvalidRoleExceptionSchema,
  MaxNumberOfConfigurationRecordersExceededExceptionSchema,
  PutConfigurationRecorderRequestSchema,
  RecorderNameSchema,
  RecordingGroupSchema,
  ResourceTypeSchema,
  ResourceTypeListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutconfigurationrecorderModel } from './model'

export const xAmzTargetStarlingdoveservicePutconfigurationrecorder = new Elysia()
  .model({
    AllSupported: AllSupportedSchema,
    ConfigurationRecorder: ConfigurationRecorderSchema,
    IncludeGlobalResourceTypes: IncludeGlobalResourceTypesSchema,
    InvalidConfigurationRecorderNameException: InvalidConfigurationRecorderNameExceptionSchema,
    InvalidRecordingGroupException: InvalidRecordingGroupExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
    MaxNumberOfConfigurationRecordersExceededException:
      MaxNumberOfConfigurationRecordersExceededExceptionSchema,
    PutConfigurationRecorderRequest: PutConfigurationRecorderRequestSchema,
    RecorderName: RecorderNameSchema,
    RecordingGroup: RecordingGroupSchema,
    ResourceType: ResourceTypeSchema,
    ResourceTypeList: ResourceTypeListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveservicePutconfigurationrecorderModel.PutConfigurationRecorderHeaders,
    body: 'PutConfigurationRecorderRequest',
    response: {
      200: t.Void(),
      480: 'MaxNumberOfConfigurationRecordersExceededException',
      481: 'InvalidConfigurationRecorderNameException',
      482: 'InvalidRoleException',
      483: 'InvalidRecordingGroupException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new configuration recorder to record the selected resource configurations.</p> <p>You can use this action to change the role <code>roleARN</code> or the <code>recordingGroup</code> of an existing recorder. To change the role, call the action on the existing configuration recorder and specify a role.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> <p>If <code>ConfigurationRecorder</code> does not have the <b>recordingGroup</b> parameter specified, the default is to record all supported resource types.</p> </note>',
      operationId: 'PutConfigurationRecorder',
    },
  })
