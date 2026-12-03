import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  InvalidArgumentExceptionSchema,
  ListApplicationSnapshotsRequestSchema,
  ListApplicationSnapshotsResponseSchema,
  ListSnapshotsInputLimitSchema,
  NextTokenSchema,
  SnapshotDetailsSchema,
  SnapshotNameSchema,
  SnapshotStatusSchema,
  SnapshotSummariesSchema,
  TimestampSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523ListapplicationsnapshotsModel } from './model'

export const xAmzTargetKinesisanalytics20180523Listapplicationsnapshots = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListApplicationSnapshotsRequest: ListApplicationSnapshotsRequestSchema,
    ListApplicationSnapshotsResponse: ListApplicationSnapshotsResponseSchema,
    ListSnapshotsInputLimit: ListSnapshotsInputLimitSchema,
    NextToken: NextTokenSchema,
    SnapshotDetails: SnapshotDetailsSchema,
    SnapshotName: SnapshotNameSchema,
    SnapshotStatus: SnapshotStatusSchema,
    SnapshotSummaries: SnapshotSummariesSchema,
    Timestamp: TimestampSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523ListapplicationsnapshotsModel.ListApplicationSnapshotsHeaders,
      body: 'ListApplicationSnapshotsRequest',
      response: {
        200: 'ListApplicationSnapshotsResponse',
        480: 'InvalidArgumentException',
        481: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: 'Lists information about the current application snapshots.',
        operationId: 'ListApplicationSnapshots',
      },
    },
  )
