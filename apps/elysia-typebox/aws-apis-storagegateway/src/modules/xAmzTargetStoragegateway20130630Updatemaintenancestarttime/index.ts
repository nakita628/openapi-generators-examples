import { Elysia } from 'elysia'
import {
  DayOfMonthSchema,
  DayOfWeekSchema,
  GatewayARNSchema,
  HourOfDaySchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  MinuteOfHourSchema,
  UpdateMaintenanceStartTimeInputSchema,
  UpdateMaintenanceStartTimeOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatemaintenancestarttimeModel } from './model'

export const xAmzTargetStoragegateway20130630Updatemaintenancestarttime = new Elysia()
  .model({
    DayOfMonth: DayOfMonthSchema,
    DayOfWeek: DayOfWeekSchema,
    GatewayARN: GatewayARNSchema,
    HourOfDay: HourOfDaySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    MinuteOfHour: MinuteOfHourSchema,
    UpdateMaintenanceStartTimeInput: UpdateMaintenanceStartTimeInputSchema,
    UpdateMaintenanceStartTimeOutput: UpdateMaintenanceStartTimeOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatemaintenancestarttimeModel.UpdateMaintenanceStartTimeHeaders,
      body: 'UpdateMaintenanceStartTimeInput',
      response: {
        200: 'UpdateMaintenanceStartTimeOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "Updates a gateway's weekly maintenance start time information, including day and time of the week. The maintenance time is the time in your gateway's time zone.",
        operationId: 'UpdateMaintenanceStartTime',
      },
    },
  )
