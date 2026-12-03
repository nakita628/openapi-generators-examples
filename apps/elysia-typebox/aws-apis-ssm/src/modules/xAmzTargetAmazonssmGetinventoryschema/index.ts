import { Elysia } from 'elysia'
import {
  AggregatorSchemaOnlySchema,
  GetInventorySchemaMaxResultsSchema,
  GetInventorySchemaRequestSchema,
  GetInventorySchemaResultSchema,
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidTypeNameExceptionSchema,
  InventoryAttributeDataTypeSchema,
  InventoryItemAttributeSchema,
  InventoryItemAttributeListSchema,
  InventoryItemAttributeNameSchema,
  InventoryItemSchemaSchema,
  InventoryItemSchemaResultListSchema,
  InventoryItemSchemaVersionSchema,
  InventoryItemTypeNameSchema,
  InventoryItemTypeNameFilterSchema,
  InventoryTypeDisplayNameSchema,
  IsSubTypeSchemaSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetinventoryschemaModel } from './model'

export const xAmzTargetAmazonssmGetinventoryschema = new Elysia()
  .model({
    AggregatorSchemaOnly: AggregatorSchemaOnlySchema,
    GetInventorySchemaMaxResults: GetInventorySchemaMaxResultsSchema,
    GetInventorySchemaRequest: GetInventorySchemaRequestSchema,
    GetInventorySchemaResult: GetInventorySchemaResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    InvalidTypeNameException: InvalidTypeNameExceptionSchema,
    InventoryAttributeDataType: InventoryAttributeDataTypeSchema,
    InventoryItemAttribute: InventoryItemAttributeSchema,
    InventoryItemAttributeList: InventoryItemAttributeListSchema,
    InventoryItemAttributeName: InventoryItemAttributeNameSchema,
    InventoryItemSchema: InventoryItemSchemaSchema,
    InventoryItemSchemaResultList: InventoryItemSchemaResultListSchema,
    InventoryItemSchemaVersion: InventoryItemSchemaVersionSchema,
    InventoryItemTypeName: InventoryItemTypeNameSchema,
    InventoryItemTypeNameFilter: InventoryItemTypeNameFilterSchema,
    InventoryTypeDisplayName: InventoryTypeDisplayNameSchema,
    IsSubTypeSchema: IsSubTypeSchemaSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetInventorySchema', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmGetinventoryschemaModel.GetInventorySchemaQuery,
    headers: XAmzTargetAmazonssmGetinventoryschemaModel.GetInventorySchemaHeaders,
    body: 'GetInventorySchemaRequest',
    response: {
      200: 'GetInventorySchemaResult',
      480: 'InternalServerError',
      481: 'InvalidTypeNameException',
      482: 'InvalidNextToken',
    },
    detail: {
      tags: [],
      description:
        'Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type.',
      operationId: 'GetInventorySchema',
    },
  })
