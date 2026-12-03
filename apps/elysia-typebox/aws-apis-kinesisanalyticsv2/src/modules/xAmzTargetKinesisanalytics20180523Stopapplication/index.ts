import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  BooleanObjectSchema,
  ConcurrentModificationExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopApplicationRequestSchema,
  StopApplicationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523StopapplicationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Stopapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    BooleanObject: BooleanObjectSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopApplicationRequest: StopApplicationRequestSchema,
    StopApplicationResponse: StopApplicationResponseSchema,
  })
  .post('/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesisanalytics20180523StopapplicationModel.StopApplicationHeaders,
    body: 'StopApplicationRequest',
    response: {
      200: 'StopApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidArgumentException',
      483: 'InvalidRequestException',
      484: 'InvalidApplicationConfigurationException',
      485: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the <code>Force</code> parameter to <code>true</code>.</p> <p>You can use the <a>DescribeApplication</a> operation to find the application status. </p> <p>Kinesis Data Analytics takes a snapshot when the application is stopped, unless <code>Force</code> is set to <code>true</code>.</p>',
      operationId: 'StopApplication',
    },
  })
