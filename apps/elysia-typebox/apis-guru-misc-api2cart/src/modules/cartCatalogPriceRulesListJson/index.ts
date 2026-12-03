import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  CatalogPriceRuleSchema,
  CatalogPriceRuleActionSchema,
  CouponConditionSchema,
  ModelResponseCartCatalogPriceRulesListSchema,
  PaginationSchema,
  ResponseCartCatalogPriceRulesListResultSchema,
} from '../../components/schemas'
import { CartCatalogPriceRulesListJsonModel } from './model'

export const cartCatalogPriceRulesListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    CatalogPriceRule: CatalogPriceRuleSchema,
    CatalogPriceRuleAction: CatalogPriceRuleActionSchema,
    CouponCondition: CouponConditionSchema,
    ModelResponseCartCatalogPriceRulesList: ModelResponseCartCatalogPriceRulesListSchema,
    Pagination: PaginationSchema,
    ResponseCartCatalogPriceRulesListResult: ResponseCartCatalogPriceRulesListResultSchema,
  })
  .get('/cart.catalog_price_rules.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartCatalogPriceRulesListJsonModel.CartCatalogPriceRulesListQuery,
    response: { 200: 'ModelResponseCartCatalogPriceRulesList' },
    detail: {
      tags: ['cart'],
      description: 'Get cart catalog price rules discounts.',
      operationId: 'CartCatalogPriceRulesList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
