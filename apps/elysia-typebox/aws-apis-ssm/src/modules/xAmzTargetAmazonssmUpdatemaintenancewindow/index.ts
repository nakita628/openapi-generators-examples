import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DoesNotExistExceptionSchema,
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
  UpdateMaintenanceWindowRequestSchema,
  UpdateMaintenanceWindowResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdatemaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmUpdatemaintenancewindow = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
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
    UpdateMaintenanceWindowRequest: UpdateMaintenanceWindowRequestSchema,
    UpdateMaintenanceWindowResult: UpdateMaintenanceWindowResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUpdatemaintenancewindowModel.UpdateMaintenanceWindowHeaders,
    body: 'UpdateMaintenanceWindowRequest',
    response: {
      200: 'UpdateMaintenanceWindowResult',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates an existing maintenance window. Only specified parameters are modified.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
      operationId: 'UpdateMaintenanceWindow',
    },
  })
