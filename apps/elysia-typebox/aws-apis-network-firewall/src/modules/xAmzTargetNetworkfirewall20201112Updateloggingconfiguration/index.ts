import { Elysia } from 'elysia'
import {
  HashMapValueSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  LogDestinationConfigSchema,
  LogDestinationConfigsSchema,
  LogDestinationMapSchema,
  LogDestinationPermissionExceptionSchema,
  LogDestinationTypeSchema,
  LogTypeSchema,
  LoggingConfigurationSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateLoggingConfigurationRequestSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdateloggingconfigurationModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updateloggingconfiguration = new Elysia()
  .model({
    HashMapValue: HashMapValueSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    LogDestinationConfig: LogDestinationConfigSchema,
    LogDestinationConfigs: LogDestinationConfigsSchema,
    LogDestinationMap: LogDestinationMapSchema,
    LogDestinationPermissionException: LogDestinationPermissionExceptionSchema,
    LogDestinationType: LogDestinationTypeSchema,
    LogType: LogTypeSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateLoggingConfigurationRequest: UpdateLoggingConfigurationRequestSchema,
    UpdateLoggingConfigurationResponse: UpdateLoggingConfigurationResponseSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdateloggingconfigurationModel.UpdateLoggingConfigurationHeaders,
      body: 'UpdateLoggingConfigurationRequest',
      response: {
        200: 'UpdateLoggingConfigurationResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
        485: 'LogDestinationPermissionException',
      },
      detail: {
        tags: [],
        description:
          "<p>Sets the logging configuration for the specified firewall. </p> <p>To change the logging configuration, retrieve the <a>LoggingConfiguration</a> by calling <a>DescribeLoggingConfiguration</a>, then change it and provide the modified object to this update call. You must change the logging configuration one <a>LogDestinationConfig</a> at a time inside the retrieved <a>LoggingConfiguration</a> object. </p> <p>You can perform only one of the following actions in any call to <code>UpdateLoggingConfiguration</code>: </p> <ul> <li> <p>Create a new log destination object by adding a single <code>LogDestinationConfig</code> array element to <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Delete a log destination object by removing a single <code>LogDestinationConfig</code> array element from <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Change the <code>LogDestination</code> setting in a single <code>LogDestinationConfig</code> array element.</p> </li> </ul> <p>You can't change the <code>LogDestinationType</code> or <code>LogType</code> in a <code>LogDestinationConfig</code>. To change these settings, delete the existing <code>LogDestinationConfig</code> object and create a new one, using two separate calls to this update operation.</p>",
        operationId: 'UpdateLoggingConfiguration',
      },
    },
  )
