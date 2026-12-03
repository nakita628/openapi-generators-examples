import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowTargetIdSchema,
  TargetInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeregistertargetfrommaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmDeregistertargetfrommaintenancewindow = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeregisterTargetFromMaintenanceWindowRequest:
      DeregisterTargetFromMaintenanceWindowRequestSchema,
    DeregisterTargetFromMaintenanceWindowResult: DeregisterTargetFromMaintenanceWindowResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowTargetId: MaintenanceWindowTargetIdSchema,
    TargetInUseException: TargetInUseExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonssmDeregistertargetfrommaintenancewindowModel.DeregisterTargetFromMaintenanceWindowHeaders,
      body: 'DeregisterTargetFromMaintenanceWindowRequest',
      response: {
        200: 'DeregisterTargetFromMaintenanceWindowResult',
        480: 'DoesNotExistException',
        481: 'InternalServerError',
        482: 'TargetInUseException',
      },
      detail: {
        tags: [],
        description: 'Removes a target from a maintenance window.',
        operationId: 'DeregisterTargetFromMaintenanceWindow',
      },
    },
  )
