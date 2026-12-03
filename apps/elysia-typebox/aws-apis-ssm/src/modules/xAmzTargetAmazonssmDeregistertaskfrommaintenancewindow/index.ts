import { Elysia } from 'elysia'
import {
  DeregisterTaskFromMaintenanceWindowRequestSchema,
  DeregisterTaskFromMaintenanceWindowResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowTaskIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeregistertaskfrommaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmDeregistertaskfrommaintenancewindow = new Elysia()
  .model({
    DeregisterTaskFromMaintenanceWindowRequest: DeregisterTaskFromMaintenanceWindowRequestSchema,
    DeregisterTaskFromMaintenanceWindowResult: DeregisterTaskFromMaintenanceWindowResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowTaskId: MaintenanceWindowTaskIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmDeregistertaskfrommaintenancewindowModel.DeregisterTaskFromMaintenanceWindowHeaders,
    body: 'DeregisterTaskFromMaintenanceWindowRequest',
    response: {
      200: 'DeregisterTaskFromMaintenanceWindowResult',
      480: 'DoesNotExistException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Removes a task from a maintenance window.',
      operationId: 'DeregisterTaskFromMaintenanceWindow',
    },
  })
