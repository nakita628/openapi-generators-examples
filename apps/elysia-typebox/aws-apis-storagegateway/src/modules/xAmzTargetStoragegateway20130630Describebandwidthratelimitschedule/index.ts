import { Elysia } from 'elysia'
import {
  BandwidthDownloadRateLimitSchema,
  BandwidthRateLimitIntervalSchema,
  BandwidthRateLimitIntervalsSchema,
  BandwidthUploadRateLimitSchema,
  DayOfWeekSchema,
  DaysOfWeekSchema,
  DescribeBandwidthRateLimitScheduleInputSchema,
  DescribeBandwidthRateLimitScheduleOutputSchema,
  GatewayARNSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MinuteOfHourSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribebandwidthratelimitscheduleModel } from './model'

export const xAmzTargetStoragegateway20130630Describebandwidthratelimitschedule = new Elysia()
  .model({
    BandwidthDownloadRateLimit: BandwidthDownloadRateLimitSchema,
    BandwidthRateLimitInterval: BandwidthRateLimitIntervalSchema,
    BandwidthRateLimitIntervals: BandwidthRateLimitIntervalsSchema,
    BandwidthUploadRateLimit: BandwidthUploadRateLimitSchema,
    DayOfWeek: DayOfWeekSchema,
    DaysOfWeek: DaysOfWeekSchema,
    DescribeBandwidthRateLimitScheduleInput: DescribeBandwidthRateLimitScheduleInputSchema,
    DescribeBandwidthRateLimitScheduleOutput: DescribeBandwidthRateLimitScheduleOutputSchema,
    GatewayARN: GatewayARNSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MinuteOfHour: MinuteOfHourSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribebandwidthratelimitscheduleModel.DescribeBandwidthRateLimitScheduleHeaders,
      body: 'DescribeBandwidthRateLimitScheduleInput',
      response: {
        200: 'DescribeBandwidthRateLimitScheduleOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "<p> Returns information about the bandwidth rate limit schedule of a gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.</p> <p>This operation returns information about a gateway's bandwidth rate limit schedule. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. </p> <p> A bandwidth rate limit interval consists of one or more days of the week, a start hour and minute, an ending hour and minute, and bandwidth rate limits for uploading and downloading </p> <p> If no bandwidth rate limit schedule intervals are set for the gateway, this operation returns an empty response. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
        operationId: 'DescribeBandwidthRateLimitSchedule',
      },
    },
  )
