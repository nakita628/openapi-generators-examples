import { Elysia } from 'elysia'
import {
  CatalogItemSchema,
  CatalogItemListDefinitionSchema,
  CatalogItemPowerKvaSchema,
  CatalogItemStatusSchema,
  CatalogItemWeightLbsSchema,
  EC2CapacitySchema,
  EC2CapacityListDefinitionSchema,
  FamilySchema,
  GetCatalogItemOutputSchema,
  InternalServerExceptionSchema,
  ListCatalogItemsOutputSchema,
  MaxSizeSchema,
  NotFoundExceptionSchema,
  QuantitySchema,
  SkuCodeSchema,
  SupportedStorageEnumSchema,
  SupportedStorageListSchema,
  SupportedUplinkGbpsSchema,
  SupportedUplinkGbpsListDefinitionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CatalogModel } from './model'

export const catalog = new Elysia()
  .model({
    CatalogItem: CatalogItemSchema,
    CatalogItemListDefinition: CatalogItemListDefinitionSchema,
    CatalogItemPowerKva: CatalogItemPowerKvaSchema,
    CatalogItemStatus: CatalogItemStatusSchema,
    CatalogItemWeightLbs: CatalogItemWeightLbsSchema,
    EC2Capacity: EC2CapacitySchema,
    EC2CapacityListDefinition: EC2CapacityListDefinitionSchema,
    Family: FamilySchema,
    GetCatalogItemOutput: GetCatalogItemOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListCatalogItemsOutput: ListCatalogItemsOutputSchema,
    MaxSize: MaxSizeSchema,
    NotFoundException: NotFoundExceptionSchema,
    Quantity: QuantitySchema,
    SkuCode: SkuCodeSchema,
    SupportedStorageEnum: SupportedStorageEnumSchema,
    SupportedStorageList: SupportedStorageListSchema,
    SupportedUplinkGbps: SupportedUplinkGbpsSchema,
    SupportedUplinkGbpsListDefinition: SupportedUplinkGbpsListDefinitionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/catalog/item/:CatalogItemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CatalogModel.GetCatalogItemParams,
    headers: CatalogModel.GetCatalogItemHeaders,
    response: {
      200: 'GetCatalogItemOutput',
      480: 'ValidationException',
      481: 'NotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the specified catalog item.',
      operationId: 'GetCatalogItem',
    },
  })
  .get('/catalog/items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CatalogModel.ListCatalogItemsQuery,
    headers: CatalogModel.ListCatalogItemsHeaders,
    response: {
      200: 'ListCatalogItemsOutput',
      480: 'ValidationException',
      481: 'NotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the items in the catalog.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      operationId: 'ListCatalogItems',
    },
  })
