import { Elysia } from 'elysia'
import {
  AllSupportedSchema,
  ConfigurationRecorderSchema,
  ConfigurationRecorderListSchema,
  ConfigurationRecorderNameListSchema,
  DescribeConfigurationRecordersRequestSchema,
  DescribeConfigurationRecordersResponseSchema,
  IncludeGlobalResourceTypesSchema,
  NoSuchConfigurationRecorderExceptionSchema,
  RecorderNameSchema,
  RecordingGroupSchema,
  ResourceTypeSchema,
  ResourceTypeListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconfigurationrecordersModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconfigurationrecorders = new Elysia()
  .model({
    AllSupported: AllSupportedSchema,
    ConfigurationRecorder: ConfigurationRecorderSchema,
    ConfigurationRecorderList: ConfigurationRecorderListSchema,
    ConfigurationRecorderNameList: ConfigurationRecorderNameListSchema,
    DescribeConfigurationRecordersRequest: DescribeConfigurationRecordersRequestSchema,
    DescribeConfigurationRecordersResponse: DescribeConfigurationRecordersResponseSchema,
    IncludeGlobalResourceTypes: IncludeGlobalResourceTypesSchema,
    NoSuchConfigurationRecorderException: NoSuchConfigurationRecorderExceptionSchema,
    RecorderName: RecorderNameSchema,
    RecordingGroup: RecordingGroupSchema,
    ResourceType: ResourceTypeSchema,
    ResourceTypeList: ResourceTypeListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDescribeconfigurationrecordersModel.DescribeConfigurationRecordersHeaders,
      body: 'DescribeConfigurationRecordersRequest',
      response: {
        200: 'DescribeConfigurationRecordersResponse',
        480: 'NoSuchConfigurationRecorderException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the details for the specified configuration recorders. If the configuration recorder is not specified, this action returns the details for all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> </note>',
        operationId: 'DescribeConfigurationRecorders',
      },
    },
  )
