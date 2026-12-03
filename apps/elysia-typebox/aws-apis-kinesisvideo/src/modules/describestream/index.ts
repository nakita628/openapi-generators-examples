import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  DataRetentionInHoursSchema,
  DescribeStreamOutputSchema,
  DeviceNameSchema,
  InvalidArgumentExceptionSchema,
  KmsKeyIdSchema,
  MediaTypeSchema,
  NotAuthorizedExceptionSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  StreamInfoSchema,
  StreamNameSchema,
  TimestampSchema,
  VersionSchema,
} from '../../components/schemas'
import { DescribestreamModel } from './model'

export const describestream = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DataRetentionInHours: DataRetentionInHoursSchema,
    DescribeStreamOutput: DescribeStreamOutputSchema,
    DeviceName: DeviceNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    MediaType: MediaTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    StreamInfo: StreamInfoSchema,
    StreamName: StreamNameSchema,
    Timestamp: TimestampSchema,
    Version: VersionSchema,
  })
  .post('/describeStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribestreamModel.DescribeStreamHeaders,
    body: DescribestreamModel.DescribeStreamBody,
    response: {
      200: 'DescribeStreamOutput',
      480: 'InvalidArgumentException',
      481: 'ResourceNotFoundException',
      482: 'ClientLimitExceededException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        'Returns the most current information about the specified stream. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
      operationId: 'DescribeStream',
    },
  })
