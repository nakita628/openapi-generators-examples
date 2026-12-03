import { Hono } from 'hono'
import {
  postStoreCartsHandler,
  getStoreCartsIdHandler,
  postStoreCartsIdHandler,
  postStoreCartsIdCompleteHandler,
  postStoreCartsIdCustomerHandler,
  postStoreCartsIdGiftCardsHandler,
  deleteStoreCartsIdGiftCardsHandler,
  postStoreCartsIdLineItemsHandler,
  postStoreCartsIdLineItemsLineIdHandler,
  deleteStoreCartsIdLineItemsLineIdHandler,
  postStoreCartsIdPromotionsHandler,
  deleteStoreCartsIdPromotionsHandler,
  postStoreCartsIdShippingMethodsHandler,
  postStoreCartsIdStoreCreditsHandler,
  postStoreCartsIdTaxesHandler,
  getStoreCollectionsHandler,
  getStoreCollectionsIdHandler,
  getStoreCurrenciesHandler,
  getStoreCurrenciesCodeHandler,
  postStoreCustomersHandler,
  getStoreCustomersMeHandler,
  postStoreCustomersMeHandler,
  getStoreCustomersMeAddressesHandler,
  postStoreCustomersMeAddressesHandler,
  getStoreCustomersMeAddressesAddressIdHandler,
  postStoreCustomersMeAddressesAddressIdHandler,
  deleteStoreCustomersMeAddressesAddressIdHandler,
  getStoreGiftCardsIdOrCodeHandler,
  getStoreLocalesHandler,
  getStoreOrdersHandler,
  getStoreOrdersIdHandler,
  postStoreOrdersIdTransferAcceptHandler,
  postStoreOrdersIdTransferCancelHandler,
  postStoreOrdersIdTransferDeclineHandler,
  postStoreOrdersIdTransferRequestHandler,
  postStorePaymentCollectionsHandler,
  postStorePaymentCollectionsIdPaymentSessionsHandler,
  postStorePaymentCollectionsIdPaymentSessionsSessionIdHandler,
  getStorePaymentProvidersHandler,
  getStoreProductCategoriesHandler,
  getStoreProductCategoriesIdHandler,
  getStoreProductOptionsHandler,
  getStoreProductOptionsIdHandler,
  getStoreProductTagsHandler,
  getStoreProductTagsIdHandler,
  getStoreProductTypesHandler,
  getStoreProductTypesIdHandler,
  getStoreProductVariantsHandler,
  getStoreProductsHandler,
  getStoreProductsIdHandler,
  getStoreRegionsHandler,
  getStoreRegionsIdHandler,
  getStoreReturnReasonsHandler,
  getStoreReturnReasonsIdHandler,
  postStoreReturnsHandler,
  postStoreSearchHandler,
  getStoreShippingOptionsHandler,
  postStoreShippingOptionsIdCalculateHandler,
  getStoreStoreCreditAccountsHandler,
  postStoreStoreCreditAccountsClaimHandler,
  getStoreStoreCreditAccountsIdHandler,
} from '../routes'

export const storeHandler = new Hono()
  .post(
    '/store/carts',
    postStoreCartsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/carts/:id',
    getStoreCartsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id',
    postStoreCartsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/complete',
    postStoreCartsIdCompleteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/customer',
    postStoreCartsIdCustomerHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/gift-cards',
    postStoreCartsIdGiftCardsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/store/carts/:id/gift-cards',
    deleteStoreCartsIdGiftCardsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/line-items',
    postStoreCartsIdLineItemsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    postStoreCartsIdLineItemsLineIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    deleteStoreCartsIdLineItemsLineIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/promotions',
    postStoreCartsIdPromotionsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/store/carts/:id/promotions',
    deleteStoreCartsIdPromotionsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/shipping-methods',
    postStoreCartsIdShippingMethodsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/store-credits',
    postStoreCartsIdStoreCreditsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/carts/:id/taxes',
    postStoreCartsIdTaxesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/collections',
    getStoreCollectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/collections/:id',
    getStoreCollectionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/currencies',
    getStoreCurrenciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/currencies/:code',
    getStoreCurrenciesCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/customers',
    postStoreCustomersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/customers/me',
    getStoreCustomersMeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/customers/me',
    postStoreCustomersMeHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/customers/me/addresses',
    getStoreCustomersMeAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/customers/me/addresses',
    postStoreCustomersMeAddressesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    getStoreCustomersMeAddressesAddressIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    postStoreCustomersMeAddressesAddressIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    deleteStoreCustomersMeAddressesAddressIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/gift-cards/:idOrCode',
    getStoreGiftCardsIdOrCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/locales',
    getStoreLocalesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/orders',
    getStoreOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/orders/:id',
    getStoreOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/orders/:id/transfer/accept',
    postStoreOrdersIdTransferAcceptHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    postStoreOrdersIdTransferCancelHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/orders/:id/transfer/decline',
    postStoreOrdersIdTransferDeclineHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/orders/:id/transfer/request',
    postStoreOrdersIdTransferRequestHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/payment-collections',
    postStorePaymentCollectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    postStorePaymentCollectionsIdPaymentSessionsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    postStorePaymentCollectionsIdPaymentSessionsSessionIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/store/payment-providers',
    getStorePaymentProvidersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-categories',
    getStoreProductCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-categories/:id',
    getStoreProductCategoriesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-options',
    getStoreProductOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-options/:id',
    getStoreProductOptionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-tags',
    getStoreProductTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-tags/:id',
    getStoreProductTagsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-types',
    getStoreProductTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-types/:id',
    getStoreProductTypesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/product-variants',
    getStoreProductVariantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/products',
    getStoreProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/products/:id',
    getStoreProductsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/regions',
    getStoreRegionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/regions/:id',
    getStoreRegionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/return-reasons',
    getStoreReturnReasonsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/return-reasons/:id',
    getStoreReturnReasonsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/returns',
    postStoreReturnsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/search',
    postStoreSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/shipping-options',
    getStoreShippingOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/shipping-options/:id/calculate',
    postStoreShippingOptionsIdCalculateHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/store-credit-accounts',
    getStoreStoreCreditAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/store/store-credit-accounts/claim',
    postStoreStoreCreditAccountsClaimHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/store/store-credit-accounts/:id',
    getStoreStoreCreditAccountsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
