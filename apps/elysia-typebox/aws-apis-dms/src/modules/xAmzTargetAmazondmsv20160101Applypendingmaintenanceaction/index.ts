import { Elysia } from 'elysia'
import {
  ApplyPendingMaintenanceActionMessageSchema,
  ApplyPendingMaintenanceActionResponseSchema,
  PendingMaintenanceActionSchema,
  PendingMaintenanceActionDetailsSchema,
  ResourceNotFoundFaultSchema,
  ResourcePendingMaintenanceActionsSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ApplypendingmaintenanceactionModel } from './model'

export const xAmzTargetAmazondmsv20160101Applypendingmaintenanceaction = new Elysia()
  .model({
    ApplyPendingMaintenanceActionMessage: ApplyPendingMaintenanceActionMessageSchema,
    ApplyPendingMaintenanceActionResponse: ApplyPendingMaintenanceActionResponseSchema,
    PendingMaintenanceAction: PendingMaintenanceActionSchema,
    PendingMaintenanceActionDetails: PendingMaintenanceActionDetailsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101ApplypendingmaintenanceactionModel.ApplyPendingMaintenanceActionHeaders,
      body: 'ApplyPendingMaintenanceActionMessage',
      response: { 200: 'ApplyPendingMaintenanceActionResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description:
          'Applies a pending maintenance action to a resource (for example, to a replication instance).',
        operationId: 'ApplyPendingMaintenanceAction',
      },
    },
  )
