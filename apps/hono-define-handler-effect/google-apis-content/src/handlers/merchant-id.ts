import { Hono } from 'hono'
import {
  getMerchantIdAccountsHandler,
  postMerchantIdAccountsHandler,
  getMerchantIdAccountsAccountIdHandler,
  putMerchantIdAccountsAccountIdHandler,
  deleteMerchantIdAccountsAccountIdHandler,
  postMerchantIdAccountsAccountIdClaimwebsiteHandler,
  postMerchantIdAccountsAccountIdLinkHandler,
  getMerchantIdAccountsAccountIdListlinksHandler,
  postMerchantIdAccountsAccountIdRequestphoneverificationHandler,
  postMerchantIdAccountsAccountIdUpdatelabelsHandler,
  postMerchantIdAccountsAccountIdVerifyphonenumberHandler,
  getMerchantIdAccountstatusesHandler,
  getMerchantIdAccountstatusesAccountIdHandler,
  getMerchantIdAccounttaxHandler,
  getMerchantIdAccounttaxAccountIdHandler,
  putMerchantIdAccounttaxAccountIdHandler,
  getMerchantIdBuyongoogleprogramsRegionCodeHandler,
  patchMerchantIdBuyongoogleprogramsRegionCodeHandler,
  postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler,
  postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler,
  postMerchantIdBuyongoogleprogramsRegionCodePauseHandler,
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler,
  getMerchantIdCollectionsHandler,
  postMerchantIdCollectionsHandler,
  getMerchantIdCollectionsCollectionIdHandler,
  deleteMerchantIdCollectionsCollectionIdHandler,
  getMerchantIdCollectionstatusesHandler,
  getMerchantIdCollectionstatusesCollectionIdHandler,
  getMerchantIdConversionsourcesHandler,
  postMerchantIdConversionsourcesHandler,
  getMerchantIdConversionsourcesConversionSourceIdHandler,
  deleteMerchantIdConversionsourcesConversionSourceIdHandler,
  patchMerchantIdConversionsourcesConversionSourceIdHandler,
  postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler,
  getMerchantIdDatafeedsHandler,
  postMerchantIdDatafeedsHandler,
  getMerchantIdDatafeedsDatafeedIdHandler,
  putMerchantIdDatafeedsDatafeedIdHandler,
  deleteMerchantIdDatafeedsDatafeedIdHandler,
  postMerchantIdDatafeedsDatafeedIdFetchNowHandler,
  getMerchantIdDatafeedstatusesHandler,
  getMerchantIdDatafeedstatusesDatafeedIdHandler,
  getMerchantIdFreelistingsprogramHandler,
  postMerchantIdFreelistingsprogramRequestreviewHandler,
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
  postMerchantIdOrderreturnsCreateOrderReturnHandler,
  getMerchantIdOrderreturnsReturnIdHandler,
  postMerchantIdOrderreturnsReturnIdAcknowledgeHandler,
  postMerchantIdOrderreturnsReturnIdLabelsHandler,
  postMerchantIdOrderreturnsReturnIdProcessHandler,
  getMerchantIdOrdersHandler,
  getMerchantIdOrdersOrderIdHandler,
  postMerchantIdOrdersOrderIdAcknowledgeHandler,
  postMerchantIdOrdersOrderIdCancelHandler,
  postMerchantIdOrdersOrderIdCancelLineItemHandler,
  postMerchantIdOrdersOrderIdCaptureOrderHandler,
  postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler,
  postMerchantIdOrdersOrderIdRefunditemHandler,
  postMerchantIdOrdersOrderIdRefundorderHandler,
  postMerchantIdOrdersOrderIdRejectReturnLineItemHandler,
  postMerchantIdOrdersOrderIdReturnRefundLineItemHandler,
  postMerchantIdOrdersOrderIdSetLineItemMetadataHandler,
  postMerchantIdOrdersOrderIdShipLineItemsHandler,
  postMerchantIdOrdersOrderIdTestreturnHandler,
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler,
  postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler,
  postMerchantIdOrdersOrderIdUpdateShipmentHandler,
  getMerchantIdOrdersbymerchantidMerchantOrderIdHandler,
  postMerchantIdOrdertrackingsignalsHandler,
  postMerchantIdPosTargetMerchantIdInventoryHandler,
  postMerchantIdPosTargetMerchantIdSaleHandler,
  getMerchantIdPosTargetMerchantIdStoreHandler,
  postMerchantIdPosTargetMerchantIdStoreHandler,
  getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler,
  deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler,
  postMerchantIdProductdeliverytimeHandler,
  getMerchantIdProductdeliverytimeProductIdHandler,
  deleteMerchantIdProductdeliverytimeProductIdHandler,
  getMerchantIdProductsHandler,
  postMerchantIdProductsHandler,
  getMerchantIdProductsProductIdHandler,
  deleteMerchantIdProductsProductIdHandler,
  patchMerchantIdProductsProductIdHandler,
  postMerchantIdProductsProductIdLocalinventoryHandler,
  postMerchantIdProductsProductIdRegionalinventoryHandler,
  getMerchantIdProductstatusesHandler,
  getMerchantIdProductstatusesProductIdHandler,
  getMerchantIdProductstatusesProductIdRepricingreportsHandler,
  postMerchantIdPromotionsHandler,
  getMerchantIdPromotionsIdHandler,
  getMerchantIdPubsubnotificationsettingsHandler,
  putMerchantIdPubsubnotificationsettingsHandler,
  getMerchantIdQuotasHandler,
  getMerchantIdRecommendationsGenerateHandler,
  postMerchantIdRecommendationsReportInteractionHandler,
  getMerchantIdRegionsHandler,
  postMerchantIdRegionsHandler,
  getMerchantIdRegionsRegionIdHandler,
  deleteMerchantIdRegionsRegionIdHandler,
  patchMerchantIdRegionsRegionIdHandler,
  postMerchantIdReportsSearchHandler,
  getMerchantIdRepricingrulesHandler,
  postMerchantIdRepricingrulesHandler,
  getMerchantIdRepricingrulesRuleIdHandler,
  deleteMerchantIdRepricingrulesRuleIdHandler,
  patchMerchantIdRepricingrulesRuleIdHandler,
  getMerchantIdRepricingrulesRuleIdRepricingreportsHandler,
  getMerchantIdReturnaddressHandler,
  postMerchantIdReturnaddressHandler,
  getMerchantIdReturnaddressReturnAddressIdHandler,
  deleteMerchantIdReturnaddressReturnAddressIdHandler,
  getMerchantIdReturnpolicyHandler,
  postMerchantIdReturnpolicyHandler,
  getMerchantIdReturnpolicyReturnPolicyIdHandler,
  deleteMerchantIdReturnpolicyReturnPolicyIdHandler,
  getMerchantIdReturnpolicyonlineHandler,
  postMerchantIdReturnpolicyonlineHandler,
  getMerchantIdReturnpolicyonlineReturnPolicyIdHandler,
  deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler,
  patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler,
  getMerchantIdSettlementreportsHandler,
  getMerchantIdSettlementreportsSettlementIdHandler,
  getMerchantIdSettlementreportsSettlementIdTransactionsHandler,
  getMerchantIdShippingsettingsHandler,
  getMerchantIdShippingsettingsAccountIdHandler,
  putMerchantIdShippingsettingsAccountIdHandler,
  getMerchantIdShoppingadsprogramHandler,
  postMerchantIdShoppingadsprogramRequestreviewHandler,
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
    '/:merchantId/accounts/:accountId/listlinks',
    getMerchantIdAccountsAccountIdListlinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/accounts/:accountId/requestphoneverification',
    postMerchantIdAccountsAccountIdRequestphoneverificationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/accounts/:accountId/updatelabels',
    postMerchantIdAccountsAccountIdUpdatelabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/accounts/:accountId/verifyphonenumber',
    postMerchantIdAccountsAccountIdVerifyphonenumberHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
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
    '/:merchantId/buyongoogleprograms/:regionCode',
    getMerchantIdBuyongoogleprogramsRegionCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:merchantId/buyongoogleprograms/:regionCode',
    patchMerchantIdBuyongoogleprogramsRegionCodeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/buyongoogleprograms/:regionCode/activate',
    postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/buyongoogleprograms/:regionCode/onboard',
    postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/buyongoogleprograms/:regionCode/pause',
    postMerchantIdBuyongoogleprogramsRegionCodePauseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/buyongoogleprograms/:regionCode/requestreview',
    postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:merchantId/collections',
    getMerchantIdCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/collections',
    postMerchantIdCollectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/collections/:collectionId',
    getMerchantIdCollectionsCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/collections/:collectionId',
    deleteMerchantIdCollectionsCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/collectionstatuses',
    getMerchantIdCollectionstatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/collectionstatuses/:collectionId',
    getMerchantIdCollectionstatusesCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/conversionsources',
    getMerchantIdConversionsourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/conversionsources',
    postMerchantIdConversionsourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/conversionsources/:conversionSourceId',
    getMerchantIdConversionsourcesConversionSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/conversionsources/:conversionSourceId',
    deleteMerchantIdConversionsourcesConversionSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:merchantId/conversionsources/:conversionSourceId',
    patchMerchantIdConversionsourcesConversionSourceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/conversionsources/:conversionSourceId:undelete',
    postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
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
    '/:merchantId/freelistingsprogram',
    getMerchantIdFreelistingsprogramHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/freelistingsprogram/requestreview',
    postMerchantIdFreelistingsprogramRequestreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/:merchantId/orderreturns/createOrderReturn',
    postMerchantIdOrderreturnsCreateOrderReturnHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/orderreturns/:returnId',
    getMerchantIdOrderreturnsReturnIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orderreturns/:returnId/acknowledge',
    postMerchantIdOrderreturnsReturnIdAcknowledgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orderreturns/:returnId/labels',
    postMerchantIdOrderreturnsReturnIdLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orderreturns/:returnId/process',
    postMerchantIdOrderreturnsReturnIdProcessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/:merchantId/orders/:orderId/captureOrder',
    postMerchantIdOrdersOrderIdCaptureOrderHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/inStoreRefundLineItem',
    postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:merchantId/orders/:orderId/refunditem',
    postMerchantIdOrdersOrderIdRefunditemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/refundorder',
    postMerchantIdOrdersOrderIdRefundorderHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/orders/:orderId/rejectReturnLineItem',
    postMerchantIdOrdersOrderIdRejectReturnLineItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/:merchantId/ordertrackingsignals',
    postMerchantIdOrdertrackingsignalsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/:merchantId/productdeliverytime',
    postMerchantIdProductdeliverytimeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/productdeliverytime/:productId',
    getMerchantIdProductdeliverytimeProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/productdeliverytime/:productId',
    deleteMerchantIdProductdeliverytimeProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .patch(
    '/:merchantId/products/:productId',
    patchMerchantIdProductsProductIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/products/:productId/localinventory',
    postMerchantIdProductsProductIdLocalinventoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/products/:productId/regionalinventory',
    postMerchantIdProductsProductIdRegionalinventoryHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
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
    '/:merchantId/productstatuses/:productId/repricingreports',
    getMerchantIdProductstatusesProductIdRepricingreportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/promotions',
    postMerchantIdPromotionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/promotions/:id',
    getMerchantIdPromotionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/pubsubnotificationsettings',
    getMerchantIdPubsubnotificationsettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:merchantId/pubsubnotificationsettings',
    putMerchantIdPubsubnotificationsettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/quotas',
    getMerchantIdQuotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/recommendations/generate',
    getMerchantIdRecommendationsGenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/recommendations/reportInteraction',
    postMerchantIdRecommendationsReportInteractionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/regions',
    getMerchantIdRegionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/regions',
    postMerchantIdRegionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/regions/:regionId',
    getMerchantIdRegionsRegionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/regions/:regionId',
    deleteMerchantIdRegionsRegionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:merchantId/regions/:regionId',
    patchMerchantIdRegionsRegionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/reports/search',
    postMerchantIdReportsSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/repricingrules',
    getMerchantIdRepricingrulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/repricingrules',
    postMerchantIdRepricingrulesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/repricingrules/:ruleId',
    getMerchantIdRepricingrulesRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/repricingrules/:ruleId',
    deleteMerchantIdRepricingrulesRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:merchantId/repricingrules/:ruleId',
    patchMerchantIdRepricingrulesRuleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/repricingrules/:ruleId/repricingreports',
    getMerchantIdRepricingrulesRuleIdRepricingreportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnaddress',
    getMerchantIdReturnaddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/returnaddress',
    postMerchantIdReturnaddressHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnaddress/:returnAddressId',
    getMerchantIdReturnaddressReturnAddressIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/returnaddress/:returnAddressId',
    deleteMerchantIdReturnaddressReturnAddressIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnpolicy',
    getMerchantIdReturnpolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/returnpolicy',
    postMerchantIdReturnpolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnpolicy/:returnPolicyId',
    getMerchantIdReturnpolicyReturnPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/returnpolicy/:returnPolicyId',
    deleteMerchantIdReturnpolicyReturnPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnpolicyonline',
    getMerchantIdReturnpolicyonlineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/returnpolicyonline',
    postMerchantIdReturnpolicyonlineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/returnpolicyonline/:returnPolicyId',
    getMerchantIdReturnpolicyonlineReturnPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:merchantId/returnpolicyonline/:returnPolicyId',
    deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:merchantId/returnpolicyonline/:returnPolicyId',
    patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/settlementreports',
    getMerchantIdSettlementreportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/settlementreports/:settlementId',
    getMerchantIdSettlementreportsSettlementIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:merchantId/settlementreports/:settlementId/transactions',
    getMerchantIdSettlementreportsSettlementIdTransactionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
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
    '/:merchantId/shoppingadsprogram',
    getMerchantIdShoppingadsprogramHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:merchantId/shoppingadsprogram/requestreview',
    postMerchantIdShoppingadsprogramRequestreviewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
