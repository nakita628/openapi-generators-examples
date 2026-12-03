import { Elysia } from 'elysia'
import {
  CarrierSchema,
  CartSchema,
  CartChannelSchema,
  CartShippingZoneSchema,
  CartStoreInfoSchema,
  CartWarehouseSchema,
  CountrySchema,
  CurrencySchema,
  CustomerAddressSchema,
  InfoSchema,
  LanguageSchema,
  OrderShippingMethodSchema,
  StateSchema,
} from '../../components/schemas'
import { CartInfoJsonModel } from './model'

export const cartInfoJson = new Elysia()
  .model({
    Carrier: CarrierSchema,
    Cart: CartSchema,
    CartChannel: CartChannelSchema,
    CartShippingZone: CartShippingZoneSchema,
    CartStoreInfo: CartStoreInfoSchema,
    CartWarehouse: CartWarehouseSchema,
    Country: CountrySchema,
    Currency: CurrencySchema,
    CustomerAddress: CustomerAddressSchema,
    Info: InfoSchema,
    Language: LanguageSchema,
    OrderShippingMethod: OrderShippingMethodSchema,
    State: StateSchema,
  })
  .get('/cart.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartInfoJsonModel.CartInfoQuery,
    response: { 200: CartInfoJsonModel.CartInfoResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Get cart information',
      operationId: 'CartInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
