import { Elysia } from 'elysia'
import {
  ComponentConfigurationSchema,
  ComponentNameSchema,
  DescribeComponentConfigurationRequestSchema,
  DescribeComponentConfigurationResponseSchema,
  InternalServerExceptionSchema,
  MonitorSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  TierSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribecomponentconfiguration = new Elysia()
  .model({
    ComponentConfiguration: ComponentConfigurationSchema,
    ComponentName: ComponentNameSchema,
    DescribeComponentConfigurationRequest: DescribeComponentConfigurationRequestSchema,
    DescribeComponentConfigurationResponse: DescribeComponentConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Monitor: MonitorSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tier: TierSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationModel.DescribeComponentConfigurationHeaders,
      body: 'DescribeComponentConfigurationRequest',
      response: {
        200: 'DescribeComponentConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Describes the monitoring configuration of the component.',
        operationId: 'DescribeComponentConfiguration',
      },
    },
  )
