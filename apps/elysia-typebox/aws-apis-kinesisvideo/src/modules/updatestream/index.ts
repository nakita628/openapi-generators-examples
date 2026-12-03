import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateStreamOutputSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { UpdatestreamModel } from './model'

export const updatestream = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateStreamOutput: UpdateStreamOutputSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/updateStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatestreamModel.UpdateStreamHeaders,
    body: UpdatestreamModel.UpdateStreamBody,
    response: {
      200: 'UpdateStreamOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'NotAuthorizedException',
      485: 'VersionMismatchException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates stream metadata, such as the device name and media type.</p> <p>You must provide the stream name or the Amazon Resource Name (ARN) of the stream.</p> <p>To make sure that you have the latest version of the stream before updating it, you can specify the stream version. Kinesis Video Streams assigns a version to each stream. When you update a stream, Kinesis Video Streams assigns a new version number. To get the latest stream version, use the <code>DescribeStream</code> API. </p> <p> <code>UpdateStream</code> is an asynchronous operation, and takes time to complete.</p>',
      operationId: 'UpdateStream',
    },
  })
