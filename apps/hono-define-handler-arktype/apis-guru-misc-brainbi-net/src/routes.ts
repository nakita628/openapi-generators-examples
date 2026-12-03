import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiAnalyzePricingHandler = defineHandler({
  query: { '~standard': type({ 'url?': 'string' })['~standard'] },
})

export const getApiCustomersHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const postApiLoginHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string', 'password?': 'string' })['~standard'] },
})

export const postApiLogoutHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string' })['~standard'] },
})

export const getApiOrdersHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const deleteApiOrders1137Handler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const getApiProductsHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const deleteApiProducts1137Handler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const postApiRegisterHandler = defineHandler({
  query: {
    '~standard': type({
      'first_name?': 'string',
      'last_name?': 'string',
      'company_name?': 'string',
      'shop_url?': 'string',
      'email?': 'string',
      'store_name?': 'string',
      'store_url?': 'string',
      'password?': 'string',
      'fromuser?': 'string',
    })['~standard'],
  },
})

export const postApiRegisterWoocommerceHandler = defineHandler({
  query: {
    '~standard': type({
      'first_name?': 'string',
      'last_name?': 'string',
      'company_name?': 'string',
      'shop_url?': 'string',
      'email?': 'string',
      'store_name?': 'string',
      'store_url?': 'string',
      'password?': 'string',
      'fromuser?': 'string',
      'api_url?': 'string',
      'consumer_key?': 'string',
      'consumer_secret?': 'string',
    })['~standard'],
  },
})

export const getApiRuleHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const getApiRuleRuleData1Handler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const getApiRuleRuleData1LatestHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})

export const getApiSeoRankingLatestHandler = defineHandler({
  query: { '~standard': type({ '?': 'string' })['~standard'] },
})
