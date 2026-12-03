import { Hono } from 'hono'
import {
  postEcommerceActivateHandler,
  getEcommerceAttributionMetricsHandler,
  getEcommerceAttributionMetricsConversionSourceConversionSourceIdHandler,
  getEcommerceAttributionProductsConversionSourceConversionSourceIdHandler,
  getEcommerceConfigDisplayCurrencyHandler,
  postEcommerceConfigDisplayCurrencyHandler,
} from '../routes'

export const ecommerceHandler = new Hono()
  .post(
    '/ecommerce/activate',
    postEcommerceActivateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/attribution/metrics',
    getEcommerceAttributionMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    getEcommerceAttributionMetricsConversionSourceConversionSourceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    getEcommerceAttributionProductsConversionSourceConversionSourceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ecommerce/config/displayCurrency',
    getEcommerceConfigDisplayCurrencyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ecommerce/config/displayCurrency',
    postEcommerceConfigDisplayCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
