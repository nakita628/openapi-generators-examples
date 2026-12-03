import { Elysia } from 'elysia'
import {
  AddressSchema,
  BusinessDayConfigSchema,
  CarrierRateSchema,
  CutoffTimeSchema,
  DeliveryTimeSchema,
  ErrorSchema,
  ErrorsSchema,
  HeadersSchema,
  HolidayCutoffSchema,
  LocationIdSetSchema,
  MinimumOrderValueTableSchema,
  MinimumOrderValueTableStoreCodeSetWithMovSchema,
  PickupCarrierServiceSchema,
  PostalCodeGroupSchema,
  PostalCodeRangeSchema,
  PriceSchema,
  RateGroupSchema,
  RowSchema,
  ServiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsCustomBatchRequestSchema,
  ShippingsettingsCustomBatchRequestEntrySchema,
  ShippingsettingsCustomBatchResponseSchema,
  ShippingsettingsCustomBatchResponseEntrySchema,
  ShippingsettingsListResponseSchema,
  TableSchema,
  TransitTableSchema,
  TransitTableTransitTimeRowSchema,
  TransitTableTransitTimeRowTransitTimeValueSchema,
  ValueSchema,
  WarehouseSchema,
  WarehouseBasedDeliveryTimeSchema,
  WarehouseCutoffTimeSchema,
  WeightSchema,
} from '../../components/schemas'
import { ShippingsettingsModel } from './model'

export const shippingsettings = new Elysia()
  .model({
    Address: AddressSchema,
    BusinessDayConfig: BusinessDayConfigSchema,
    CarrierRate: CarrierRateSchema,
    CutoffTime: CutoffTimeSchema,
    DeliveryTime: DeliveryTimeSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Headers: HeadersSchema,
    HolidayCutoff: HolidayCutoffSchema,
    LocationIdSet: LocationIdSetSchema,
    MinimumOrderValueTable: MinimumOrderValueTableSchema,
    MinimumOrderValueTableStoreCodeSetWithMov: MinimumOrderValueTableStoreCodeSetWithMovSchema,
    PickupCarrierService: PickupCarrierServiceSchema,
    PostalCodeGroup: PostalCodeGroupSchema,
    PostalCodeRange: PostalCodeRangeSchema,
    Price: PriceSchema,
    RateGroup: RateGroupSchema,
    Row: RowSchema,
    Service: ServiceSchema,
    ShippingSettings: ShippingSettingsSchema,
    ShippingsettingsCustomBatchRequest: ShippingsettingsCustomBatchRequestSchema,
    ShippingsettingsCustomBatchRequestEntry: ShippingsettingsCustomBatchRequestEntrySchema,
    ShippingsettingsCustomBatchResponse: ShippingsettingsCustomBatchResponseSchema,
    ShippingsettingsCustomBatchResponseEntry: ShippingsettingsCustomBatchResponseEntrySchema,
    ShippingsettingsListResponse: ShippingsettingsListResponseSchema,
    Table: TableSchema,
    TransitTable: TransitTableSchema,
    TransitTableTransitTimeRow: TransitTableTransitTimeRowSchema,
    TransitTableTransitTimeRowTransitTimeValue: TransitTableTransitTimeRowTransitTimeValueSchema,
    Value: ValueSchema,
    Warehouse: WarehouseSchema,
    WarehouseBasedDeliveryTime: WarehouseBasedDeliveryTimeSchema,
    WarehouseCutoffTime: WarehouseCutoffTimeSchema,
    Weight: WeightSchema,
  })
  .post('/shippingsettings/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ShippingsettingsModel.contentShippingsettingsCustombatchQuery,
    body: 'ShippingsettingsCustomBatchRequest',
    response: { 200: 'ShippingsettingsCustomBatchResponse' },
    detail: {
      tags: ['shippingsettings'],
      description:
        'Retrieves and updates the shipping settings of multiple accounts in a single request.',
      operationId: 'content.shippingsettings.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/shippingsettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShippingsettingsModel.contentShippingsettingsListParams,
    query: ShippingsettingsModel.contentShippingsettingsListQuery,
    response: { 200: 'ShippingsettingsListResponse' },
    detail: {
      tags: ['shippingsettings'],
      description:
        'Lists the shipping settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.shippingsettings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/shippingsettings/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShippingsettingsModel.contentShippingsettingsGetParams,
    query: ShippingsettingsModel.contentShippingsettingsGetQuery,
    response: { 200: 'ShippingSettings' },
    detail: {
      tags: ['shippingsettings'],
      description: 'Retrieves the shipping settings of the account.',
      operationId: 'content.shippingsettings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:merchantId/shippingsettings/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ShippingsettingsModel.contentShippingsettingsUpdateParams,
    query: ShippingsettingsModel.contentShippingsettingsUpdateQuery,
    body: 'ShippingSettings',
    response: { 200: 'ShippingSettings' },
    detail: {
      tags: ['shippingsettings'],
      description:
        'Updates the shipping settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.shippingsettings.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
