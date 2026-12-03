import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  DescribeApplicationSnapshotRequestSchema,
  DescribeApplicationSnapshotResponseSchema,
  InvalidArgumentExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SnapshotDetailsSchema,
  SnapshotNameSchema,
  SnapshotStatusSchema,
  TimestampSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523DescribeapplicationsnapshotModel } from './model'

export const xAmzTargetKinesisanalytics20180523Describeapplicationsnapshot = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    DescribeApplicationSnapshotRequest: DescribeApplicationSnapshotRequestSchema,
    DescribeApplicationSnapshotResponse: DescribeApplicationSnapshotResponseSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SnapshotDetails: SnapshotDetailsSchema,
    SnapshotName: SnapshotNameSchema,
    SnapshotStatus: SnapshotStatusSchema,
    Timestamp: TimestampSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523DescribeapplicationsnapshotModel.DescribeApplicationSnapshotHeaders,
      body: 'DescribeApplicationSnapshotRequest',
      response: {
        200: 'DescribeApplicationSnapshotResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidArgumentException',
        482: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: 'Returns information about a snapshot of application state data.',
        operationId: 'DescribeApplicationSnapshot',
      },
    },
  )
