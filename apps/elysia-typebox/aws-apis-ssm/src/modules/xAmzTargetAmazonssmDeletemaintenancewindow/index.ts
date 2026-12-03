import { Elysia } from 'elysia'
import {
  DeleteMaintenanceWindowRequestSchema,
  DeleteMaintenanceWindowResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeletemaintenancewindowModel } from './model'

export const xAmzTargetAmazonssmDeletemaintenancewindow = new Elysia()
  .model({
    DeleteMaintenanceWindowRequest: DeleteMaintenanceWindowRequestSchema,
    DeleteMaintenanceWindowResult: DeleteMaintenanceWindowResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeletemaintenancewindowModel.DeleteMaintenanceWindowHeaders,
    body: 'DeleteMaintenanceWindowRequest',
    response: { 200: 'DeleteMaintenanceWindowResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description: 'Deletes a maintenance window.',
      operationId: 'DeleteMaintenanceWindow',
    },
  })
