import { Hono } from 'hono'
import {
  getApiClientAllHandler,
  getApiClientCandeleteHandler,
  postApiClientDeleteHandler,
  getApiClientDetailsHandler,
  postApiClientNewHandler,
  postApiClientUpdateHandler,
  getApiEstimationAllHandler,
  postApiEstimationChangestatusHandler,
  postApiEstimationConvertHandler,
  postApiEstimationDeleteHandler,
  getApiEstimationDetailsHandler,
  postApiEstimationNewHandler,
  postApiEstimationSendtoclientHandler,
  getApiEstimationStatusHandler,
  postApiEstimationUpdateHandler,
  getApiEstimationUriHandler,
  getApiGeneralCountriesHandler,
  getApiGeneralCurrenciesHandler,
  getApiGeneralDateformatsHandler,
  getApiGeneralUilanguagesHandler,
  getApiInvoiceAllHandler,
  getApiInvoiceAllcategoriesHandler,
  postApiInvoiceChangestatusHandler,
  postApiInvoiceDeleteHandler,
  postApiInvoiceDeletecategoryHandler,
  getApiInvoiceDetailsHandler,
  postApiInvoiceNewHandler,
  postApiInvoiceNewcategoryHandler,
  getApiInvoicePdfHandler,
  postApiInvoiceSendtoaccountantHandler,
  postApiInvoiceSendtoclientHandler,
  getApiInvoiceStatusHandler,
  postApiInvoiceUpdateHandler,
  postApiInvoiceUpdatecategoryHandler,
  getApiInvoiceUriHandler,
  getApiOrderAllHandler,
  postApiOrderChangeshippingdetailsHandler,
  postApiOrderChangestatusHandler,
  postApiOrderDeleteHandler,
  getApiOrderDetailsHandler,
  postApiOrderNewHandler,
  getApiPaymentSupportedHandler,
  getApiPaymentlinkAllHandler,
  postApiPaymentlinkDeleteHandler,
  postApiPaymentlinkNewHandler,
  getApiPaymentlinkUriHandler,
  getApiProductAllHandler,
  postApiProductDeleteHandler,
  getApiProductDetailsHandler,
  postApiProductNewHandler,
  postApiProductUpdateHandler,
  getApiTaxAllHandler,
  postApiTaxDeleteHandler,
  postApiTaxNewHandler,
  postApiTaxUpdateHandler,
  getApiWorktypeAllHandler,
  postApiWorktypeDeleteHandler,
  getApiWorktypeDetailsHandler,
  postApiWorktypeNewHandler,
  getApiWorktypeSearchHandler,
  postApiWorktypeUpdateHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/client/all',
    getApiClientAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client/candelete',
    getApiClientCandeleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/delete',
    postApiClientDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client/details',
    getApiClientDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/new',
    postApiClientNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/update',
    postApiClientUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/estimation/all',
    getApiEstimationAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/changestatus',
    postApiEstimationChangestatusHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/convert',
    postApiEstimationConvertHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/delete',
    postApiEstimationDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/estimation/details',
    getApiEstimationDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/new',
    postApiEstimationNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/sendtoclient',
    postApiEstimationSendtoclientHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/estimation/status',
    getApiEstimationStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/estimation/update',
    postApiEstimationUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/estimation/uri',
    getApiEstimationUriHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/general/countries',
    getApiGeneralCountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/general/currencies',
    getApiGeneralCurrenciesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/general/dateformats',
    getApiGeneralDateformatsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/general/uilanguages',
    getApiGeneralUilanguagesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/all',
    getApiInvoiceAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/allcategories',
    getApiInvoiceAllcategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/changestatus',
    postApiInvoiceChangestatusHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/delete',
    postApiInvoiceDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/deletecategory',
    postApiInvoiceDeletecategoryHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/details',
    getApiInvoiceDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/new',
    postApiInvoiceNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/newcategory',
    postApiInvoiceNewcategoryHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/pdf',
    getApiInvoicePdfHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/sendtoaccountant',
    postApiInvoiceSendtoaccountantHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/sendtoclient',
    postApiInvoiceSendtoclientHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/status',
    getApiInvoiceStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/update',
    postApiInvoiceUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoice/updatecategory',
    postApiInvoiceUpdatecategoryHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoice/uri',
    getApiInvoiceUriHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/order/all',
    getApiOrderAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/order/changeshippingdetails',
    postApiOrderChangeshippingdetailsHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/order/changestatus',
    postApiOrderChangestatusHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/order/delete',
    postApiOrderDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/order/details',
    getApiOrderDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/order/new',
    postApiOrderNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment/supported',
    getApiPaymentSupportedHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/paymentlink/all',
    getApiPaymentlinkAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/paymentlink/delete',
    postApiPaymentlinkDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/paymentlink/new',
    postApiPaymentlinkNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/paymentlink/uri',
    getApiPaymentlinkUriHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/product/all',
    getApiProductAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/product/delete',
    postApiProductDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/product/details',
    getApiProductDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/product/new',
    postApiProductNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/product/update',
    postApiProductUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tax/all',
    getApiTaxAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tax/delete',
    postApiTaxDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tax/new',
    postApiTaxNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tax/update',
    postApiTaxUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/worktype/all',
    getApiWorktypeAllHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/worktype/delete',
    postApiWorktypeDeleteHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/worktype/details',
    getApiWorktypeDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/worktype/new',
    postApiWorktypeNewHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/worktype/search',
    getApiWorktypeSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/worktype/update',
    postApiWorktypeUpdateHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
