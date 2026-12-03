import { Elysia } from 'elysia'
import {
  DescribeLoggingConfigurationRequestSchema,
  DescribeLoggingConfigurationResponseSchema,
  HashMapValueSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  LogDestinationConfigSchema,
  LogDestinationConfigsSchema,
  LogDestinationMapSchema,
  LogDestinationTypeSchema,
  LogTypeSchema,
  LoggingConfigurationSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112DescribeloggingconfigurationModel } from './model'

export const xAmzTargetNetworkfirewall20201112Describeloggingconfiguration = new Elysia()
  .model({
    DescribeLoggingConfigurationRequest: DescribeLoggingConfigurationRequestSchema,
    DescribeLoggingConfigurationResponse: DescribeLoggingConfigurationResponseSchema,
    HashMapValue: HashMapValueSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LogDestinationConfig: LogDestinationConfigSchema,
    LogDestinationConfigs: LogDestinationConfigsSchema,
    LogDestinationMap: LogDestinationMapSchema,
    LogDestinationType: LogDestinationTypeSchema,
    LogType: LogTypeSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112DescribeloggingconfigurationModel.DescribeLoggingConfigurationHeaders,
      body: 'DescribeLoggingConfigurationRequest',
      response: {
        200: 'DescribeLoggingConfigurationResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description: 'Returns the logging configuration for the specified firewall. ',
        operationId: 'DescribeLoggingConfiguration',
      },
    },
  )
