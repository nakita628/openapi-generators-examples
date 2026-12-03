import { Elysia } from 'elysia'
import {
  AutoConfigEnabledSchema,
  ComponentConfigurationSchema,
  ComponentNameSchema,
  InternalServerExceptionSchema,
  MonitorSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  TierSchema,
  UpdateComponentConfigurationRequestSchema,
  UpdateComponentConfigurationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceUpdatecomponentconfigurationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceUpdatecomponentconfiguration = new Elysia()
  .model({
    AutoConfigEnabled: AutoConfigEnabledSchema,
    ComponentConfiguration: ComponentConfigurationSchema,
    ComponentName: ComponentNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    Monitor: MonitorSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tier: TierSchema,
    UpdateComponentConfigurationRequest: UpdateComponentConfigurationRequestSchema,
    UpdateComponentConfigurationResponse: UpdateComponentConfigurationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetEc2windowsbarleyserviceUpdatecomponentconfigurationModel.UpdateComponentConfigurationHeaders,
      body: 'UpdateComponentConfigurationRequest',
      response: {
        200: 'UpdateComponentConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by <code>DescribeComponentConfigurationRecommendation</code>. ',
        operationId: 'UpdateComponentConfiguration',
      },
    },
  )
