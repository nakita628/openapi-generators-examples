import { Elysia } from 'elysia'
import {
  AccountStreamLimitExceededExceptionSchema,
  ClientLimitExceededExceptionSchema,
  CreateStreamOutputSchema,
  DeviceStreamLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidDeviceExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  TagValueSchema,
  TagsPerResourceExceededLimitExceptionSchema,
} from '../../components/schemas'
import { CreatestreamModel } from './model'

export const createstream = new Elysia()
  .model({
    AccountStreamLimitExceededException: AccountStreamLimitExceededExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    CreateStreamOutput: CreateStreamOutputSchema,
    DeviceStreamLimitExceededException: DeviceStreamLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidDeviceException: InvalidDeviceExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    TagValue: TagValueSchema,
    TagsPerResourceExceededLimitException: TagsPerResourceExceededLimitExceptionSchema,
  })
  .post('/createStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatestreamModel.CreateStreamHeaders,
    body: CreatestreamModel.CreateStreamBody,
    response: {
      200: 'CreateStreamOutput',
      480: 'AccountStreamLimitExceededException',
      481: 'DeviceStreamLimitExceededException',
      482: 'ResourceInUseException',
      483: 'InvalidDeviceException',
      484: 'InvalidArgumentException',
      485: 'ClientLimitExceededException',
      486: 'TagsPerResourceExceededLimitException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Kinesis video stream. </p> <p>When you create a new stream, Kinesis Video Streams assigns it a version number. When you change the stream\'s metadata, Kinesis Video Streams updates the version. </p> <p> <code>CreateStream</code> is an asynchronous operation.</p> <p>For information about how the service works, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-it-works.html">How it Works</a>. </p> <p>You must have permissions for the <code>KinesisVideo:CreateStream</code> action.</p>',
      operationId: 'CreateStream',
    },
  })
