import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  DeleteStreamOutputSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { DeletestreamModel } from './model'

export const deletestream = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DeleteStreamOutput: DeleteStreamOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/deleteStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletestreamModel.DeleteStreamHeaders,
    body: DeletestreamModel.DeleteStreamBody,
    response: {
      200: 'DeleteStreamOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
      482: 'ResourceNotFoundException',
      483: 'NotAuthorizedException',
      484: 'VersionMismatchException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a Kinesis video stream and the data contained in the stream. </p> <p>This method marks the stream for deletion, and makes the data in the stream inaccessible immediately.</p> <p> </p> <p> To ensure that you have the latest version of the stream before deleting it, you can specify the stream version. Kinesis Video Streams assigns a version to each stream. When you update a stream, Kinesis Video Streams assigns a new version number. To get the latest stream version, use the <code>DescribeStream</code> API. </p> <p>This operation requires permission for the <code>KinesisVideo:DeleteStream</code> action.</p>',
      operationId: 'DeleteStream',
    },
  })
