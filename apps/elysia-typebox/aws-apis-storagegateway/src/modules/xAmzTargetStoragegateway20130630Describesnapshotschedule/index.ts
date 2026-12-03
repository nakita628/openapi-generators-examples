import { Elysia } from 'elysia'
import {
  DescribeSnapshotScheduleInputSchema,
  DescribeSnapshotScheduleOutputSchema,
  DescriptionSchema,
  GatewayTimezoneSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  RecurrenceInHoursSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  VolumeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribesnapshotscheduleModel } from './model'

export const xAmzTargetStoragegateway20130630Describesnapshotschedule = new Elysia()
  .model({
    DescribeSnapshotScheduleInput: DescribeSnapshotScheduleInputSchema,
    DescribeSnapshotScheduleOutput: DescribeSnapshotScheduleOutputSchema,
    Description: DescriptionSchema,
    GatewayTimezone: GatewayTimezoneSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    RecurrenceInHours: RecurrenceInHoursSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    VolumeARN: VolumeARNSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribesnapshotscheduleModel.DescribeSnapshotScheduleHeaders,
      body: 'DescribeSnapshotScheduleInput',
      response: {
        200: 'DescribeSnapshotScheduleOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types.',
        operationId: 'DescribeSnapshotSchedule',
      },
    },
  )
