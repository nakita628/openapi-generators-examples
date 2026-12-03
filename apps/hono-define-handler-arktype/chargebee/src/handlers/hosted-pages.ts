import { Hono } from 'hono'
import {
  postHostedPagesCheckoutOneTimeForItemsHandler,
  postHostedPagesExtendSubscriptionHandler,
  postHostedPagesEventsHandler,
  postHostedPagesCheckoutGiftForItemsHandler,
  getHostedPagesHandler,
  postHostedPagesViewVoucherHandler,
  postHostedPagesCollectNowHandler,
  postHostedPagesAcceptQuoteHandler,
  postHostedPagesCheckoutNewForItemsHandler,
  postHostedPagesClaimGiftHandler,
  postHostedPagesCheckoutExistingForItemsHandler,
  postHostedPagesPreCancelHandler,
  postHostedPagesHostedPageIdAcknowledgeHandler,
  postHostedPagesRetrieveAgreementPdfHandler,
  getHostedPagesHostedPageIdHandler,
  postHostedPagesManagePaymentSourcesHandler,
} from '../routes'

export const hostedPagesHandler = new Hono()
  .post(
    '/hosted_pages/checkout_one_time_for_items',
    postHostedPagesCheckoutOneTimeForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/extend_subscription',
    postHostedPagesExtendSubscriptionHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/events',
    postHostedPagesEventsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/checkout_gift_for_items',
    postHostedPagesCheckoutGiftForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hosted_pages',
    getHostedPagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/view_voucher',
    postHostedPagesViewVoucherHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/collect_now',
    postHostedPagesCollectNowHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/accept_quote',
    postHostedPagesAcceptQuoteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/checkout_new_for_items',
    postHostedPagesCheckoutNewForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/claim_gift',
    postHostedPagesClaimGiftHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/checkout_existing_for_items',
    postHostedPagesCheckoutExistingForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/pre_cancel',
    postHostedPagesPreCancelHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/:hosted-page-id/acknowledge',
    postHostedPagesHostedPageIdAcknowledgeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/retrieve_agreement_pdf',
    postHostedPagesRetrieveAgreementPdfHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hosted_pages/:hosted-page-id',
    getHostedPagesHostedPageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hosted_pages/manage_payment_sources',
    postHostedPagesManagePaymentSourcesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
