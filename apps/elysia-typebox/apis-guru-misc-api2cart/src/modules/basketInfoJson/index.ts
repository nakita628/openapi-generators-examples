import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  BaseCustomerSchema,
  BasketSchema,
  BasketItemSchema,
  BasketItemOptionSchema,
  CurrencySchema,
} from '../../components/schemas'
import { BasketInfoJsonModel } from './model'

export const basketInfoJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    BaseCustomer: BaseCustomerSchema,
    Basket: BasketSchema,
    BasketItem: BasketItemSchema,
    BasketItemOption: BasketItemOptionSchema,
    Currency: CurrencySchema,
  })
  .get('/basket.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: BasketInfoJsonModel.BasketInfoQuery,
    response: { 200: BasketInfoJsonModel.BasketInfoResponse200 },
    detail: {
      tags: ['basket'],
      description: 'Retrieve basket information.',
      operationId: 'BasketInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
