import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowRequestSchema,
  GetMaintenanceWindowResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowAllowUnassociatedTargetsSchema,
  MaintenanceWindowCutoffSchema,
  MaintenanceWindowDescriptionSchema,
  MaintenanceWindowDurationHoursSchema,
  MaintenanceWindowEnabledSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowOffsetSchema,
  MaintenanceWindowScheduleSchema,
  MaintenanceWindowStringDateTimeSchema,
  MaintenanceWindowTimezoneSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetmaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmGetmaintenancewindow = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    GetMaintenanceWindowRequest: GetMaintenanceWindowRequestSchema,
    GetMaintenanceWindowResult: GetMaintenanceWindowResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowAllowUnassociatedTargets: MaintenanceWindowAllowUnassociatedTargetsSchema,
    MaintenanceWindowCutoff: MaintenanceWindowCutoffSchema,
    MaintenanceWindowDescription: MaintenanceWindowDescriptionSchema,
    MaintenanceWindowDurationHours: MaintenanceWindowDurationHoursSchema,
    MaintenanceWindowEnabled: MaintenanceWindowEnabledSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowOffset: MaintenanceWindowOffsetSchema,
    MaintenanceWindowSchedule: MaintenanceWindowScheduleSchema,
    MaintenanceWindowStringDateTime: MaintenanceWindowStringDateTimeSchema,
    MaintenanceWindowTimezone: MaintenanceWindowTimezoneSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetmaintenancewindowModel.GetMaintenanceWindowHeaders,
    body: 'GetMaintenanceWindowRequest',
    response: {
      200: 'GetMaintenanceWindowResult',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Retrieves a maintenance window.',
      operationId: 'GetMaintenanceWindow',
    },
  })
