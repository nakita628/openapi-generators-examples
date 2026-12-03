import { Elysia } from 'elysia'
import {
  ClientTokenSchema,
  CreateMaintenanceWindowRequestSchema,
  CreateMaintenanceWindowResultSchema,
  IdempotentParameterMismatchSchema,
  InternalServerErrorSchema,
  MaintenanceWindowAllowUnassociatedTargetsSchema,
  MaintenanceWindowCutoffSchema,
  MaintenanceWindowDescriptionSchema,
  MaintenanceWindowDurationHoursSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowOffsetSchema,
  MaintenanceWindowScheduleSchema,
  MaintenanceWindowStringDateTimeSchema,
  MaintenanceWindowTimezoneSchema,
  ResourceLimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmCreatemaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmCreatemaintenancewindow = new Elysia()
  .model({
    ClientToken: ClientTokenSchema,
    CreateMaintenanceWindowRequest: CreateMaintenanceWindowRequestSchema,
    CreateMaintenanceWindowResult: CreateMaintenanceWindowResultSchema,
    IdempotentParameterMismatch: IdempotentParameterMismatchSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowAllowUnassociatedTargets: MaintenanceWindowAllowUnassociatedTargetsSchema,
    MaintenanceWindowCutoff: MaintenanceWindowCutoffSchema,
    MaintenanceWindowDescription: MaintenanceWindowDescriptionSchema,
    MaintenanceWindowDurationHours: MaintenanceWindowDurationHoursSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowOffset: MaintenanceWindowOffsetSchema,
    MaintenanceWindowSchedule: MaintenanceWindowScheduleSchema,
    MaintenanceWindowStringDateTime: MaintenanceWindowStringDateTimeSchema,
    MaintenanceWindowTimezone: MaintenanceWindowTimezoneSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmCreatemaintenancewindowModel.CreateMaintenanceWindowHeaders,
    body: 'CreateMaintenanceWindowRequest',
    response: {
      200: 'CreateMaintenanceWindowResult',
      480: 'IdempotentParameterMismatch',
      481: 'ResourceLimitExceededException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new maintenance window.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
      operationId: 'CreateMaintenanceWindow',
    },
  })
