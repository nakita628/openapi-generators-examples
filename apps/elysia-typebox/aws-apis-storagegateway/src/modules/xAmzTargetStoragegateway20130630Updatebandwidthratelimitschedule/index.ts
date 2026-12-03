import { Elysia } from 'elysia'
import {
  BandwidthDownloadRateLimitSchema,
  BandwidthRateLimitIntervalSchema,
  BandwidthRateLimitIntervalsSchema,
  BandwidthUploadRateLimitSchema,
  DayOfWeekSchema,
  DaysOfWeekSchema,
  GatewayARNSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MinuteOfHourSchema,
  UpdateBandwidthRateLimitScheduleInputSchema,
  UpdateBandwidthRateLimitScheduleOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatebandwidthratelimitscheduleModel } from './model'

export const xAmzTargetStoragegateway20130630Updatebandwidthratelimitschedule = new Elysia()
  .model({
    BandwidthDownloadRateLimit: BandwidthDownloadRateLimitSchema,
    BandwidthRateLimitInterval: BandwidthRateLimitIntervalSchema,
    BandwidthRateLimitIntervals: BandwidthRateLimitIntervalsSchema,
    BandwidthUploadRateLimit: BandwidthUploadRateLimitSchema,
    DayOfWeek: DayOfWeekSchema,
    DaysOfWeek: DaysOfWeekSchema,
    GatewayARN: GatewayARNSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MinuteOfHour: MinuteOfHourSchema,
    UpdateBandwidthRateLimitScheduleInput: UpdateBandwidthRateLimitScheduleInputSchema,
    UpdateBandwidthRateLimitScheduleOutput: UpdateBandwidthRateLimitScheduleOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatebandwidthratelimitscheduleModel.UpdateBandwidthRateLimitScheduleHeaders,
      body: 'UpdateBandwidthRateLimitScheduleInput',
      response: {
        200: 'UpdateBandwidthRateLimitScheduleOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          " Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.",
        operationId: 'UpdateBandwidthRateLimitSchedule',
      },
    },
  )
