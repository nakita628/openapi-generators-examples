import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        addressId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-billing-address/:amazonOrderReferenceId',
    sValidator('param', v.object({ amazonOrderReferenceId: v.string() })),
    sValidator('json', v.object({ addressConsentToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    sValidator('param', v.object({ amazonOrderReferenceId: v.string() })),
    sValidator('json', v.object({ addressConsentToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/amazon/order-ref', (c) => { throw new Error('Not implemented') })
  .get('/V1/analytics/link', (c) => { throw new Error('Not implemented') })
  .get('/V1/attributeMetadata/customer', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    sValidator('query', v.partial(v.object({ dataInterfaceName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    sValidator('param', v.object({ formCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/attributeMetadata/customerAddress', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    sValidator('query', v.partial(v.object({ dataInterfaceName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    sValidator('param', v.object({ formCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    sValidator('param', v.object({ bulkUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    sValidator(
      'param',
      v.object({
        bulkUuid: v.string(),
        status: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/status',
    sValidator('param', v.object({ bulkUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/options/add',
    sValidator('json', v.object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/bundle-products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/bundle-products/options/:optionId',
    sValidator('param', v.object({ optionId: v.string() })),
    sValidator('json', v.object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    sValidator('param', v.object({ productSku: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          optionId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/bundle-products/:sku/links/:id',
    sValidator('param', v.object({ sku: v.string(), id: v.string() })),
    sValidator('json', v.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    sValidator('param', v.object({ sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId/children/:childSku',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        childSku: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    sValidator('param', v.object({ cartId: v.string(), giftCardCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    sValidator('param', v.object({ cartId: v.string(), giftCardCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/licence', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine',
    sValidator('json', v.object({ quote: QuoteDataCartInterfaceSchema })),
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
      v.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    sValidator('param', v.object({ giftCardCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    sValidator('json', v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collect-totals',
    sValidator(
      'json',
      v.object({
        additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
        shippingMethodCode: v.optional(
          v.pipe(v.string(), v.description('The shipping method code.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collection-point/search-request',
    sValidator('json', v.object({ countryId: v.string(), postcode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/carts/mine/collection-point/search-request', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/collection-point/search-result', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/collection-point/select',
    sValidator('json', v.object({ entityId: v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .delete('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    sValidator('param', v.object({ couponCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/delivery-option',
    sValidator('json', v.object({ selectedOption: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    sValidator('json', v.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    sValidator(
      'json',
      v.object({
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/gift-message', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/gift-message',
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/giftCards',
    sValidator(
      'json',
      v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    sValidator('param', v.object({ giftCardCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/items',
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    sValidator('param', v.object({ itemId: v.string() })),
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/order',
    sValidator('json', v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-information', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/payment-information',
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/selected-payment-method', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/selected-payment-method',
    sValidator('json', v.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/shipping-information',
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/shipping-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/totals', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/totals-information',
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
        storeId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        couponCode: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        giftCardCode: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/items',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/items/:itemId',
    sValidator('param', v.object({ cartId: v.string(), itemId: v.string() })),
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/order',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/totals',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/totals-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    sValidator(
      'param',
      v.object({
        quoteId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:quoteId/items',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          rootCategoryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          depth: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories',
    sValidator('json', v.object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          storeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/move',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        afterId: v.optional(v.pipe(v.number(), v.integer())),
        parentId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId/products',
    sValidator(
      'param',
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/products',
    sValidator('param', v.object({ categoryId: v.string() })),
    sValidator('json', v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories/:categoryId/products',
    sValidator('param', v.object({ categoryId: v.string() })),
    sValidator('json', v.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    sValidator('param', v.object({ categoryId: v.string(), sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsBlock',
    sValidator('json', v.object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      v.object({
        blockId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      v.object({
        blockId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsBlock/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsPage',
    sValidator('json', v.object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsPage/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      v.object({
        pageId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      v.object({
        pageId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/',
    sValidator('json', v.object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/assignRoles',
    sValidator(
      'json',
      v.object({
        roles: v.array(CompanyDataRoleInterfaceSchema),
        userId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/role/',
    sValidator('json', v.object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/role/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      v.object({
        roleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      v.object({
        roleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId/users',
    sValidator(
      'param',
      v.object({
        roleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/:companyId',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/:companyId',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', v.object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/:companyId',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/company/:companyId',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/history',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/history/:historyId',
    sValidator(
      'param',
      v.object({
        historyId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          comment: v.pipe(v.string(), v.description('[optional]')),
          purchaseOrder: v.pipe(v.string(), v.description('[optional]')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/:creditId',
    sValidator(
      'param',
      v.object({
        creditId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          reload: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/decreaseBalance',
    sValidator(
      'param',
      v.object({
        creditId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
        currency: v.string(),
        operationType: v.pipe(v.number(), v.integer()),
        options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: v.number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/increaseBalance',
    sValidator(
      'param',
      v.object({
        creditId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
        currency: v.string(),
        operationType: v.pipe(v.number(), v.integer()),
        options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: v.number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/variation',
    sValidator(
      'json',
      v.object({
        options: v.array(ConfigurableProductDataOptionInterfaceSchema),
        product: CatalogDataProductInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/child',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator('json', v.object({ childSku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/children',
    sValidator('param', v.object({ sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    sValidator('param', v.object({ sku: v.string(), childSku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/options',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator('json', v.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    sValidator('param', v.object({ sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/:sku/options/:id',
    sValidator('param', v.object({ sku: v.string(), id: v.string() })),
    sValidator('json', v.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons',
    sValidator('json', v.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByCodes',
    sValidator(
      'json',
      v.object({ codes: v.array(v.string()), ignoreInvalidCoupons: v.optional(v.boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByIds',
    sValidator(
      'json',
      v.object({
        ids: v.array(v.pipe(v.number(), v.integer())),
        ignoreInvalidCoupons: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/generate',
    sValidator('json', v.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      v.object({
        couponId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/coupons/:couponId',
    sValidator('param', v.object({ couponId: v.string() })),
    sValidator('json', v.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      v.object({
        couponId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo',
    sValidator('json', v.object({ entity: SalesDataCreditmemoInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/refund',
    sValidator(
      'json',
      v.object({
        creditmemo: SalesDataCreditmemoInterfaceSchema,
        offlineRequested: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/comments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ entity: SalesDataCreditmemoCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/emails',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemos',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customerGroups',
    sValidator('json', v.object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default',
    sValidator(
      'query',
      v.partial(
        v.object({
          storeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/default/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default/:storeId',
    sValidator(
      'param',
      v.object({
        storeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id/permissions',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers',
    sValidator(
      'json',
      v.object({
        customer: CustomerDataCustomerInterfaceSchema,
        password: v.optional(v.string()),
        redirectUrl: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/addresses/:addressId',
    sValidator(
      'param',
      v.object({
        addressId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/confirm',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        redirectUrl: v.optional(v.string()),
        websiteId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/isEmailAvailable',
    sValidator(
      'json',
      v.object({
        customerEmail: v.string(),
        websiteId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If not set, will use the current websiteId'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me',
    sValidator(
      'json',
      v.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/activate',
    sValidator('json', v.object({ confirmationKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/billingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me/password',
    sValidator('json', v.object({ currentPassword: v.string(), newPassword: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/shippingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/password',
    sValidator(
      'json',
      v.object({
        email: v.string(),
        template: v.string(),
        websiteId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/resetPassword',
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('If empty value given then the customer will be matched by the RP token.'),
        ),
        newPassword: v.string(),
        resetToken: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/validate',
    sValidator('json', v.object({ customer: CustomerDataCustomerInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:customerId',
    sValidator('param', v.object({ customerId: v.string() })),
    sValidator(
      'json',
      v.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/billingAddress',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/:customerId/carts',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/confirm',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/password/resetLinkToken/:resetPasswordLinkToken',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        resetPasswordLinkToken: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/permissions/readonly',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/shippingAddress',
    sValidator(
      'param',
      v.object({
        customerId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:email/activate',
    sValidator('param', v.object({ email: v.string() })),
    sValidator('json', v.object({ confirmationKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/directory/countries/:countryId',
    sValidator('param', v.object({ countryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/currency', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/eav/attribute-sets',
    sValidator(
      'json',
      v.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: v.string(),
        skeletonId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      v.object({
        attributeSetId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator('param', v.object({ attributeSetId: v.string() })),
    sValidator('json', v.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      v.object({
        attributeSetId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/gift-wrappings',
    sValidator(
      'json',
      v.object({
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          storeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/gift-wrappings/:wrappingId',
    sValidator('param', v.object({ wrappingId: v.string() })),
    sValidator(
      'json',
      v.object({
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    sValidator(
      'json',
      v.object({
        registryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate registry id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/guest-carts', (c) => { throw new Error('Not implemented') })
  .get('/V1/guest-carts/:cartId', sValidator('param', v.object({ cartId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/guest-carts/:cartId',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
        storeId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
        shippingMethodCode: v.optional(
          v.pipe(v.string(), v.description('The shipping method code.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ countryId: v.string(), postcode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ entityId: v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    sValidator('param', v.object({ cartId: v.string(), couponCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ selectedOption: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.string(),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.string(),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/items',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/items',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator('param', v.object({ cartId: v.string(), itemId: v.string() })),
    sValidator('json', v.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator(
      'param',
      v.object({
        cartId: v.string(),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/order',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/shipping-information',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/totals',
    sValidator('param', v.object({ cartId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        registryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate registry id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/hierarchy/move/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ newParentId: v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/hierarchy/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/admin/token',
    sValidator('json', v.object({ password: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/customer/token',
    sValidator('json', v.object({ password: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          appendComment: v.boolean(),
          arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema,
          comment: SalesDataCreditmemoCommentCreationInterfaceSchema,
          isOnline: v.boolean(),
          items: v.array(SalesDataCreditmemoItemCreationInterfaceSchema),
          notify: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/',
    sValidator('json', v.object({ entity: SalesDataInvoiceInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/comments',
    sValidator('json', v.object({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/capture',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/emails',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/void',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/modules', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/negotiable-carts/:cartId/billing-address',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/billing-address',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiable-carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        couponCode: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator('json', v.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        giftCardCode: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/set-payment-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/shipping-information',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    sValidator(
      'param',
      v.object({
        cartId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/attachmentContent',
    sValidator(
      'query',
      v.object({
        attachmentIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/decline',
    sValidator('json', v.object({ quoteId: v.pipe(v.number(), v.integer()), reason: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    sValidator('json', v.object({ quoteIds: v.array(v.pipe(v.number(), v.integer())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/request',
    sValidator(
      'json',
      v.object({
        comment: v.optional(v.string()),
        files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: v.pipe(v.number(), v.integer()),
        quoteName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/submitToCustomer',
    sValidator(
      'json',
      v.object({
        comment: v.optional(v.string()),
        files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', v.object({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    sValidator(
      'param',
      v.object({
        quoteId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId/shippingMethod',
    sValidator(
      'param',
      v.object({
        quoteId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ shippingMethod: v.pipe(v.string(), v.description('The shipping method code.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/invoice',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          appendComment: v.boolean(),
          arguments: SalesDataInvoiceCreationArgumentsInterfaceSchema,
          capture: v.boolean(),
          comment: SalesDataInvoiceCommentCreationInterfaceSchema,
          items: v.array(SalesDataInvoiceItemCreationInterfaceSchema),
          notify: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/refund',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          appendComment: v.boolean(),
          arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema,
          comment: SalesDataCreditmemoCommentCreationInterfaceSchema,
          items: v.array(SalesDataCreditmemoItemCreationInterfaceSchema),
          notify: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/ship',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          appendComment: v.boolean(),
          arguments: SalesDataShipmentCreationArgumentsInterfaceSchema,
          comment: SalesDataShipmentCommentCreationInterfaceSchema,
          items: v.array(SalesDataShipmentItemCreationInterfaceSchema),
          notify: v.boolean(),
          packages: v.array(SalesDataShipmentPackageCreationInterfaceSchema),
          tracks: v.array(SalesDataShipmentTrackCreationInterfaceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/',
    sValidator('json', v.object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/create',
    sValidator('json', v.object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/cancel',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/emails',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/hold',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/statuses',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/unhold',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/:parent_id',
    sValidator('param', v.object({ parent_id: v.string() })),
    sValidator('json', v.object({ entity: SalesDataOrderAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products',
    sValidator(
      'json',
      v.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products-render-info',
    sValidator(
      'query',
      v.object({
        'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
        'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
        'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
        'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
        'searchCriteria[pageSize]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'searchCriteria[currentPage]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        storeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        currencyCode: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets',
    sValidator(
      'json',
      v.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        skeletonId: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    sValidator(
      'json',
      v.object({
        attributeCode: v.string(),
        attributeGroupId: v.pipe(v.number(), v.integer()),
        attributeSetId: v.pipe(v.number(), v.integer()),
        sortOrder: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/groups',
    sValidator('json', v.object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/groups/:groupId',
    sValidator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/sets/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      v.object({
        attributeSetId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator('param', v.object({ attributeSetId: v.string() })),
    sValidator('json', v.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      v.object({
        attributeSetId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId/attributes',
    sValidator('param', v.object({ attributeSetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    sValidator('param', v.object({ attributeSetId: v.string(), attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    sValidator('param', v.object({ attributeSetId: v.string() })),
    sValidator('json', v.object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes',
    sValidator('json', v.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/attributes/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    sValidator('json', v.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', v.object({ attributeCode: v.string() })),
    sValidator('json', v.object({ option: EavDataAttributeOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    sValidator('param', v.object({ attributeCode: v.string(), optionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices',
    sValidator('json', v.object({ prices: v.array(CatalogDataBasePriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices-information',
    sValidator('json', v.object({ skus: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost',
    sValidator('json', v.object({ prices: v.array(CatalogDataCostInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-delete',
    sValidator('json', v.object({ skus: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-information',
    sValidator('json', v.object({ skus: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/links/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/links/:type/attributes',
    sValidator('param', v.object({ type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    sValidator('param', v.object({ attributeSetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/options',
    sValidator('json', v.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/options/:optionId',
    sValidator('param', v.object({ optionId: v.string() })),
    sValidator('json', v.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price',
    sValidator('json', v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-delete',
    sValidator('json', v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-information',
    sValidator('json', v.object({ skus: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/tier-prices',
    sValidator('json', v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices',
    sValidator('json', v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-delete',
    sValidator('json', v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-information',
    sValidator('json', v.object({ skus: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    sValidator('param', v.object({ productSku: v.string(), itemId: v.string() })),
    sValidator('json', v.object({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          editMode: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          storeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          forceReload: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/products/:sku', sValidator('param', v.object({ sku: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', v.object({ sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({
        isGlobalScopeContent: v.optional(v.boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', v.object({ sku: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({
        isGlobalScopeContent: v.optional(v.boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    sValidator('param', v.object({ sku: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.object({
        isGlobalScopeContent: v.optional(v.boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    sValidator('param', v.object({ sku: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.object({
        isGlobalScopeContent: v.optional(v.boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    sValidator('param', v.object({ sku: v.string(), customerGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        customerGroupId: v.string(),
        qty: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty/price/:price',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        customerGroupId: v.string(),
        price: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        qty: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/links',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator('json', v.object({ entity: CatalogDataProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/links',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator('json', v.object({ items: v.array(CatalogDataProductLinkInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/links/:type',
    sValidator('param', v.object({ sku: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    sValidator(
      'param',
      v.object({ sku: v.string(), type: v.string(), linkedProductSku: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/media', sValidator('param', v.object({ sku: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/products/:sku/media',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        entryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/media/:entryId',
    sValidator('param', v.object({ sku: v.string(), entryId: v.string() })),
    sValidator(
      'json',
      v.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        entryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/options', sValidator('param', v.object({ sku: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/websites',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/websites',
    sValidator('param', v.object({ sku: v.string() })),
    sValidator(
      'json',
      v.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    sValidator(
      'param',
      v.object({
        sku: v.string(),
        websiteId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/requisition_lists',
    sValidator(
      'json',
      v.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns',
    sValidator('json', v.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/returns/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/comments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ data: RmaDataCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/labels',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ track: RmaDataTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        trackId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/returnsAttributeMetadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/returnsAttributeMetadata/custom',
    sValidator('query', v.partial(v.object({ dataObjectClassName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    sValidator('param', v.object({ formCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    sValidator('param', v.object({ attributeCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/reward/mine/use-reward', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/salesRules',
    sValidator('json', v.object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/salesRules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    sValidator('json', v.object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[requestName]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog',
    sValidator('json', v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/sharedCatalog/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ products: v.array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/products',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignCategories',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ categories: v.array(CatalogDataCategoryInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ products: v.array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      v.object({
        sharedCatalogId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      v.object({
        sharedCatalogId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/assignCompanies',
    sValidator(
      'param',
      v.object({
        sharedCatalogId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    sValidator(
      'param',
      v.object({
        sharedCatalogId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/unassignCompanies',
    sValidator(
      'param',
      v.object({
        sharedCatalogId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ companies: v.array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/',
    sValidator('json', v.object({ entity: SalesDataShipmentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/track',
    sValidator('json', v.object({ entity: SalesDataShipmentTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/shipment/track/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/comments',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/comments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ entity: SalesDataShipmentCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/emails',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/label',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipments',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/lowStock/',
    sValidator(
      'query',
      v.object({
        scopeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        qty: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        currentPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/:productSku',
    sValidator('param', v.object({ productSku: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          scopeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockStatuses/:productSku',
    sValidator('param', v.object({ productSku: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          scopeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeConfigs',
    sValidator(
      'query',
      v.partial(
        v.object({
          storeCodes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/store/storeGroups', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/storeViews', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/websites', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/taxClasses',
    sValidator('json', v.object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxClasses/:classId',
    sValidator('param', v.object({ classId: v.string() })),
    sValidator('json', v.object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      v.object({
        taxClassId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      v.object({
        taxClassId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRates',
    sValidator('json', v.object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRates',
    sValidator('json', v.object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      v.object({
        rateId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      v.object({
        rateId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRules',
    sValidator('json', v.object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRules',
    sValidator('json', v.object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/team/:companyId',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/:teamId',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/team/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', v.object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/team/:teamId',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/temando/rma/:rmaId/shipments',
    sValidator(
      'param',
      v.object({
        rmaId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', v.object({ returnShipmentIds: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions',
    sValidator(
      'query',
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'searchCriteria[currentPage]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/worldpay-guest-carts/:cartId/payment-information',
    sValidator('param', v.object({ cartId: v.string() })),
    sValidator(
      'json',
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
