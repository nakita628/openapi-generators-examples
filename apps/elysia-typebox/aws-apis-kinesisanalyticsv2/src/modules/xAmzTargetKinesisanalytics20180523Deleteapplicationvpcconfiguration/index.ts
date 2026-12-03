import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  ConditionalTokenSchema,
  DeleteApplicationVpcConfigurationRequestSchema,
  DeleteApplicationVpcConfigurationResponseSchema,
  IdSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationvpcconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationvpcconfiguration = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConditionalToken: ConditionalTokenSchema,
    DeleteApplicationVpcConfigurationRequest: DeleteApplicationVpcConfigurationRequestSchema,
    DeleteApplicationVpcConfigurationResponse: DeleteApplicationVpcConfigurationResponseSchema,
    Id: IdSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523DeleteapplicationvpcconfigurationModel.DeleteApplicationVpcConfigurationHeaders,
      body: 'DeleteApplicationVpcConfigurationRequest',
      response: {
        200: 'DeleteApplicationVpcConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidApplicationConfigurationException',
      },
      detail: {
        tags: [],
        description: 'Removes a VPC configuration from a Kinesis Data Analytics application.',
        operationId: 'DeleteApplicationVpcConfiguration',
      },
    },
  )
