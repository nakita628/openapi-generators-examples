import { Hono } from 'hono'
import {
  getQuotesQuoteIdHandler,
  postQuotesQuoteIdUpdateStatusHandler,
  postQuotesQuoteIdExtendExpiryDateHandler,
  postQuotesQuoteIdEditUpdateSubscriptionQuoteForItemsHandler,
  getQuotesHandler,
  postQuotesQuoteIdConvertHandler,
  postQuotesQuoteIdDeleteHandler,
  postQuotesQuoteIdEditCreateSubscriptionQuoteForItemsHandler,
  postQuotesUpdateSubscriptionQuoteForItemsHandler,
  getQuotesQuoteIdQuoteLineGroupsHandler,
  postQuotesQuoteIdEditForChargeItemsAndChargesHandler,
  postQuotesQuoteIdPdfHandler,
  postQuotesCreateForChargeItemsAndChargesHandler,
  getQuotesQuoteIdQuoteEntitlementsHandler,
} from '../routes'

export const quotesHandler = new Hono()
  .get(
    '/quotes/:quote-id',
    getQuotesQuoteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/update_status',
    postQuotesQuoteIdUpdateStatusHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/extend_expiry_date',
    postQuotesQuoteIdExtendExpiryDateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/edit_update_subscription_quote_for_items',
    postQuotesQuoteIdEditUpdateSubscriptionQuoteForItemsHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/quotes',
    getQuotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/convert',
    postQuotesQuoteIdConvertHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/delete',
    postQuotesQuoteIdDeleteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/edit_create_subscription_quote_for_items',
    postQuotesQuoteIdEditCreateSubscriptionQuoteForItemsHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/quotes/update_subscription_quote_for_items',
    postQuotesUpdateSubscriptionQuoteForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quote-id/quote_line_groups',
    getQuotesQuoteIdQuoteLineGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/edit_for_charge_items_and_charges',
    postQuotesQuoteIdEditForChargeItemsAndChargesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/:quote-id/pdf',
    postQuotesQuoteIdPdfHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotes/create_for_charge_items_and_charges',
    postQuotesCreateForChargeItemsAndChargesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotes/:quote-id/quote_entitlements',
    getQuotesQuoteIdQuoteEntitlementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
