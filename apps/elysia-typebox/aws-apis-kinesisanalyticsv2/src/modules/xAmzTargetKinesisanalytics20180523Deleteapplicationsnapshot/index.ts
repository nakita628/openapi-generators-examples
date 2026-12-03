import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ConcurrentModificationExceptionSchema,
  DeleteApplicationSnapshotRequestSchema,
  DeleteApplicationSnapshotResponseSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SnapshotNameSchema,
  TimestampSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DeleteapplicationsnapshotModel } from './model'

export const xAmzTargetKinesisanalytics20180523Deleteapplicationsnapshot = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationSnapshotRequest: DeleteApplicationSnapshotRequestSchema,
    DeleteApplicationSnapshotResponse: DeleteApplicationSnapshotResponseSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SnapshotName: SnapshotNameSchema,
    Timestamp: TimestampSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523DeleteapplicationsnapshotModel.DeleteApplicationSnapshotHeaders,
      body: 'DeleteApplicationSnapshotRequest',
      response: {
        200: 'DeleteApplicationSnapshotResponse',
        480: 'ResourceInUseException',
        481: 'InvalidArgumentException',
        482: 'UnsupportedOperationException',
        483: 'InvalidRequestException',
        484: 'ResourceNotFoundException',
        485: 'ConcurrentModificationException',
      },
      detail: {
        tags: [],
        description: 'Deletes a snapshot of application state.',
        operationId: 'DeleteApplicationSnapshot',
      },
    },
  )
