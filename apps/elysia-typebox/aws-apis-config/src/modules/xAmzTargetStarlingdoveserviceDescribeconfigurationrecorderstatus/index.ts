import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ConfigurationRecorderNameListSchema,
  ConfigurationRecorderStatusSchema,
  ConfigurationRecorderStatusListSchema,
  DateSchema,
  DescribeConfigurationRecorderStatusRequestSchema,
  DescribeConfigurationRecorderStatusResponseSchema,
  NoSuchConfigurationRecorderExceptionSchema,
  RecorderNameSchema,
  RecorderStatusSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconfigurationrecorderstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconfigurationrecorderstatus = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConfigurationRecorderNameList: ConfigurationRecorderNameListSchema,
    ConfigurationRecorderStatus: ConfigurationRecorderStatusSchema,
    ConfigurationRecorderStatusList: ConfigurationRecorderStatusListSchema,
    Date: DateSchema,
    DescribeConfigurationRecorderStatusRequest: DescribeConfigurationRecorderStatusRequestSchema,
    DescribeConfigurationRecorderStatusResponse: DescribeConfigurationRecorderStatusResponseSchema,
    NoSuchConfigurationRecorderException: NoSuchConfigurationRecorderExceptionSchema,
    RecorderName: RecorderNameSchema,
    RecorderStatus: RecorderStatusSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDescribeconfigurationrecorderstatusModel.DescribeConfigurationRecorderStatusHeaders,
      body: 'DescribeConfigurationRecorderStatusRequest',
      response: {
        200: 'DescribeConfigurationRecorderStatusResponse',
        480: 'NoSuchConfigurationRecorderException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the current status of the specified configuration recorder as well as the status of the last recording event for the recorder. If a configuration recorder is not specified, this action returns the status of all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account. For a detailed status of recording events over time, add your Config events to Amazon CloudWatch metrics and use CloudWatch metrics.</p> </note>',
        operationId: 'DescribeConfigurationRecorderStatus',
      },
    },
  )
