import { Elysia, t } from 'elysia'
import {
  AmazonResourceNameSchema,
  DescribeLoggingOptionsResponseSchema,
  DetectorDebugOptionSchema,
  DetectorDebugOptionsSchema,
  DetectorModelNameSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  KeyValueSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  LoggingOptionsSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { LoggingModel } from './model'

export const logging = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    DescribeLoggingOptionsResponse: DescribeLoggingOptionsResponseSchema,
    DetectorDebugOption: DetectorDebugOptionSchema,
    DetectorDebugOptions: DetectorDebugOptionsSchema,
    DetectorModelName: DetectorModelNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KeyValue: KeyValueSchema,
    LoggingEnabled: LoggingEnabledSchema,
    LoggingLevel: LoggingLevelSchema,
    LoggingOptions: LoggingOptionsSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .get('/logging', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.DescribeLoggingOptionsHeaders,
    response: {
      200: 'DescribeLoggingOptionsResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
      484: 'ServiceUnavailableException',
      485: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current settings of the AWS IoT Events logging options.',
      operationId: 'DescribeLoggingOptions',
    },
  })
  .put('/logging', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LoggingModel.PutLoggingOptionsHeaders,
    body: LoggingModel.PutLoggingOptionsBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ServiceUnavailableException',
      484: 'UnsupportedOperationException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets or updates the AWS IoT Events logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. If you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect.</p>',
      operationId: 'PutLoggingOptions',
    },
  })
