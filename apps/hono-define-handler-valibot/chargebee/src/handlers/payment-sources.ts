import { Hono } from 'hono'
import {
  postPaymentSourcesCreateUsingPermanentTokenHandler,
  postPaymentSourcesCustPaymentSourceIdDeleteHandler,
  postPaymentSourcesCreateCardHandler,
  getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokensHandler,
  postPaymentSourcesCustPaymentSourceIdVerifyBankAccountHandler,
  getPaymentSourcesHandler,
  postPaymentSourcesCustPaymentSourceIdExportPaymentSourceHandler,
  postPaymentSourcesCreateUsingPaymentIntentHandler,
  getPaymentSourcesCustPaymentSourceIdHandler,
  postPaymentSourcesCreateVoucherPaymentSourceHandler,
  postPaymentSourcesCreateUsingTempTokenHandler,
  postPaymentSourcesCustPaymentSourceIdUpdateCardHandler,
  postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccountHandler,
  postPaymentSourcesCreateUsingTokenHandler,
  postPaymentSourcesCustPaymentSourceIdDeleteLocalHandler,
  postPaymentSourcesCreateBankAccountHandler,
  postPaymentSourcesCustPaymentSourceIdUpdateBankAccountHandler,
} from '../routes'

export const paymentSourcesHandler = new Hono()
  .post(
    '/payment_sources/create_using_permanent_token',
    postPaymentSourcesCreateUsingPermanentTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/delete',
    postPaymentSourcesCustPaymentSourceIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/create_card',
    postPaymentSourcesCreateCardHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_sources/:cust-payment-source-id/gateway_payment_method_tokens',
    getPaymentSourcesCustPaymentSourceIdGatewayPaymentMethodTokensHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/verify_bank_account',
    postPaymentSourcesCustPaymentSourceIdVerifyBankAccountHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/payment_sources',
    getPaymentSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/export_payment_source',
    postPaymentSourcesCustPaymentSourceIdExportPaymentSourceHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/payment_sources/create_using_payment_intent',
    postPaymentSourcesCreateUsingPaymentIntentHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_sources/:cust-payment-source-id',
    getPaymentSourcesCustPaymentSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/create_voucher_payment_source',
    postPaymentSourcesCreateVoucherPaymentSourceHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/create_using_temp_token',
    postPaymentSourcesCreateUsingTempTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/update_card',
    postPaymentSourcesCustPaymentSourceIdUpdateCardHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/switch_gateway_account',
    postPaymentSourcesCustPaymentSourceIdSwitchGatewayAccountHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/payment_sources/create_using_token',
    postPaymentSourcesCreateUsingTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/delete_local',
    postPaymentSourcesCustPaymentSourceIdDeleteLocalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/create_bank_account',
    postPaymentSourcesCreateBankAccountHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_sources/:cust-payment-source-id/update_bank_account',
    postPaymentSourcesCustPaymentSourceIdUpdateBankAccountHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
