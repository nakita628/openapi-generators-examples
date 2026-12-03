import { Elysia } from 'elysia'
import {
  DescribePendingMaintenanceActionsMessageSchema,
  DescribePendingMaintenanceActionsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  PendingMaintenanceActionSchema,
  PendingMaintenanceActionDetailsSchema,
  PendingMaintenanceActionsSchema,
  ResourceNotFoundFaultSchema,
  ResourcePendingMaintenanceActionsSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribependingmaintenanceactionsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describependingmaintenanceactions = new Elysia()
  .model({
    DescribePendingMaintenanceActionsMessage: DescribePendingMaintenanceActionsMessageSchema,
    DescribePendingMaintenanceActionsResponse: DescribePendingMaintenanceActionsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    PendingMaintenanceAction: PendingMaintenanceActionSchema,
    PendingMaintenanceActionDetails: PendingMaintenanceActionDetailsSchema,
    PendingMaintenanceActions: PendingMaintenanceActionsSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribependingmaintenanceactionsModel.DescribePendingMaintenanceActionsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribependingmaintenanceactionsModel.DescribePendingMaintenanceActionsHeaders,
      body: 'DescribePendingMaintenanceActionsMessage',
      response: { 200: 'DescribePendingMaintenanceActionsResponse', 480: 'ResourceNotFoundFault' },
      detail: {
        tags: [],
        description: 'For internal use only',
        operationId: 'DescribePendingMaintenanceActions',
      },
    },
  )
