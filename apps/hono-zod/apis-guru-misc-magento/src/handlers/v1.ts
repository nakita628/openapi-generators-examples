import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        addressId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-billing-address/:amazonOrderReferenceId',
    sValidator('param', z.object({ amazonOrderReferenceId: z.string() })),
    sValidator('json', z.object({ addressConsentToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    sValidator('param', z.object({ amazonOrderReferenceId: z.string() })),
    sValidator('json', z.object({ addressConsentToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/amazon/order-ref', (c) => { throw new Error('Not implemented') })
  .get('/V1/analytics/link', (c) => { throw new Error('Not implemented') })
  .get('/V1/attributeMetadata/customer', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    sValidator('query', z.object({ dataInterfaceName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    sValidator('param', z.object({ formCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/attributeMetadata/customerAddress', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    sValidator('query', z.object({ dataInterfaceName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    sValidator('param', z.object({ formCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    sValidator('param', z.object({ bulkUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    sValidator(
      'param',
      z.object({
        bulkUuid: z.string(),
        status: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/status',
    sValidator('param', z.object({ bulkUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/options/add',
    sValidator('json', z.object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/bundle-products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/bundle-products/options/:optionId',
    sValidator('param', z.object({ optionId: z.string() })),
    sValidator('json', z.object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    sValidator('param', z.object({ productSku: z.string() })),
    sValidator(
      'query',
      z.object({
        optionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/bundle-products/:sku/links/:id',
    sValidator('param', z.object({ sku: z.string(), id: z.string() })),
    sValidator('json', z.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    sValidator('param', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId/children/:childSku',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        childSku: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    sValidator('param', z.object({ cartId: z.string(), giftCardCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    sValidator('param', z.object({ cartId: z.string(), giftCardCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/licence', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine',
    sValidator('json', z.object({ quote: QuoteDataCartInterfaceSchema })),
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
      z.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    sValidator('param', z.object({ giftCardCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    sValidator('json', z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collect-totals',
    sValidator(
      'json',
      z.object({
        additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
        shippingMethodCode: z
          .string()
          .meta({ description: 'The shipping method code.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collection-point/search-request',
    sValidator('json', z.object({ countryId: z.string(), postcode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/carts/mine/collection-point/search-request', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/collection-point/search-result', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/collection-point/select',
    sValidator('json', z.object({ entityId: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .delete('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    sValidator('param', z.object({ couponCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/delivery-option',
    sValidator('json', z.object({ selectedOption: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    sValidator('json', z.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    sValidator(
      'json',
      z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/gift-message', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/gift-message',
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/giftCards',
    sValidator(
      'json',
      z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    sValidator('param', z.object({ giftCardCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/items',
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    sValidator('param', z.object({ itemId: z.string() })),
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/order',
    sValidator(
      'json',
      z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-information', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/payment-information',
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/selected-payment-method', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/selected-payment-method',
    sValidator('json', z.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/shipping-information',
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/shipping-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/totals', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/totals-information',
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ customerId: z.int().meta({ description: 'The customer ID.' }), storeId: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/billing-address',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/coupons',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        couponCode: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        giftCardCode: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/items',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/items/:itemId',
    sValidator('param', z.object({ cartId: z.string(), itemId: z.string() })),
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/order',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/selected-payment-method',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/totals',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/totals-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    sValidator(
      'param',
      z.object({
        quoteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:quoteId/items',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories',
    sValidator(
      'query',
      z.object({
        rootCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories',
    sValidator('json', z.object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/list',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        storeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId',
    sValidator(
      'param',
      z.object({
        categoryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/move',
    sValidator(
      'param',
      z.object({
        categoryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ afterId: z.int().exactOptional(), parentId: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId/products',
    sValidator(
      'param',
      z.object({
        categoryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/products',
    sValidator('param', z.object({ categoryId: z.string() })),
    sValidator('json', z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories/:categoryId/products',
    sValidator('param', z.object({ categoryId: z.string() })),
    sValidator('json', z.object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    sValidator('param', z.object({ categoryId: z.string(), sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsBlock',
    sValidator('json', z.object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      z.object({
        blockId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsBlock/:blockId',
    sValidator(
      'param',
      z.object({
        blockId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsBlock/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsPage',
    sValidator('json', z.object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsPage/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      z.object({
        pageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsPage/:pageId',
    sValidator(
      'param',
      z.object({
        pageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/',
    sValidator('json', z.object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/assignRoles',
    sValidator(
      'json',
      z.object({ roles: z.array(CompanyDataRoleInterfaceSchema), userId: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/role/',
    sValidator('json', z.object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/role/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      z.object({
        roleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/role/:roleId',
    sValidator(
      'param',
      z.object({
        roleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId/users',
    sValidator(
      'param',
      z.object({
        roleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/:companyId',
    sValidator(
      'param',
      z.object({
        companyId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/:companyId',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', z.object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/:companyId',
    sValidator(
      'param',
      z.object({
        companyId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/company/:companyId',
    sValidator(
      'param',
      z.object({
        companyId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/history',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/history/:historyId',
    sValidator(
      'param',
      z.object({
        historyId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        purchaseOrder: z.string().meta({ description: '[optional]' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/:creditId',
    sValidator(
      'param',
      z.object({
        creditId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ reload: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/decreaseBalance',
    sValidator(
      'param',
      z.object({
        creditId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        currency: z.string(),
        operationType: z.int(),
        options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
        value: z.number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/increaseBalance',
    sValidator(
      'param',
      z.object({
        creditId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        currency: z.string(),
        operationType: z.int(),
        options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
        value: z.number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/variation',
    sValidator(
      'json',
      z.object({
        options: z.array(ConfigurableProductDataOptionInterfaceSchema),
        product: CatalogDataProductInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/child',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator('json', z.object({ childSku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/children',
    sValidator('param', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    sValidator('param', z.object({ sku: z.string(), childSku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/options',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator('json', z.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    sValidator('param', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/:sku/options/:id',
    sValidator('param', z.object({ sku: z.string(), id: z.string() })),
    sValidator('json', z.object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons',
    sValidator('json', z.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByCodes',
    sValidator(
      'json',
      z.object({ codes: z.array(z.string()), ignoreInvalidCoupons: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByIds',
    sValidator(
      'json',
      z.object({ ids: z.array(z.int()), ignoreInvalidCoupons: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/generate',
    sValidator('json', z.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      z.object({
        couponId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/coupons/:couponId',
    sValidator('param', z.object({ couponId: z.string() })),
    sValidator('json', z.object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/coupons/:couponId',
    sValidator(
      'param',
      z.object({
        couponId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo',
    sValidator('json', z.object({ entity: SalesDataCreditmemoInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/refund',
    sValidator(
      'json',
      z.object({
        creditmemo: SalesDataCreditmemoInterfaceSchema,
        offlineRequested: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/creditmemo/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/comments',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ entity: SalesDataCreditmemoCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/emails',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemos',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customerGroups',
    sValidator('json', z.object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default',
    sValidator(
      'query',
      z.object({
        storeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/default/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default/:storeId',
    sValidator(
      'param',
      z.object({
        storeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customerGroups/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id/permissions',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers',
    sValidator(
      'json',
      z.object({
        customer: CustomerDataCustomerInterfaceSchema,
        password: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/addresses/:addressId',
    sValidator(
      'param',
      z.object({
        addressId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/confirm',
    sValidator(
      'json',
      z.object({ email: z.string(), redirectUrl: z.string().exactOptional(), websiteId: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/isEmailAvailable',
    sValidator(
      'json',
      z.object({
        customerEmail: z.string(),
        websiteId: z
          .int()
          .meta({ description: 'If not set, will use the current websiteId' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me',
    sValidator(
      'json',
      z.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/activate',
    sValidator('json', z.object({ confirmationKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/billingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me/password',
    sValidator('json', z.object({ currentPassword: z.string(), newPassword: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/shippingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/password',
    sValidator(
      'json',
      z.object({ email: z.string(), template: z.string(), websiteId: z.int().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/resetPassword',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'If empty value given then the customer will be matched by the RP token.',
          }),
        newPassword: z.string(),
        resetToken: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/validate',
    sValidator('json', z.object({ customer: CustomerDataCustomerInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:customerId',
    sValidator('param', z.object({ customerId: z.string() })),
    sValidator(
      'json',
      z.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customers/:customerId',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/billingAddress',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/:customerId/carts',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/confirm',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/password/resetLinkToken/:resetPasswordLinkToken',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        resetPasswordLinkToken: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/permissions/readonly',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/shippingAddress',
    sValidator(
      'param',
      z.object({
        customerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:email/activate',
    sValidator('param', z.object({ email: z.string() })),
    sValidator('json', z.object({ confirmationKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/directory/countries/:countryId',
    sValidator('param', z.object({ countryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/currency', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/eav/attribute-sets',
    sValidator(
      'json',
      z.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: z.string(),
        skeletonId: z.int(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/list',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      z.object({
        attributeSetId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator('param', z.object({ attributeSetId: z.string() })),
    sValidator('json', z.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      z.object({
        attributeSetId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/gift-wrappings',
    sValidator(
      'json',
      z.object({ data: GiftWrappingDataWrappingInterfaceSchema, storeId: z.int().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        storeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/gift-wrappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/gift-wrappings/:wrappingId',
    sValidator('param', z.object({ wrappingId: z.string() })),
    sValidator(
      'json',
      z.object({ data: GiftWrappingDataWrappingInterfaceSchema, storeId: z.int().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    sValidator(
      'json',
      z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/guest-carts', (c) => { throw new Error('Not implemented') })
  .get('/V1/guest-carts/:cartId', sValidator('param', z.object({ cartId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/guest-carts/:cartId',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ customerId: z.int().meta({ description: 'The customer ID.' }), storeId: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({
        additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
        shippingMethodCode: z
          .string()
          .meta({ description: 'The shipping method code.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ countryId: z.string(), postcode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ entityId: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    sValidator('param', z.object({ cartId: z.string(), couponCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ selectedOption: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.string(),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.string(),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/items',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/items',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator('param', z.object({ cartId: z.string(), itemId: z.string() })),
    sValidator('json', z.object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    sValidator(
      'param',
      z.object({
        cartId: z.string(),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/order',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/shipping-information',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/totals',
    sValidator('param', z.object({ cartId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/hierarchy/move/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ newParentId: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/hierarchy/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/admin/token',
    sValidator('json', z.object({ password: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/customer/token',
    sValidator('json', z.object({ password: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    sValidator(
      'param',
      z.object({
        invoiceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
        isOnline: z.boolean().exactOptional(),
        items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/',
    sValidator('json', z.object({ entity: SalesDataInvoiceInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/comments',
    sValidator('json', z.object({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/capture',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/emails',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/void',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/billing-address',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiable-carts/:cartId/coupons/:couponCode',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        couponCode: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator('json', z.object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        giftCardCode: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/payment-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/set-payment-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/shipping-information',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    sValidator(
      'param',
      z.object({
        cartId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/attachmentContent',
    sValidator(
      'query',
      z.object({
        attachmentIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/decline',
    sValidator('json', z.object({ quoteId: z.int(), reason: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    sValidator('json', z.object({ quoteIds: z.array(z.int()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/request',
    sValidator(
      'json',
      z.object({
        comment: z.string().exactOptional(),
        files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
        quoteId: z.int(),
        quoteName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/submitToCustomer',
    sValidator(
      'json',
      z.object({
        comment: z.string().exactOptional(),
        files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
        quoteId: z.int(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', z.object({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    sValidator(
      'param',
      z.object({
        quoteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId/shippingMethod',
    sValidator(
      'param',
      z.object({
        quoteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({ shippingMethod: z.string().meta({ description: 'The shipping method code.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/invoice',
    sValidator(
      'param',
      z.object({
        orderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataInvoiceCreationArgumentsInterfaceSchema.exactOptional(),
        capture: z.boolean().exactOptional(),
        comment: SalesDataInvoiceCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataInvoiceItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/refund',
    sValidator(
      'param',
      z.object({
        orderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/ship',
    sValidator(
      'param',
      z.object({
        orderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataShipmentCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataShipmentCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataShipmentItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
        packages: z.array(SalesDataShipmentPackageCreationInterfaceSchema).exactOptional(),
        tracks: z.array(SalesDataShipmentTrackCreationInterfaceSchema).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/',
    sValidator('json', z.object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/create',
    sValidator('json', z.object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/cancel',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/emails',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/hold',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/statuses',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/unhold',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/:parent_id',
    sValidator('param', z.object({ parent_id: z.string() })),
    sValidator('json', z.object({ entity: SalesDataOrderAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products',
    sValidator(
      'json',
      z.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products-render-info',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        storeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        currencyCode: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets',
    sValidator(
      'json',
      z.object({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    sValidator(
      'json',
      z.object({
        attributeCode: z.string(),
        attributeGroupId: z.int(),
        attributeSetId: z.int(),
        sortOrder: z.int(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/groups',
    sValidator('json', z.object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/groups/:groupId',
    sValidator(
      'param',
      z.object({
        groupId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/sets/list',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      z.object({
        attributeSetId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator('param', z.object({ attributeSetId: z.string() })),
    sValidator('json', z.object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    sValidator(
      'param',
      z.object({
        attributeSetId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId/attributes',
    sValidator('param', z.object({ attributeSetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    sValidator('param', z.object({ attributeSetId: z.string(), attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    sValidator('param', z.object({ attributeSetId: z.string() })),
    sValidator('json', z.object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes',
    sValidator('json', z.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/attributes/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    sValidator('json', z.object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    sValidator('param', z.object({ attributeCode: z.string() })),
    sValidator('json', z.object({ option: EavDataAttributeOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    sValidator('param', z.object({ attributeCode: z.string(), optionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices',
    sValidator('json', z.object({ prices: z.array(CatalogDataBasePriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices-information',
    sValidator('json', z.object({ skus: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost',
    sValidator('json', z.object({ prices: z.array(CatalogDataCostInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-delete',
    sValidator('json', z.object({ skus: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-information',
    sValidator('json', z.object({ skus: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/links/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/links/:type/attributes',
    sValidator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    sValidator('param', z.object({ attributeSetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/options',
    sValidator('json', z.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/options/:optionId',
    sValidator('param', z.object({ optionId: z.string() })),
    sValidator('json', z.object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price',
    sValidator('json', z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-delete',
    sValidator('json', z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-information',
    sValidator('json', z.object({ skus: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/tier-prices',
    sValidator('json', z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices',
    sValidator('json', z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-delete',
    sValidator('json', z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-information',
    sValidator('json', z.object({ skus: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    sValidator('param', z.object({ productSku: z.string(), itemId: z.string() })),
    sValidator('json', z.object({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'query',
      z.object({
        editMode: z.stringbool().exactOptional(),
        storeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        forceReload: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/products/:sku', sValidator('param', z.object({ sku: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({
        isGlobalScopeContent: z.boolean().exactOptional(),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', z.object({ sku: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({
        isGlobalScopeContent: z.boolean().exactOptional(),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    sValidator('param', z.object({ sku: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        isGlobalScopeContent: z.boolean().exactOptional(),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    sValidator('param', z.object({ sku: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        isGlobalScopeContent: z.boolean().exactOptional(),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    sValidator('param', z.object({ sku: z.string(), customerGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        customerGroupId: z.string(),
        qty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty/price/:price',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        customerGroupId: z.string(),
        price: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        qty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/links',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator('json', z.object({ entity: CatalogDataProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/links',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator('json', z.object({ items: z.array(CatalogDataProductLinkInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/links/:type',
    sValidator('param', z.object({ sku: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    sValidator(
      'param',
      z.object({ sku: z.string(), type: z.string(), linkedProductSku: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/media', sValidator('param', z.object({ sku: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/products/:sku/media',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        entryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/media/:entryId',
    sValidator('param', z.object({ sku: z.string(), entryId: z.string() })),
    sValidator(
      'json',
      z.object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        entryId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/:sku/options', sValidator('param', z.object({ sku: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/options/:optionId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        optionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/websites',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/websites',
    sValidator('param', z.object({ sku: z.string() })),
    sValidator(
      'json',
      z.object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    sValidator(
      'param',
      z.object({
        sku: z.string(),
        websiteId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/requisition_lists',
    sValidator(
      'json',
      z.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns',
    sValidator('json', z.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/returns/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/comments',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ data: RmaDataCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/labels',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/tracking-numbers',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ track: RmaDataTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        trackId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/returnsAttributeMetadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/returnsAttributeMetadata/custom',
    sValidator('query', z.object({ dataObjectClassName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    sValidator('param', z.object({ formCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    sValidator('param', z.object({ attributeCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/reward/mine/use-reward', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/salesRules',
    sValidator('json', z.object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/salesRules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    sValidator('json', z.object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/salesRules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[requestName]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog',
    sValidator('json', z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/sharedCatalog/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ products: z.array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/products',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignCategories',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ categories: z.array(CatalogDataCategoryInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ products: z.array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      z.object({
        sharedCatalogId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/sharedCatalog/:sharedCatalogId',
    sValidator(
      'param',
      z.object({
        sharedCatalogId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/assignCompanies',
    sValidator(
      'param',
      z.object({
        sharedCatalogId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    sValidator(
      'param',
      z.object({
        sharedCatalogId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/unassignCompanies',
    sValidator(
      'param',
      z.object({
        sharedCatalogId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ companies: z.array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/',
    sValidator('json', z.object({ entity: SalesDataShipmentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/track',
    sValidator('json', z.object({ entity: SalesDataShipmentTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/shipment/track/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/comments',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ entity: SalesDataShipmentCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/emails',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/label',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipments',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/lowStock/',
    sValidator(
      'query',
      z.object({
        scopeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        qty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/:productSku',
    sValidator('param', z.object({ productSku: z.string() })),
    sValidator(
      'query',
      z.object({
        scopeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockStatuses/:productSku',
    sValidator('param', z.object({ productSku: z.string() })),
    sValidator(
      'query',
      z.object({
        scopeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeConfigs',
    sValidator(
      'query',
      z.object({
        storeCodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/store/storeGroups', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/storeViews', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/websites', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/taxClasses',
    sValidator('json', z.object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxClasses/:classId',
    sValidator('param', z.object({ classId: z.string() })),
    sValidator('json', z.object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      z.object({
        taxClassId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxClasses/:taxClassId',
    sValidator(
      'param',
      z.object({
        taxClassId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRates',
    sValidator('json', z.object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRates',
    sValidator('json', z.object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      z.object({
        rateId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRates/:rateId',
    sValidator(
      'param',
      z.object({
        rateId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRules',
    sValidator('json', z.object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRules',
    sValidator('json', z.object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/search',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRules/:ruleId',
    sValidator(
      'param',
      z.object({
        ruleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/team/:companyId',
    sValidator(
      'param',
      z.object({
        companyId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/:teamId',
    sValidator(
      'param',
      z.object({
        teamId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/team/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', z.object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/team/:teamId',
    sValidator(
      'param',
      z.object({
        teamId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/temando/rma/:rmaId/shipments',
    sValidator(
      'param',
      z.object({
        rmaId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ returnShipmentIds: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions',
    sValidator(
      'query',
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'searchCriteria[currentPage]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/worldpay-guest-carts/:cartId/payment-information',
    sValidator('param', z.object({ cartId: z.string() })),
    sValidator(
      'json',
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
