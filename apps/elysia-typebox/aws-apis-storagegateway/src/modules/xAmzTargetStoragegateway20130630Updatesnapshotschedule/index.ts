import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  RecurrenceInHoursSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  UpdateSnapshotScheduleInputSchema,
  UpdateSnapshotScheduleOutputSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatesnapshotscheduleModel } from './model'

export const xAmzTargetStoragegateway20130630Updatesnapshotschedule = new Elysia()
  .model({
    Description: DescriptionSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    RecurrenceInHours: RecurrenceInHoursSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdateSnapshotScheduleInput: UpdateSnapshotScheduleInputSchema,
    UpdateSnapshotScheduleOutput: UpdateSnapshotScheduleOutputSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatesnapshotscheduleModel.UpdateSnapshotScheduleHeaders,
      body: 'UpdateSnapshotScheduleInput',
      response: {
        200: 'UpdateSnapshotScheduleOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types.</p> <p>The default snapshot schedule for volume is once every 24 hours, starting at the creation time of the volume. You can use this API to change the snapshot schedule configured for the volume.</p> <p>In the request you must identify the gateway volume whose snapshot schedule you want to update, and the schedule information, including when you want the snapshot to begin on a day and the frequency (in hours) of snapshots.</p>',
        operationId: 'UpdateSnapshotSchedule',
      },
    },
  )
