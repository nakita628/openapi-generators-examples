import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  CatalogDataBasePriceInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataCostInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductLinkInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CatalogInventoryDataStockItemInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyCreditDataCreditLimitInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeOptionInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  FrameworkAttributeInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  NegotiableQuoteDataAttachmentContentInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  RequisitionListDataRequisitionListInterfaceSchema,
  RmaDataCommentInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  RmaDataTrackInterfaceSchema,
  SalesDataCreditmemoCommentCreationInterfaceSchema,
  SalesDataCreditmemoCommentInterfaceSchema,
  SalesDataCreditmemoCreationArgumentsInterfaceSchema,
  SalesDataCreditmemoInterfaceSchema,
  SalesDataCreditmemoItemCreationInterfaceSchema,
  SalesDataInvoiceCommentCreationInterfaceSchema,
  SalesDataInvoiceCommentInterfaceSchema,
  SalesDataInvoiceCreationArgumentsInterfaceSchema,
  SalesDataInvoiceInterfaceSchema,
  SalesDataInvoiceItemCreationInterfaceSchema,
  SalesDataOrderAddressInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesDataOrderStatusHistoryInterfaceSchema,
  SalesDataShipmentCommentCreationInterfaceSchema,
  SalesDataShipmentCommentInterfaceSchema,
  SalesDataShipmentCreationArgumentsInterfaceSchema,
  SalesDataShipmentInterfaceSchema,
  SalesDataShipmentItemCreationInterfaceSchema,
  SalesDataShipmentPackageCreationInterfaceSchema,
  SalesDataShipmentTrackCreationInterfaceSchema,
  SalesDataShipmentTrackInterfaceSchema,
  SalesRuleDataCouponGenerationSpecInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
} from '../components'

export const v1Handler = new Hono()
  .delete(
    '/V1/addresses/:addressId',
    sValidator(
      'param',
      type({
        addressId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-billing-address/:amazonOrderReferenceId',
    sValidator('param', type({ amazonOrderReferenceId: 'string' })),
    sValidator('json', type({ addressConsentToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    sValidator('param', type({ amazonOrderReferenceId: 'string' })),
    sValidator('json', type({ addressConsentToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/amazon/order-ref', (c) => { throw new Error('Not implemented') })
  .get('/V1/analytics/link', (c) => { throw new Error('Not implemented') })
  .get('/V1/attributeMetadata/customer', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    sValidator('query', type({ 'dataInterfaceName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    sValidator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/attributeMetadata/customerAddress', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    sValidator('query', type({ 'dataInterfaceName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    sValidator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    sValidator('param', type({ bulkUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    sValidator(
      'param',
      type({
        bulkUuid: 'string',
        status: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/bulk/:bulkUuid/status', sValidator('param', type({ bulkUuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/bundle-products/options/add',
    sValidator('json', type({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/bundle-products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/bundle-products/options/:optionId',
    sValidator('param', type({ optionId: 'string' })),
    sValidator('json', type({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    sValidator('param', type({ productSku: 'string' })),
    sValidator(
      'query',
      type({
        'optionId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/bundle-products/:sku/links/:id',
    sValidator('param', type({ sku: 'string', id: 'string' })),
    sValidator('json', type({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    sValidator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId/children/:childSku',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        childSku: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    sValidator('param', type({ cartId: 'string', giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    sValidator('param', type({ cartId: 'string', giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/licence', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine',
    sValidator('json', type({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .post('/V1/carts/mine/balance/apply', (c) => { throw new Error('Not implemented') })
  .post('/V1/carts/mine/balance/unapply', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/billing-address', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/billing-address',
    sValidator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    sValidator('param', type({ giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    sValidator('json', type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collect-totals',
    sValidator(
      'json',
      type({
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collection-point/search-request',
    sValidator('json', type({ countryId: 'string', postcode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/carts/mine/collection-point/search-request', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/collection-point/search-result', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/collection-point/select',
    sValidator('json', type({ entityId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .delete('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/delivery-option',
    sValidator('json', type({ selectedOption: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    sValidator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    sValidator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/gift-message', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/gift-message',
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/giftCards',
    sValidator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    sValidator('param', type({ giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/items',
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    sValidator('param', type({ itemId: 'string' })),
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/order',
    sValidator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-information', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/payment-information',
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/selected-payment-method', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/selected-payment-method',
    sValidator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/shipping-information',
    sValidator(
      'json',
      type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/shipping-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/totals', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/totals-information',
    sValidator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        couponCode: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardCode: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/items',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/items/:itemId',
    sValidator('param', type({ cartId: 'string', itemId: 'string' })),
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/order',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/totals',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/totals-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    sValidator(
      'param',
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:quoteId/items',
    sValidator('param', type({ quoteId: 'string' })),
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories',
    sValidator(
      'query',
      type({
        'rootCategoryId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories',
    sValidator('json', type({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/list',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/move',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ 'afterId?': 'number.integer', parentId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId/products',
    sValidator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/products',
    sValidator('param', type({ categoryId: 'string' })),
    sValidator('json', type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories/:categoryId/products',
    sValidator('param', type({ categoryId: 'string' })),
    sValidator('json', type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    sValidator('param', type({ categoryId: 'string', sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/cmsBlock', sValidator('json', type({ block: CmsDataBlockInterfaceSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/cmsBlock/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      type({
        blockId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      type({
        blockId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsBlock/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/cmsPage', sValidator('json', type({ page: CmsDataPageInterfaceSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/cmsPage/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsPage/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      type({
        pageId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      type({
        pageId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/',
    sValidator('json', type({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/assignRoles',
    sValidator(
      'json',
      type({ roles: type(CompanyDataRoleInterfaceSchema).array(), userId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/role/',
    sValidator('json', type({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/role/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId/users',
    sValidator(
      'param',
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/:companyId',
    sValidator(
      'param',
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/:companyId',
    sValidator('param', type({ companyId: 'string' })),
    sValidator('json', type({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/:companyId',
    sValidator(
      'param',
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/company/:companyId',
    sValidator(
      'param',
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/history',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/history/:historyId',
    sValidator(
      'param',
      type({
        historyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'comment?': type('string').describe('[optional]'),
        'purchaseOrder?': type('string').describe('[optional]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/:creditId',
    sValidator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/decreaseBalance',
    sValidator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'comment?': type('string').describe('[optional]'),
        currency: 'string',
        operationType: 'number.integer',
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/increaseBalance',
    sValidator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'comment?': type('string').describe('[optional]'),
        currency: 'string',
        operationType: 'number.integer',
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/variation',
    sValidator(
      'json',
      type({
        options: type(ConfigurableProductDataOptionInterfaceSchema).array(),
        product: CatalogDataProductInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/child',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ childSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/children',
    sValidator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    sValidator('param', type({ sku: 'string', childSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/options',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    sValidator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      type({
        sku: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/:sku/options/:id',
    sValidator('param', type({ sku: 'string', id: 'string' })),
    sValidator('json', type({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      type({
        sku: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons',
    sValidator('json', type({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByCodes',
    sValidator('json', type({ codes: 'string[]', 'ignoreInvalidCoupons?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByIds',
    sValidator('json', type({ ids: 'number.integer[]', 'ignoreInvalidCoupons?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/generate',
    sValidator('json', type({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      type({
        couponId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/coupons/:couponId',
    sValidator('param', type({ couponId: 'string' })),
    sValidator('json', type({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      type({
        couponId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo',
    sValidator('json', type({ entity: SalesDataCreditmemoInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/refund',
    sValidator(
      'json',
      type({ creditmemo: SalesDataCreditmemoInterfaceSchema, 'offlineRequested?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/comments',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ entity: SalesDataCreditmemoCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/emails',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemos',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customerGroups',
    sValidator('json', type({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default',
    sValidator(
      'query',
      type({
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/default/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default/:storeId',
    sValidator(
      'param',
      type({
        storeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id/permissions',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers',
    sValidator(
      'json',
      type({
        customer: CustomerDataCustomerInterfaceSchema,
        'password?': 'string',
        'redirectUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/addresses/:addressId',
    sValidator(
      'param',
      type({
        addressId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/confirm',
    sValidator(
      'json',
      type({ email: 'string', 'redirectUrl?': 'string', websiteId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/isEmailAvailable',
    sValidator(
      'json',
      type({
        customerEmail: 'string',
        'websiteId?': type('number.integer').describe('If not set, will use the current websiteId'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me',
    sValidator(
      'json',
      type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/activate',
    sValidator('json', type({ confirmationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/billingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me/password',
    sValidator('json', type({ currentPassword: 'string', newPassword: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/shippingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/password',
    sValidator(
      'json',
      type({ email: 'string', template: 'string', 'websiteId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/resetPassword',
    sValidator(
      'json',
      type({
        email: type('string').describe(
          'If empty value given then the customer will be matched by the RP token.',
        ),
        newPassword: 'string',
        resetToken: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/validate',
    sValidator('json', type({ customer: CustomerDataCustomerInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:customerId',
    sValidator('param', type({ customerId: 'string' })),
    sValidator(
      'json',
      type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/billingAddress',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/:customerId/carts',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/confirm',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/password/resetLinkToken/:resetPasswordLinkToken',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        resetPasswordLinkToken: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/permissions/readonly',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/shippingAddress',
    sValidator(
      'param',
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:email/activate',
    sValidator('param', type({ email: 'string' })),
    sValidator('json', type({ confirmationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/directory/countries/:countryId',
    sValidator('param', type({ countryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/currency', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/eav/attribute-sets',
    sValidator(
      'json',
      type({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: 'string',
        skeletonId: 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/list',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator('param', type({ attributeSetId: 'string' })),
    sValidator('json', type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/gift-wrappings',
    sValidator(
      'json',
      type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/gift-wrappings/:wrappingId',
    sValidator('param', type({ wrappingId: 'string' })),
    sValidator(
      'json',
      type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    sValidator(
      'json',
      type({ registryId: type('number.integer').describe('The estimate registry id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/guest-carts', (c) => { throw new Error('Not implemented') })
  .get('/V1/guest-carts/:cartId', sValidator('param', type({ cartId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/guest-carts/:cartId',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ countryId: 'string', postcode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ entityId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    sValidator('param', type({ cartId: 'string', couponCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ selectedOption: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      type({
        cartId: 'string',
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      type({
        cartId: 'string',
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/guest-carts/:cartId/items', sValidator('param', type({ cartId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/guest-carts/:cartId/items',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator('param', type({ cartId: 'string', itemId: 'string' })),
    sValidator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator(
      'param',
      type({
        cartId: 'string',
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/order',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-methods',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/shipping-information',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    sValidator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/guest-carts/:cartId/totals', sValidator('param', type({ cartId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({ registryId: type('number.integer').describe('The estimate registry id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/hierarchy/move/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ newParentId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/hierarchy/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/admin/token',
    sValidator('json', type({ password: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/customer/token',
    sValidator('json', type({ password: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    sValidator(
      'param',
      type({
        invoiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'appendComment?': 'boolean',
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'isOnline?': 'boolean',
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/',
    sValidator('json', type({ entity: SalesDataInvoiceInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/comments',
    sValidator('json', type({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/capture',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/emails',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/void',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/modules', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/negotiable-carts/:cartId/billing-address',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/billing-address',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiable-carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        couponCode: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods',
    sValidator('param', type({ cartId: 'string' })),
    sValidator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardCode: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/set-payment-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/shipping-information',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    sValidator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/attachmentContent',
    sValidator(
      'query',
      type({
        attachmentIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/decline',
    sValidator('json', type({ quoteId: 'number.integer', reason: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    sValidator('json', type({ quoteIds: 'number.integer[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/request',
    sValidator(
      'json',
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
        quoteName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/submitToCustomer',
    sValidator(
      'json',
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId',
    sValidator('param', type({ quoteId: 'string' })),
    sValidator('json', type({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    sValidator(
      'param',
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId/shippingMethod',
    sValidator(
      'param',
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ shippingMethod: type('string').describe('The shipping method code.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/invoice',
    sValidator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'appendComment?': 'boolean',
        'arguments?': SalesDataInvoiceCreationArgumentsInterfaceSchema,
        'capture?': 'boolean',
        'comment?': SalesDataInvoiceCommentCreationInterfaceSchema,
        'items?': type(SalesDataInvoiceItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/refund',
    sValidator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'appendComment?': 'boolean',
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/ship',
    sValidator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'appendComment?': 'boolean',
        'arguments?': SalesDataShipmentCreationArgumentsInterfaceSchema,
        'comment?': SalesDataShipmentCommentCreationInterfaceSchema,
        'items?': type(SalesDataShipmentItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
        'packages?': type(SalesDataShipmentPackageCreationInterfaceSchema).array(),
        'tracks?': type(SalesDataShipmentTrackCreationInterfaceSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/',
    sValidator('json', type({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/create',
    sValidator('json', type({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/cancel',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/emails',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/hold',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/statuses',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/unhold',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/:parent_id',
    sValidator('param', type({ parent_id: 'string' })),
    sValidator('json', type({ entity: SalesDataOrderAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products',
    sValidator(
      'json',
      type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products-render-info',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        storeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        currencyCode: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets',
    sValidator(
      'json',
      type({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    sValidator(
      'json',
      type({
        attributeCode: 'string',
        attributeGroupId: 'number.integer',
        attributeSetId: 'number.integer',
        sortOrder: 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/groups',
    sValidator('json', type({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/groups/:groupId',
    sValidator(
      'param',
      type({
        groupId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/sets/list',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator('param', type({ attributeSetId: 'string' })),
    sValidator('json', type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId/attributes',
    sValidator('param', type({ attributeSetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    sValidator('param', type({ attributeSetId: 'string', attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    sValidator('param', type({ attributeSetId: 'string' })),
    sValidator('json', type({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes',
    sValidator('json', type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/attributes/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    sValidator('json', type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', type({ attributeCode: 'string' })),
    sValidator('json', type({ option: EavDataAttributeOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    sValidator('param', type({ attributeCode: 'string', optionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices',
    sValidator('json', type({ prices: type(CatalogDataBasePriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices-information',
    sValidator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost',
    sValidator('json', type({ prices: type(CatalogDataCostInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/products/cost-delete', sValidator('json', type({ skus: 'string[]' })), (c) => { throw new Error('Not implemented') })
  .post('/V1/products/cost-information', sValidator('json', type({ skus: 'string[]' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/links/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/links/:type/attributes',
    sValidator('param', type({ type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    sValidator('param', type({ attributeSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/options',
    sValidator('json', type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/options/:optionId',
    sValidator('param', type({ optionId: 'string' })),
    sValidator('json', type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price',
    sValidator('json', type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-delete',
    sValidator('json', type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-information',
    sValidator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/tier-prices',
    sValidator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices',
    sValidator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-delete',
    sValidator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-information',
    sValidator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    sValidator('param', type({ productSku: 'string', itemId: 'string' })),
    sValidator('json', type({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku',
    sValidator('param', type({ sku: 'string' })),
    sValidator(
      'query',
      type({
        'editMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'forceReload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku',
    sValidator('param', type({ sku: 'string' })),
    sValidator(
      'json',
      type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/products/:sku', sValidator('param', type({ sku: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', type({ sku: 'string' })),
    sValidator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', type({ sku: 'string' })),
    sValidator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', sample: DownloadableDataSampleInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    sValidator('param', type({ sku: 'string', id: 'string' })),
    sValidator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', sample: DownloadableDataSampleInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    sValidator('param', type({ sku: 'string', id: 'string' })),
    sValidator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    sValidator('param', type({ sku: 'string', customerGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    sValidator(
      'param',
      type({
        sku: 'string',
        customerGroupId: 'string',
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty/price/:price',
    sValidator(
      'param',
      type({
        sku: 'string',
        customerGroupId: 'string',
        price: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/links',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ entity: CatalogDataProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/links',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ items: type(CatalogDataProductLinkInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/links/:type',
    sValidator('param', type({ sku: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    sValidator('param', type({ sku: 'string', type: 'string', linkedProductSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/media', sValidator('param', type({ sku: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/products/:sku/media',
    sValidator('param', type({ sku: 'string' })),
    sValidator(
      'json',
      type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      type({
        sku: 'string',
        entryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/media/:entryId',
    sValidator('param', type({ sku: 'string', entryId: 'string' })),
    sValidator(
      'json',
      type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      type({
        sku: 'string',
        entryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/options', sValidator('param', type({ sku: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/websites',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/websites',
    sValidator('param', type({ sku: 'string' })),
    sValidator('json', type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    sValidator(
      'param',
      type({
        sku: 'string',
        websiteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/requisition_lists',
    sValidator(
      'json',
      type({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns',
    sValidator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/returns/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/comments',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ data: RmaDataCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/labels',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ track: RmaDataTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        trackId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/returnsAttributeMetadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/returnsAttributeMetadata/custom',
    sValidator('query', type({ 'dataObjectClassName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    sValidator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    sValidator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/reward/mine/use-reward', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/salesRules',
    sValidator('json', type({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/salesRules/:ruleId',
    sValidator('param', type({ ruleId: 'string' })),
    sValidator('json', type({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/search',
    sValidator(
      'query',
      type({
        'searchCriteria[requestName]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog',
    sValidator('json', type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/sharedCatalog/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ products: type(CatalogDataProductInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/products',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignCategories',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ products: type(CatalogDataProductInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/assignCompanies',
    sValidator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    sValidator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/unassignCompanies',
    sValidator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/',
    sValidator('json', type({ entity: SalesDataShipmentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/track',
    sValidator('json', type({ entity: SalesDataShipmentTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/shipment/track/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/comments',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/comments',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ entity: SalesDataShipmentCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/emails',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/label',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipments',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/lowStock/',
    sValidator(
      'query',
      type({
        scopeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/:productSku',
    sValidator('param', type({ productSku: 'string' })),
    sValidator(
      'query',
      type({
        'scopeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockStatuses/:productSku',
    sValidator('param', type({ productSku: 'string' })),
    sValidator(
      'query',
      type({
        'scopeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeConfigs',
    sValidator(
      'query',
      type({
        'storeCodes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/store/storeGroups', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/storeViews', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/websites', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/taxClasses',
    sValidator('json', type({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxClasses/:classId',
    sValidator('param', type({ classId: 'string' })),
    sValidator('json', type({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      type({
        taxClassId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      type({
        taxClassId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRates',
    sValidator('json', type({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRates',
    sValidator('json', type({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      type({
        rateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      type({
        rateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/V1/taxRules', sValidator('json', type({ rule: TaxDataTaxRuleInterfaceSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/taxRules',
    sValidator('json', type({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/search',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/team/:companyId',
    sValidator(
      'param',
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/:teamId',
    sValidator(
      'param',
      type({
        teamId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/team/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', type({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/team/:teamId',
    sValidator(
      'param',
      type({
        teamId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/temando/rma/:rmaId/shipments',
    sValidator(
      'param',
      type({
        rmaId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ returnShipmentIds: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions',
    sValidator(
      'query',
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/worldpay-guest-carts/:cartId/payment-information',
    sValidator('param', type({ cartId: 'string' })),
    sValidator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
