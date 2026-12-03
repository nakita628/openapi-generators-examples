import { Elysia } from 'elysia'
import {
  DeleteInventoryRequestSchema,
  DeleteInventoryResultSchema,
  DryRunSchema,
  InternalServerErrorSchema,
  InvalidDeleteInventoryParametersExceptionSchema,
  InvalidInventoryRequestExceptionSchema,
  InvalidOptionExceptionSchema,
  InvalidTypeNameExceptionSchema,
  InventoryDeletionSummarySchema,
  InventoryDeletionSummaryItemSchema,
  InventoryDeletionSummaryItemsSchema,
  InventoryItemSchemaVersionSchema,
  InventoryItemTypeNameSchema,
  InventorySchemaDeleteOptionSchema,
  RemainingCountSchema,
  ResourceCountSchema,
  TotalCountSchema,
  UUIDSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteinventoryModel } from './model'

export const xAmzTargetAmazonssmDeleteinventory = new Elysia()
  .model({
    DeleteInventoryRequest: DeleteInventoryRequestSchema,
    DeleteInventoryResult: DeleteInventoryResultSchema,
    DryRun: DryRunSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDeleteInventoryParametersException: InvalidDeleteInventoryParametersExceptionSchema,
    InvalidInventoryRequestException: InvalidInventoryRequestExceptionSchema,
    InvalidOptionException: InvalidOptionExceptionSchema,
    InvalidTypeNameException: InvalidTypeNameExceptionSchema,
    InventoryDeletionSummary: InventoryDeletionSummarySchema,
    InventoryDeletionSummaryItem: InventoryDeletionSummaryItemSchema,
    InventoryDeletionSummaryItems: InventoryDeletionSummaryItemsSchema,
    InventoryItemSchemaVersion: InventoryItemSchemaVersionSchema,
    InventoryItemTypeName: InventoryItemTypeNameSchema,
    InventorySchemaDeleteOption: InventorySchemaDeleteOptionSchema,
    RemainingCount: RemainingCountSchema,
    ResourceCount: ResourceCountSchema,
    TotalCount: TotalCountSchema,
    UUID: UUIDSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteInventory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteinventoryModel.DeleteInventoryHeaders,
    body: 'DeleteInventoryRequest',
    response: {
      200: 'DeleteInventoryResult',
      480: 'InternalServerError',
      481: 'InvalidTypeNameException',
      482: 'InvalidOptionException',
      483: 'InvalidDeleteInventoryParametersException',
      484: 'InvalidInventoryRequestException',
    },
    detail: {
      tags: [],
      description:
        'Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema.',
      operationId: 'DeleteInventory',
    },
  })
