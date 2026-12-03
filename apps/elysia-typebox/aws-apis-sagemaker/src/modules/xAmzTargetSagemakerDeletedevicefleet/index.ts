import { Elysia, t } from 'elysia'
import {
  DeleteDeviceFleetRequestSchema,
  EntityNameSchema,
  ResourceInUseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletedevicefleetModel } from './model'

export const xAmzTargetSagemakerDeletedevicefleet = new Elysia()
  .model({
    DeleteDeviceFleetRequest: DeleteDeviceFleetRequestSchema,
    EntityName: EntityNameSchema,
    ResourceInUse: ResourceInUseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteDeviceFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletedevicefleetModel.DeleteDeviceFleetHeaders,
    body: 'DeleteDeviceFleetRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse' },
    detail: { tags: [], description: 'Deletes a fleet.', operationId: 'DeleteDeviceFleet' },
  })
