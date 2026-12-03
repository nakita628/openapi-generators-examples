import { Elysia } from 'elysia'
import {
  DayOfMonthSchema,
  DayOfWeekSchema,
  DescribeMaintenanceStartTimeInputSchema,
  DescribeMaintenanceStartTimeOutputSchema,
  GatewayARNSchema,
  GatewayTimezoneSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MinuteOfHourSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribemaintenancestarttimeModel } from './model'

export const xAmzTargetStoragegateway20130630Describemaintenancestarttime = new Elysia()
  .model({
    DayOfMonth: DayOfMonthSchema,
    DayOfWeek: DayOfWeekSchema,
    DescribeMaintenanceStartTimeInput: DescribeMaintenanceStartTimeInputSchema,
    DescribeMaintenanceStartTimeOutput: DescribeMaintenanceStartTimeOutputSchema,
    GatewayARN: GatewayARNSchema,
    GatewayTimezone: GatewayTimezoneSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MinuteOfHour: MinuteOfHourSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribemaintenancestarttimeModel.DescribeMaintenanceStartTimeHeaders,
      body: 'DescribeMaintenanceStartTimeInput',
      response: {
        200: 'DescribeMaintenanceStartTimeOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "Returns your gateway's weekly maintenance start time including the day and time of the week. Note that values are in terms of the gateway's time zone.",
        operationId: 'DescribeMaintenanceStartTime',
      },
    },
  )
