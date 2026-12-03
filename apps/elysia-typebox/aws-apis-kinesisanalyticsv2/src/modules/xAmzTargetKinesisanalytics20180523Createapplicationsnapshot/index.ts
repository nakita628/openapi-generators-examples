import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  CreateApplicationSnapshotRequestSchema,
  CreateApplicationSnapshotResponseSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SnapshotNameSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523CreateapplicationsnapshotModel } from './model'

export const xAmzTargetKinesisanalytics20180523Createapplicationsnapshot = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    CreateApplicationSnapshotRequest: CreateApplicationSnapshotRequestSchema,
    CreateApplicationSnapshotResponse: CreateApplicationSnapshotResponseSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SnapshotName: SnapshotNameSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523CreateapplicationsnapshotModel.CreateApplicationSnapshotHeaders,
      body: 'CreateApplicationSnapshotRequest',
      response: {
        200: 'CreateApplicationSnapshotResponse',
        480: 'ResourceInUseException',
        481: 'ResourceNotFoundException',
        482: 'LimitExceededException',
        483: 'InvalidArgumentException',
        484: 'UnsupportedOperationException',
        485: 'InvalidRequestException',
        486: 'InvalidApplicationConfigurationException',
      },
      detail: {
        tags: [],
        description: "Creates a snapshot of the application's state data.",
        operationId: 'CreateApplicationSnapshot',
      },
    },
  )
