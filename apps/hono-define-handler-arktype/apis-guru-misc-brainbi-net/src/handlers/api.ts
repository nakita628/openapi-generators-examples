import { Hono } from 'hono'
import {
  getApiAnalyzePricingHandler,
  getApiCustomersHandler,
  postApiLoginHandler,
  postApiLogoutHandler,
  getApiOrdersHandler,
  deleteApiOrders1137Handler,
  getApiProductsHandler,
  deleteApiProducts1137Handler,
  postApiRegisterHandler,
  postApiRegisterWoocommerceHandler,
  getApiRuleHandler,
  getApiRuleRuleData1Handler,
  getApiRuleRuleData1LatestHandler,
  getApiSeoRankingLatestHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/analyze/pricing',
    getApiAnalyzePricingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/customers',
    getApiCustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/login',
    postApiLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/logout',
    postApiLogoutHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/orders',
    getApiOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/orders/1137',
    deleteApiOrders1137Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/products',
    getApiProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/products/1137',
    deleteApiProducts1137Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/register',
    postApiRegisterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/register_woocommerce',
    postApiRegisterWoocommerceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rule',
    getApiRuleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rule/ruleData/1',
    getApiRuleRuleData1Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rule/ruleData/1/latest',
    getApiRuleRuleData1LatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/seo/ranking/latest',
    getApiSeoRankingLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
