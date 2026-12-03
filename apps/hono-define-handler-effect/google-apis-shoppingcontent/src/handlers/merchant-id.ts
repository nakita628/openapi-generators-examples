import { Hono } from 'hono'
import {
  getMerchantIdAccountsHandler,
  postMerchantIdAccountsHandler,
  getMerchantIdAccountsAccountIdHandler,
  putMerchantIdAccountsAccountIdHandler,
  deleteMerchantIdAccountsAccountIdHandler,
  postMerchantIdAccountsAccountIdClaimwebsiteHandler,
  postMerchantIdAccountsAccountIdLinkHandler,
  getMerchantIdAccountstatusesHandler,
  getMerchantIdAccountstatusesAccountIdHandler,
  getMerchantIdAccounttaxHandler,
  getMerchantIdAccounttaxAccountIdHandler,
  putMerchantIdAccounttaxAccountIdHandler,
  getMerchantIdDatafeedsHandler,
  postMerchantIdDatafeedsHandler,
  getMerchantIdDatafeedsDatafeedIdHandler,
  putMerchantIdDatafeedsDatafeedIdHandler,
  deleteMerchantIdDatafeedsDatafeedIdHandler,
  postMerchantIdDatafeedsDatafeedIdFetchNowHandler,
  getMerchantIdDatafeedstatusesHandler,
  getMerchantIdDatafeedstatusesDatafeedIdHandler,
  getMerchantIdLiasettingsHandler,
  getMerchantIdLiasettingsAccountIdHandler,
  putMerchantIdLiasettingsAccountIdHandler,
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler,
  postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler,
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler,
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler,
  postMerchantIdLiasettingsAccountIdSetposdataproviderHandler,
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler,
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler,
  getMerchantIdOrderreportsDisbursementsHandler,
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler,
  getMerchantIdOrderreturnsHandler,
  getMerchantIdOrderreturnsReturnIdHandler,
  getMerchantIdOrdersHandler,
  getMerchantIdOrdersOrderIdHandler,
  postMerchantIdOrdersOrderIdAcknowledgeHandler,
  postMerchantIdOrdersOrderIdCancelHandler,
  postMerchantIdOrdersOrderIdCancelLineItemHandler,
  postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler,
  postMerchantIdOrdersOrderIdRefundHandler,
  postMerchantIdOrdersOrderIdRejectReturnLineItemHandler,
  postMerchantIdOrdersOrderIdReturnLineItemHandler,
  postMerchantIdOrdersOrderIdReturnRefundLineItemHandler,
  postMerchantIdOrdersOrderIdSetLineItemMetadataHandler,
  postMerchantIdOrdersOrderIdShipLineItemsHandler,
  postMerchantIdOrdersOrderIdTestreturnHandler,
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler,
  postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler,
  postMerchantIdOrdersOrderIdUpdateShipmentHandler,
  getMerchantIdOrdersbymerchantidMerchantOrderIdHandler,
  postMerchantIdPosTargetMerchantIdInventoryHandler,
  postMerchantIdPosTargetMerchantIdSaleHandler,
  getMerchantIdPosTargetMerchantIdStoreHandler,
  postMerchantIdPosTargetMerchantIdStoreHandler,
  getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler,
  deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler,
  getMerchantIdProductsHandler,
  postMerchantIdProductsHandler,
  getMerchantIdProductsProductIdHandler,
  deleteMerchantIdProductsProductIdHandler,
  getMerchantIdProductstatusesHandler,
  getMerchantIdProductstatusesProductIdHandler,
  getMerchantIdShippingsettingsHandler,
  getMerchantIdShippingsettingsAccountIdHandler,
  putMerchantIdShippingsettingsAccountIdHandler,
  getMerchantIdSupportedCarriersHandler,
  getMerchantIdSupportedHolidaysHandler,
  getMerchantIdSupportedPickupServicesHandler,
  postMerchantIdTestordersHandler,
  postMerchantIdTestordersOrderIdAdvanceHandler,
  postMerchantIdTestordersOrderIdCancelByCustomerHandler,
  getMerchantIdTestordertemplatesTemplateNameHandler,
} from '../routes'

export const merchantIdHandler = new Hono()
  .get(
    '/:merchantId/accounts',
    getMerchantIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/accounts',
    postMerchantIdAccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/accounts/:accountId',
    getMerchantIdAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/accounts/:accountId',
    putMerchantIdAccountsAccountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/accounts/:accountId',
    deleteMerchantIdAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/accounts/:accountId/claimwebsite',
    postMerchantIdAccountsAccountIdClaimwebsiteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/accounts/:accountId/link',
    postMerchantIdAccountsAccountIdLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/accountstatuses',
    getMerchantIdAccountstatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/accountstatuses/:accountId',
    getMerchantIdAccountstatusesAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/accounttax',
    getMerchantIdAccounttaxHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/accounttax/:accountId',
    getMerchantIdAccounttaxAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/accounttax/:accountId',
    putMerchantIdAccounttaxAccountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/datafeeds',
    getMerchantIdDatafeedsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/datafeeds',
    postMerchantIdDatafeedsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/datafeeds/:datafeedId',
    getMerchantIdDatafeedsDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/datafeeds/:datafeedId',
    putMerchantIdDatafeedsDatafeedIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/datafeeds/:datafeedId',
    deleteMerchantIdDatafeedsDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/datafeeds/:datafeedId/fetchNow',
    postMerchantIdDatafeedsDatafeedIdFetchNowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/datafeedstatuses',
    getMerchantIdDatafeedstatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/datafeedstatuses/:datafeedId',
    getMerchantIdDatafeedstatusesDatafeedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/liasettings',
    getMerchantIdLiasettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/liasettings/:accountId',
    getMerchantIdLiasettingsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/liasettings/:accountId',
    putMerchantIdLiasettingsAccountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/liasettings/:accountId/accessiblegmbaccounts',
    getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/liasettings/:accountId/requestgmbaccess',
    postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/liasettings/:accountId/requestinventoryverification/:country',
    postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/liasettings/:accountId/setinventoryverificationcontact',
    postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/liasettings/:accountId/setposdataprovider',
    postMerchantIdLiasettingsAccountIdSetposdataproviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orderinvoices/:orderId/createChargeInvoice',
    postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/orderinvoices/:orderId/createRefundInvoice',
    postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:merchantId/orderreports/disbursements',
    getMerchantIdOrderreportsDisbursementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/orderreports/disbursements/:disbursementId/transactions',
    getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:merchantId/orderreturns',
    getMerchantIdOrderreturnsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/orderreturns/:returnId',
    getMerchantIdOrderreturnsReturnIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/orders',
    getMerchantIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/orders/:orderId',
    getMerchantIdOrdersOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/acknowledge',
    postMerchantIdOrdersOrderIdAcknowledgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/cancel',
    postMerchantIdOrdersOrderIdCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/cancelLineItem',
    postMerchantIdOrdersOrderIdCancelLineItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/inStoreRefundLineItem',
    postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/orders/:orderId/refund',
    postMerchantIdOrdersOrderIdRefundHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/rejectReturnLineItem',
    postMerchantIdOrdersOrderIdRejectReturnLineItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/returnLineItem',
    postMerchantIdOrdersOrderIdReturnLineItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/returnRefundLineItem',
    postMerchantIdOrdersOrderIdReturnRefundLineItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/setLineItemMetadata',
    postMerchantIdOrdersOrderIdSetLineItemMetadataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/shipLineItems',
    postMerchantIdOrdersOrderIdShipLineItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/testreturn',
    postMerchantIdOrdersOrderIdTestreturnHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/updateLineItemShippingDetails',
    postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/orders/:orderId/updateMerchantOrderId',
    postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/orders/:orderId/updateShipment',
    postMerchantIdOrdersOrderIdUpdateShipmentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/ordersbymerchantid/:merchantOrderId',
    getMerchantIdOrdersbymerchantidMerchantOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/inventory',
    postMerchantIdPosTargetMerchantIdInventoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/sale',
    postMerchantIdPosTargetMerchantIdSaleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/pos/:targetMerchantId/store',
    getMerchantIdPosTargetMerchantIdStoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/store',
    postMerchantIdPosTargetMerchantIdStoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/pos/:targetMerchantId/store/:storeCode',
    getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/pos/:targetMerchantId/store/:storeCode',
    deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/products',
    getMerchantIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/products',
    postMerchantIdProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/products/:productId',
    getMerchantIdProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/products/:productId',
    deleteMerchantIdProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/productstatuses',
    getMerchantIdProductstatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/productstatuses/:productId',
    getMerchantIdProductstatusesProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/shippingsettings',
    getMerchantIdShippingsettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/shippingsettings/:accountId',
    getMerchantIdShippingsettingsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/shippingsettings/:accountId',
    putMerchantIdShippingsettingsAccountIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/supportedCarriers',
    getMerchantIdSupportedCarriersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/supportedHolidays',
    getMerchantIdSupportedHolidaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/supportedPickupServices',
    getMerchantIdSupportedPickupServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/testorders',
    postMerchantIdTestordersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/testorders/:orderId/advance',
    postMerchantIdTestordersOrderIdAdvanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/testorders/:orderId/cancelByCustomer',
    postMerchantIdTestordersOrderIdCancelByCustomerHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/testordertemplates/:templateName',
    getMerchantIdTestordertemplatesTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
