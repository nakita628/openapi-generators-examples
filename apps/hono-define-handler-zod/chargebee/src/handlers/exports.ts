import { Hono } from 'hono'
import {
  postExportsCustomersHandler,
  postExportsAttachedItemsHandler,
  postExportsTransactionsHandler,
  postExportsRampsHandler,
  postExportsDifferentialPricesHandler,
  postExportsItemFamiliesHandler,
  postExportsInvoicesHandler,
  getExportsExportIdHandler,
  postExportsPriceVariantsHandler,
  postExportsItemsHandler,
  postExportsDeferredRevenueHandler,
  postExportsRevenueRecognitionHandler,
  postExportsCreditNotesHandler,
  postExportsCouponsHandler,
  postExportsOrdersHandler,
  postExportsItemPricesHandler,
  postExportsSubscriptionsHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .post(
    '/exports/customers',
    postExportsCustomersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/attached_items',
    postExportsAttachedItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/transactions',
    postExportsTransactionsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/ramps',
    postExportsRampsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/differential_prices',
    postExportsDifferentialPricesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/item_families',
    postExportsItemFamiliesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/invoices',
    postExportsInvoicesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/exports/:export-id',
    getExportsExportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/price_variants',
    postExportsPriceVariantsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/items',
    postExportsItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/deferred_revenue',
    postExportsDeferredRevenueHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/revenue_recognition',
    postExportsRevenueRecognitionHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/credit_notes',
    postExportsCreditNotesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/coupons',
    postExportsCouponsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/orders',
    postExportsOrdersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/item_prices',
    postExportsItemPricesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/subscriptions',
    postExportsSubscriptionsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
