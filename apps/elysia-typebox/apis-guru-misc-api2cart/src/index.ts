import { Elysia } from 'elysia'
import { accountCartAddJson } from './modules/accountCartAddJson'
import { accountCartListJson } from './modules/accountCartListJson'
import { accountConfigUpdateJson } from './modules/accountConfigUpdateJson'
import { accountFailedWebhooksJson } from './modules/accountFailedWebhooksJson'
import { accountSupportedPlatformsJson } from './modules/accountSupportedPlatformsJson'
import { attributeAddJson } from './modules/attributeAddJson'
import { attributeAssignGroupJson } from './modules/attributeAssignGroupJson'
import { attributeAssignSetJson } from './modules/attributeAssignSetJson'
import { attributeAttributesetListJson } from './modules/attributeAttributesetListJson'
import { attributeCountJson } from './modules/attributeCountJson'
import { attributeDeleteJson } from './modules/attributeDeleteJson'
import { attributeGroupListJson } from './modules/attributeGroupListJson'
import { attributeInfoJson } from './modules/attributeInfoJson'
import { attributeListJson } from './modules/attributeListJson'
import { attributeTypeListJson } from './modules/attributeTypeListJson'
import { attributeUnassignGroupJson } from './modules/attributeUnassignGroupJson'
import { attributeUnassignSetJson } from './modules/attributeUnassignSetJson'
import { attributeUpdateJson } from './modules/attributeUpdateJson'
import { basketInfoJson } from './modules/basketInfoJson'
import { basketItemAddJson } from './modules/basketItemAddJson'
import { basketLiveShippingServiceCreateJson } from './modules/basketLiveShippingServiceCreateJson'
import { basketLiveShippingServiceDeleteJson } from './modules/basketLiveShippingServiceDeleteJson'
import { basketLiveShippingServiceListJson } from './modules/basketLiveShippingServiceListJson'
import { bridgeDeleteJson } from './modules/bridgeDeleteJson'
import { bridgeDownloadFile } from './modules/bridgeDownloadFile'
import { bridgeUpdateJson } from './modules/bridgeUpdateJson'
import { cartBridgeJson } from './modules/cartBridgeJson'
import { cartCatalogPriceRulesCountJson } from './modules/cartCatalogPriceRulesCountJson'
import { cartCatalogPriceRulesListJson } from './modules/cartCatalogPriceRulesListJson'
import { cartClearCacheJson } from './modules/cartClearCacheJson'
import { cartConfigJson } from './modules/cartConfigJson'
import { cartConfigUpdateJson } from './modules/cartConfigUpdateJson'
import { cartCouponAddJson } from './modules/cartCouponAddJson'
import { cartCouponConditionAddJson } from './modules/cartCouponConditionAddJson'
import { cartCouponCountJson } from './modules/cartCouponCountJson'
import { cartCouponDeleteJson } from './modules/cartCouponDeleteJson'
import { cartCouponListJson } from './modules/cartCouponListJson'
import { cartCreateJson } from './modules/cartCreateJson'
import { cartDeleteJson } from './modules/cartDeleteJson'
import { cartDisconnectJson } from './modules/cartDisconnectJson'
import { cartGiftcardAddJson } from './modules/cartGiftcardAddJson'
import { cartGiftcardCountJson } from './modules/cartGiftcardCountJson'
import { cartGiftcardListJson } from './modules/cartGiftcardListJson'
import { cartInfoJson } from './modules/cartInfoJson'
import { cartListJson } from './modules/cartListJson'
import { cartMetaDataListJson } from './modules/cartMetaDataListJson'
import { cartMetaDataSetJson } from './modules/cartMetaDataSetJson'
import { cartMetaDataUnsetJson } from './modules/cartMetaDataUnsetJson'
import { cartMethodsJson } from './modules/cartMethodsJson'
import { cartPluginListJson } from './modules/cartPluginListJson'
import { cartScriptAddJson } from './modules/cartScriptAddJson'
import { cartScriptDeleteJson } from './modules/cartScriptDeleteJson'
import { cartScriptListJson } from './modules/cartScriptListJson'
import { cartShippingZonesListJson } from './modules/cartShippingZonesListJson'
import { cartValidateJson } from './modules/cartValidateJson'
import { categoryAddJson } from './modules/categoryAddJson'
import { categoryAssignJson } from './modules/categoryAssignJson'
import { categoryCountJson } from './modules/categoryCountJson'
import { categoryDeleteJson } from './modules/categoryDeleteJson'
import { categoryFindJson } from './modules/categoryFindJson'
import { categoryImageAddJson } from './modules/categoryImageAddJson'
import { categoryImageDeleteJson } from './modules/categoryImageDeleteJson'
import { categoryInfoJson } from './modules/categoryInfoJson'
import { categoryListJson } from './modules/categoryListJson'
import { categoryUnassignJson } from './modules/categoryUnassignJson'
import { categoryUpdateJson } from './modules/categoryUpdateJson'
import { customerAddJson } from './modules/customerAddJson'
import { customerAttributeListJson } from './modules/customerAttributeListJson'
import { customerCountJson } from './modules/customerCountJson'
import { customerFindJson } from './modules/customerFindJson'
import { customerGroupAddJson } from './modules/customerGroupAddJson'
import { customerGroupListJson } from './modules/customerGroupListJson'
import { customerInfoJson } from './modules/customerInfoJson'
import { customerListJson } from './modules/customerListJson'
import { customerUpdateJson } from './modules/customerUpdateJson'
import { orderAbandonedListJson } from './modules/orderAbandonedListJson'
import { orderAddJson } from './modules/orderAddJson'
import { orderCountJson } from './modules/orderCountJson'
import { orderFinancialStatusListJson } from './modules/orderFinancialStatusListJson'
import { orderFindJson } from './modules/orderFindJson'
import { orderFulfillmentStatusListJson } from './modules/orderFulfillmentStatusListJson'
import { orderInfoJson } from './modules/orderInfoJson'
import { orderListJson } from './modules/orderListJson'
import { orderPreestimateShippingListJson } from './modules/orderPreestimateShippingListJson'
import { orderRefundAddJson } from './modules/orderRefundAddJson'
import { orderShipmentAddJson } from './modules/orderShipmentAddJson'
import { orderShipmentDeleteJson } from './modules/orderShipmentDeleteJson'
import { orderShipmentInfoJson } from './modules/orderShipmentInfoJson'
import { orderShipmentListJson } from './modules/orderShipmentListJson'
import { orderShipmentTrackingAddJson } from './modules/orderShipmentTrackingAddJson'
import { orderShipmentUpdateJson } from './modules/orderShipmentUpdateJson'
import { orderStatusListJson } from './modules/orderStatusListJson'
import { orderTransactionListJson } from './modules/orderTransactionListJson'
import { orderUpdateJson } from './modules/orderUpdateJson'
import { productAddJson } from './modules/productAddJson'
import { productAttributeListJson } from './modules/productAttributeListJson'
import { productAttributeValueSetJson } from './modules/productAttributeValueSetJson'
import { productAttributeValueUnsetJson } from './modules/productAttributeValueUnsetJson'
import { productBrandListJson } from './modules/productBrandListJson'
import { productChildItemFindJson } from './modules/productChildItemFindJson'
import { productChildItemInfoJson } from './modules/productChildItemInfoJson'
import { productChildItemListJson } from './modules/productChildItemListJson'
import { productCountJson } from './modules/productCountJson'
import { productCurrencyAddJson } from './modules/productCurrencyAddJson'
import { productCurrencyListJson } from './modules/productCurrencyListJson'
import { productDeleteJson } from './modules/productDeleteJson'
import { productFieldsJson } from './modules/productFieldsJson'
import { productFindJson } from './modules/productFindJson'
import { productImageAddJson } from './modules/productImageAddJson'
import { productImageDeleteJson } from './modules/productImageDeleteJson'
import { productImageUpdateJson } from './modules/productImageUpdateJson'
import { productInfoJson } from './modules/productInfoJson'
import { productListJson } from './modules/productListJson'
import { productManufacturerAddJson } from './modules/productManufacturerAddJson'
import { productOptionAddJson } from './modules/productOptionAddJson'
import { productOptionAssignJson } from './modules/productOptionAssignJson'
import { productOptionListJson } from './modules/productOptionListJson'
import { productOptionValueAddJson } from './modules/productOptionValueAddJson'
import { productOptionValueAssignJson } from './modules/productOptionValueAssignJson'
import { productOptionValueUpdateJson } from './modules/productOptionValueUpdateJson'
import { productPriceAddJson } from './modules/productPriceAddJson'
import { productPriceDeleteJson } from './modules/productPriceDeleteJson'
import { productPriceUpdateJson } from './modules/productPriceUpdateJson'
import { productReviewListJson } from './modules/productReviewListJson'
import { productStoreAssignJson } from './modules/productStoreAssignJson'
import { productTaxAddJson } from './modules/productTaxAddJson'
import { productUpdateJson } from './modules/productUpdateJson'
import { productVariantAddJson } from './modules/productVariantAddJson'
import { productVariantCountJson } from './modules/productVariantCountJson'
import { productVariantDeleteJson } from './modules/productVariantDeleteJson'
import { productVariantImageAddJson } from './modules/productVariantImageAddJson'
import { productVariantImageDeleteJson } from './modules/productVariantImageDeleteJson'
import { productVariantInfoJson } from './modules/productVariantInfoJson'
import { productVariantListJson } from './modules/productVariantListJson'
import { productVariantPriceAddJson } from './modules/productVariantPriceAddJson'
import { productVariantPriceDeleteJson } from './modules/productVariantPriceDeleteJson'
import { productVariantPriceUpdateJson } from './modules/productVariantPriceUpdateJson'
import { productVariantUpdateJson } from './modules/productVariantUpdateJson'
import { subscriberListJson } from './modules/subscriberListJson'
import { taxClassInfoJson } from './modules/taxClassInfoJson'
import { webhookCountJson } from './modules/webhookCountJson'
import { webhookCreateJson } from './modules/webhookCreateJson'
import { webhookDeleteJson } from './modules/webhookDeleteJson'
import { webhookEventsJson } from './modules/webhookEventsJson'
import { webhookListJson } from './modules/webhookListJson'
import { webhookUpdateJson } from './modules/webhookUpdateJson'

export const app = new Elysia()
  .use(accountCartAddJson)
  .use(accountCartListJson)
  .use(accountConfigUpdateJson)
  .use(accountFailedWebhooksJson)
  .use(accountSupportedPlatformsJson)
  .use(attributeAddJson)
  .use(attributeAssignGroupJson)
  .use(attributeAssignSetJson)
  .use(attributeAttributesetListJson)
  .use(attributeCountJson)
  .use(attributeDeleteJson)
  .use(attributeGroupListJson)
  .use(attributeInfoJson)
  .use(attributeListJson)
  .use(attributeTypeListJson)
  .use(attributeUnassignGroupJson)
  .use(attributeUnassignSetJson)
  .use(attributeUpdateJson)
  .use(basketInfoJson)
  .use(basketItemAddJson)
  .use(basketLiveShippingServiceCreateJson)
  .use(basketLiveShippingServiceDeleteJson)
  .use(basketLiveShippingServiceListJson)
  .use(bridgeDeleteJson)
  .use(bridgeDownloadFile)
  .use(bridgeUpdateJson)
  .use(cartBridgeJson)
  .use(cartCatalogPriceRulesCountJson)
  .use(cartCatalogPriceRulesListJson)
  .use(cartClearCacheJson)
  .use(cartConfigJson)
  .use(cartConfigUpdateJson)
  .use(cartCouponAddJson)
  .use(cartCouponConditionAddJson)
  .use(cartCouponCountJson)
  .use(cartCouponDeleteJson)
  .use(cartCouponListJson)
  .use(cartCreateJson)
  .use(cartDeleteJson)
  .use(cartDisconnectJson)
  .use(cartGiftcardAddJson)
  .use(cartGiftcardCountJson)
  .use(cartGiftcardListJson)
  .use(cartInfoJson)
  .use(cartListJson)
  .use(cartMetaDataListJson)
  .use(cartMetaDataSetJson)
  .use(cartMetaDataUnsetJson)
  .use(cartMethodsJson)
  .use(cartPluginListJson)
  .use(cartScriptAddJson)
  .use(cartScriptDeleteJson)
  .use(cartScriptListJson)
  .use(cartShippingZonesListJson)
  .use(cartValidateJson)
  .use(categoryAddJson)
  .use(categoryAssignJson)
  .use(categoryCountJson)
  .use(categoryDeleteJson)
  .use(categoryFindJson)
  .use(categoryImageAddJson)
  .use(categoryImageDeleteJson)
  .use(categoryInfoJson)
  .use(categoryListJson)
  .use(categoryUnassignJson)
  .use(categoryUpdateJson)
  .use(customerAddJson)
  .use(customerAttributeListJson)
  .use(customerCountJson)
  .use(customerFindJson)
  .use(customerGroupAddJson)
  .use(customerGroupListJson)
  .use(customerInfoJson)
  .use(customerListJson)
  .use(customerUpdateJson)
  .use(orderAbandonedListJson)
  .use(orderAddJson)
  .use(orderCountJson)
  .use(orderFinancialStatusListJson)
  .use(orderFindJson)
  .use(orderFulfillmentStatusListJson)
  .use(orderInfoJson)
  .use(orderListJson)
  .use(orderPreestimateShippingListJson)
  .use(orderRefundAddJson)
  .use(orderShipmentAddJson)
  .use(orderShipmentDeleteJson)
  .use(orderShipmentInfoJson)
  .use(orderShipmentListJson)
  .use(orderShipmentTrackingAddJson)
  .use(orderShipmentUpdateJson)
  .use(orderStatusListJson)
  .use(orderTransactionListJson)
  .use(orderUpdateJson)
  .use(productAddJson)
  .use(productAttributeListJson)
  .use(productAttributeValueSetJson)
  .use(productAttributeValueUnsetJson)
  .use(productBrandListJson)
  .use(productChildItemFindJson)
  .use(productChildItemInfoJson)
  .use(productChildItemListJson)
  .use(productCountJson)
  .use(productCurrencyAddJson)
  .use(productCurrencyListJson)
  .use(productDeleteJson)
  .use(productFieldsJson)
  .use(productFindJson)
  .use(productImageAddJson)
  .use(productImageDeleteJson)
  .use(productImageUpdateJson)
  .use(productInfoJson)
  .use(productListJson)
  .use(productManufacturerAddJson)
  .use(productOptionAddJson)
  .use(productOptionAssignJson)
  .use(productOptionListJson)
  .use(productOptionValueAddJson)
  .use(productOptionValueAssignJson)
  .use(productOptionValueUpdateJson)
  .use(productPriceAddJson)
  .use(productPriceDeleteJson)
  .use(productPriceUpdateJson)
  .use(productReviewListJson)
  .use(productStoreAssignJson)
  .use(productTaxAddJson)
  .use(productUpdateJson)
  .use(productVariantAddJson)
  .use(productVariantCountJson)
  .use(productVariantDeleteJson)
  .use(productVariantImageAddJson)
  .use(productVariantImageDeleteJson)
  .use(productVariantInfoJson)
  .use(productVariantListJson)
  .use(productVariantPriceAddJson)
  .use(productVariantPriceDeleteJson)
  .use(productVariantPriceUpdateJson)
  .use(productVariantUpdateJson)
  .use(subscriberListJson)
  .use(taxClassInfoJson)
  .use(webhookCountJson)
  .use(webhookCreateJson)
  .use(webhookDeleteJson)
  .use(webhookEventsJson)
  .use(webhookListJson)
  .use(webhookUpdateJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
