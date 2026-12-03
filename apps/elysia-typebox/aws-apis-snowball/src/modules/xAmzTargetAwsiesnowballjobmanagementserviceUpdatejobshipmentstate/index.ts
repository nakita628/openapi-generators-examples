import { Elysia } from 'elysia'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  JobIdSchema,
  ShipmentStateSchema,
  UpdateJobShipmentStateRequestSchema,
  UpdateJobShipmentStateResultSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceUpdatejobshipmentstateModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceUpdatejobshipmentstate = new Elysia()
  .model({
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JobId: JobIdSchema,
    ShipmentState: ShipmentStateSchema,
    UpdateJobShipmentStateRequest: UpdateJobShipmentStateRequestSchema,
    UpdateJobShipmentStateResult: UpdateJobShipmentStateResultSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceUpdatejobshipmentstateModel.UpdateJobShipmentStateHeaders,
      body: 'UpdateJobShipmentStateRequest',
      response: {
        200: 'UpdateJobShipmentStateResult',
        480: 'InvalidResourceException',
        481: 'InvalidJobStateException',
      },
      detail: {
        tags: [],
        description: 'Updates the state when a shipment state changes to a different state.',
        operationId: 'UpdateJobShipmentState',
      },
    },
  )
