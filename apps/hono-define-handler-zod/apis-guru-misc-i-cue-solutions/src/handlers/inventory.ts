import { Hono } from 'hono'
import {
  postInventoryAmazonIpiHandler,
  postInventoryCaryyingCostHandler,
  postInventoryEoqHandler,
  postInventoryFillRateHandler,
  postInventoryFinancialImapctForecastAccuracyHandler,
  postInventoryInventoryTurnoverHandler,
  postInventoryLtdHandler,
  postInventoryMoqHandler,
  postInventoryOptimalServiceLevelHandler,
  postInventoryReorderPointHandler,
  postInventorySafetyStockHandler,
  postInventoryServiceLevelHandler,
  postInventoryTurnsHandler,
} from '../routes'

export const inventoryHandler = new Hono()
  .post(
    '/inventory/amazon-ipi',
    postInventoryAmazonIpiHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/caryying-cost',
    postInventoryCaryyingCostHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/eoq',
    postInventoryEoqHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/fill-rate',
    postInventoryFillRateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/financial-imapct-forecast-accuracy',
    postInventoryFinancialImapctForecastAccuracyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/inventory-turnover',
    postInventoryInventoryTurnoverHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/ltd',
    postInventoryLtdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/moq',
    postInventoryMoqHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/optimal-service-level',
    postInventoryOptimalServiceLevelHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/reorder-point',
    postInventoryReorderPointHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/safety-stock',
    postInventorySafetyStockHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/service-level',
    postInventoryServiceLevelHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventory/turns',
    postInventoryTurnsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
