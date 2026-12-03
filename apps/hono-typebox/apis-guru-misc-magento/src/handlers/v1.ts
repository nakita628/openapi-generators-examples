import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        addressId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-billing-address/:amazonOrderReferenceId',
    tbValidator('param', Type.Object({ amazonOrderReferenceId: Type.String() })),
    tbValidator('json', Type.Object({ addressConsentToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    tbValidator('param', Type.Object({ amazonOrderReferenceId: Type.String() })),
    tbValidator('json', Type.Object({ addressConsentToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/amazon/order-ref', (c) => { throw new Error('Not implemented') })
  .get('/V1/analytics/link', (c) => { throw new Error('Not implemented') })
  .get('/V1/attributeMetadata/customer', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    tbValidator('query', Type.Object({ dataInterfaceName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    tbValidator('param', Type.Object({ formCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/attributeMetadata/customerAddress', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    tbValidator('query', Type.Object({ dataInterfaceName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    tbValidator('param', Type.Object({ formCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    tbValidator('param', Type.Object({ bulkUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    tbValidator(
      'param',
      Type.Object({
        bulkUuid: Type.String(),
        status: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/status',
    tbValidator('param', Type.Object({ bulkUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/options/add',
    tbValidator('json', Type.Object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/bundle-products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/bundle-products/options/:optionId',
    tbValidator('param', Type.Object({ optionId: Type.String() })),
    tbValidator('json', Type.Object({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    tbValidator('param', Type.Object({ productSku: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        optionId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/bundle-products/:sku/links/:id',
    tbValidator('param', Type.Object({ sku: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId/children/:childSku',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        childSku: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    tbValidator('param', Type.Object({ cartId: Type.String(), giftCardCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    tbValidator('param', Type.Object({ cartId: Type.String(), giftCardCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/licence', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine',
    tbValidator('json', Type.Object({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/carts/mine', (c) => { throw new Error('Not implemented') })
  .post('/V1/carts/mine/balance/apply', (c) => { throw new Error('Not implemented') })
  .post('/V1/carts/mine/balance/unapply', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/billing-address', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/billing-address',
    tbValidator(
      'json',
      Type.Object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    tbValidator('param', Type.Object({ giftCardCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    tbValidator(
      'json',
      Type.Object({ serviceSelection: Type.Array(FrameworkAttributeInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collect-totals',
    tbValidator(
      'json',
      Type.Object({
        additionalData: Type.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: Type.Optional(Type.String({ description: 'The carrier code.' })),
        shippingMethodCode: Type.Optional(
          Type.String({ description: 'The shipping method code.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collection-point/search-request',
    tbValidator('json', Type.Object({ countryId: Type.String(), postcode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/carts/mine/collection-point/search-request', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/collection-point/search-result', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/collection-point/select',
    tbValidator('json', Type.Object({ entityId: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .delete('/V1/carts/mine/coupons', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/delivery-option',
    tbValidator('json', Type.Object({ selectedOption: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    tbValidator('json', Type.Object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    tbValidator(
      'json',
      Type.Object({ addressId: Type.Integer({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/gift-message', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/gift-message',
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/giftCards',
    tbValidator(
      'json',
      Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    tbValidator('param', Type.Object({ giftCardCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/items',
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/order',
    tbValidator(
      'json',
      Type.Object({ paymentMethod: Type.Optional(QuoteDataPaymentInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-information', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/payment-information',
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/payment-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/selected-payment-method', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/carts/mine/selected-payment-method',
    tbValidator('json', Type.Object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/shipping-information',
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/carts/mine/shipping-methods', (c) => { throw new Error('Not implemented') })
  .get('/V1/carts/mine/totals', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/carts/mine/totals-information',
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customerId: Type.Integer({ description: 'The customer ID.' }),
        storeId: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/billing-address',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/billing-address',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/coupons',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/coupons',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/coupons/:couponCode',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        couponCode: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ addressId: Type.Integer({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        giftCardCode: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/items',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/items/:itemId',
    tbValidator('param', Type.Object({ cartId: Type.String(), itemId: Type.String() })),
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/order',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ paymentMethod: Type.Optional(QuoteDataPaymentInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/selected-payment-method',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/selected-payment-method',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/totals',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/totals-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:quoteId/items',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories',
    tbValidator(
      'query',
      Type.Object({
        rootCategoryId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories',
    tbValidator('json', Type.Object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/list',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        categoryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        storeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        categoryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/move',
    tbValidator(
      'param',
      Type.Object({
        categoryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ afterId: Type.Optional(Type.Integer()), parentId: Type.Integer() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId/products',
    tbValidator(
      'param',
      Type.Object({
        categoryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:categoryId/products',
    tbValidator('param', Type.Object({ categoryId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories/:categoryId/products',
    tbValidator('param', Type.Object({ categoryId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    tbValidator('param', Type.Object({ categoryId: Type.String(), sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsBlock',
    tbValidator('json', Type.Object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/:blockId',
    tbValidator(
      'param',
      Type.Object({
        blockId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsBlock/:blockId',
    tbValidator(
      'param',
      Type.Object({
        blockId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsBlock/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsPage',
    tbValidator('json', Type.Object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/cmsPage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/:pageId',
    tbValidator(
      'param',
      Type.Object({
        pageId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/cmsPage/:pageId',
    tbValidator(
      'param',
      Type.Object({
        pageId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/',
    tbValidator('json', Type.Object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/assignRoles',
    tbValidator(
      'json',
      Type.Object({ roles: Type.Array(CompanyDataRoleInterfaceSchema), userId: Type.Integer() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/company/role/',
    tbValidator('json', Type.Object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/role/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId',
    tbValidator(
      'param',
      Type.Object({
        roleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/role/:roleId',
    tbValidator(
      'param',
      Type.Object({
        roleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId/users',
    tbValidator(
      'param',
      Type.Object({
        roleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/:companyId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/:companyId',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', Type.Object({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/:companyId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/company/:companyId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/history',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/history/:historyId',
    tbValidator(
      'param',
      Type.Object({
        historyId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Optional(Type.String({ description: '[optional]' })),
        purchaseOrder: Type.Optional(Type.String({ description: '[optional]' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/companyCredits/:creditId',
    tbValidator(
      'param',
      Type.Object({
        creditId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reload: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/decreaseBalance',
    tbValidator(
      'param',
      Type.Object({
        creditId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Optional(Type.String({ description: '[optional]' })),
        currency: Type.String(),
        operationType: Type.Integer(),
        options: Type.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: Type.Number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/companyCredits/:creditId/increaseBalance',
    tbValidator(
      'param',
      Type.Object({
        creditId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Optional(Type.String({ description: '[optional]' })),
        currency: Type.String(),
        operationType: Type.Integer(),
        options: Type.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: Type.Number(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/companyCredits/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/variation',
    tbValidator(
      'json',
      Type.Object({
        options: Type.Array(ConfigurableProductDataOptionInterfaceSchema),
        product: CatalogDataProductInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/child',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator('json', Type.Object({ childSku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/children',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    tbValidator('param', Type.Object({ sku: Type.String(), childSku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/options',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator('json', Type.Object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/:sku/options/:id',
    tbValidator('param', Type.Object({ sku: Type.String(), id: Type.String() })),
    tbValidator('json', Type.Object({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons',
    tbValidator('json', Type.Object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByCodes',
    tbValidator(
      'json',
      Type.Object({
        codes: Type.Array(Type.String()),
        ignoreInvalidCoupons: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByIds',
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Array(Type.Integer()),
        ignoreInvalidCoupons: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/generate',
    tbValidator(
      'json',
      Type.Object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/:couponId',
    tbValidator(
      'param',
      Type.Object({
        couponId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/coupons/:couponId',
    tbValidator('param', Type.Object({ couponId: Type.String() })),
    tbValidator('json', Type.Object({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/coupons/:couponId',
    tbValidator(
      'param',
      Type.Object({
        couponId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo',
    tbValidator('json', Type.Object({ entity: SalesDataCreditmemoInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/refund',
    tbValidator(
      'json',
      Type.Object({
        creditmemo: SalesDataCreditmemoInterfaceSchema,
        offlineRequested: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/creditmemo/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ entity: SalesDataCreditmemoCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/emails',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemos',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customerGroups',
    tbValidator('json', Type.Object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default',
    tbValidator(
      'query',
      Type.Object({
        storeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/default/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default/:storeId',
    tbValidator(
      'param',
      Type.Object({
        storeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customerGroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customerGroups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/:id/permissions',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers',
    tbValidator(
      'json',
      Type.Object({
        customer: CustomerDataCustomerInterfaceSchema,
        password: Type.Optional(Type.String()),
        redirectUrl: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/addresses/:addressId',
    tbValidator(
      'param',
      Type.Object({
        addressId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/confirm',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        redirectUrl: Type.Optional(Type.String()),
        websiteId: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/isEmailAvailable',
    tbValidator(
      'json',
      Type.Object({
        customerEmail: Type.String(),
        websiteId: Type.Optional(
          Type.Integer({ description: 'If not set, will use the current websiteId' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me',
    tbValidator(
      'json',
      Type.Object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/activate',
    tbValidator('json', Type.Object({ confirmationKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/billingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/me/password',
    tbValidator(
      'json',
      Type.Object({ currentPassword: Type.String(), newPassword: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/customers/me/shippingAddress', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/customers/password',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        template: Type.String(),
        websiteId: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/resetPassword',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'If empty value given then the customer will be matched by the RP token.',
        }),
        newPassword: Type.String(),
        resetToken: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/validate',
    tbValidator('json', Type.Object({ customer: CustomerDataCustomerInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/billingAddress',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/:customerId/carts',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/confirm',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/password/resetLinkToken/:resetPasswordLinkToken',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        resetPasswordLinkToken: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/permissions/readonly',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId/shippingAddress',
    tbValidator(
      'param',
      Type.Object({
        customerId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/:email/activate',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator('json', Type.Object({ confirmationKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/directory/countries/:countryId',
    tbValidator('param', Type.Object({ countryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/directory/currency', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/eav/attribute-sets',
    tbValidator(
      'json',
      Type.Object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: Type.String(),
        skeletonId: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/list',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/eav/attribute-sets/:attributeSetId',
    tbValidator(
      'param',
      Type.Object({
        attributeSetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/eav/attribute-sets/:attributeSetId',
    tbValidator('param', Type.Object({ attributeSetId: Type.String() })),
    tbValidator('json', Type.Object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    tbValidator(
      'param',
      Type.Object({
        attributeSetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/gift-wrappings',
    tbValidator(
      'json',
      Type.Object({
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        storeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/gift-wrappings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/gift-wrappings/:wrappingId',
    tbValidator('param', Type.Object({ wrappingId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    tbValidator(
      'json',
      Type.Object({ registryId: Type.Integer({ description: 'The estimate registry id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/guest-carts', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/guest-carts/:cartId',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        customerId: Type.Integer({ description: 'The customer ID.' }),
        storeId: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/billing-address',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ serviceSelection: Type.Array(FrameworkAttributeInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        additionalData: Type.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: Type.Optional(Type.String({ description: 'The carrier code.' })),
        shippingMethodCode: Type.Optional(
          Type.String({ description: 'The shipping method code.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ countryId: Type.String(), postcode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ entityId: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    tbValidator('param', Type.Object({ cartId: Type.String(), couponCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ selectedOption: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Type.String(),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Type.String(),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/items',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/items',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    tbValidator('param', Type.Object({ cartId: Type.String(), itemId: Type.String() })),
    tbValidator('json', Type.Object({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        cartId: Type.String(),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/order',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ paymentMethod: Type.Optional(QuoteDataPaymentInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        email: Type.String(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        email: Type.String(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/shipping-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/totals',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ registryId: Type.Integer({ description: 'The estimate registry id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/hierarchy/move/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ newParentId: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/hierarchy/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/admin/token',
    tbValidator('json', Type.Object({ password: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/customer/token',
    tbValidator('json', Type.Object({ password: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appendComment: Type.Optional(Type.Boolean()),
        arguments: Type.Optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
        comment: Type.Optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
        isOnline: Type.Optional(Type.Boolean()),
        items: Type.Optional(Type.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
        notify: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/',
    tbValidator('json', Type.Object({ entity: SalesDataInvoiceInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/comments',
    tbValidator('json', Type.Object({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/capture',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/emails',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/:id/void',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/modules', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/negotiable-carts/:cartId/billing-address',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/billing-address',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiable-carts/:cartId/coupons/:couponCode',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        couponCode: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator('json', Type.Object({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ addressId: Type.Integer({ description: 'The estimate address id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        giftCardCode: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/payment-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/payment-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/set-payment-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/shipping-information',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    tbValidator(
      'param',
      Type.Object({
        cartId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/attachmentContent',
    tbValidator(
      'query',
      Type.Object({
        attachmentIds: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/decline',
    tbValidator('json', Type.Object({ quoteId: Type.Integer(), reason: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    tbValidator('json', Type.Object({ quoteIds: Type.Array(Type.Integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/request',
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Optional(Type.String()),
        files: Type.Optional(Type.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: Type.Integer(),
        quoteName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/submitToCustomer',
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Optional(Type.String()),
        files: Type.Optional(Type.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', Type.Object({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/negotiableQuote/:quoteId/shippingMethod',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ shippingMethod: Type.String({ description: 'The shipping method code.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/invoice',
    tbValidator(
      'param',
      Type.Object({
        orderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appendComment: Type.Optional(Type.Boolean()),
        arguments: Type.Optional(SalesDataInvoiceCreationArgumentsInterfaceSchema),
        capture: Type.Optional(Type.Boolean()),
        comment: Type.Optional(SalesDataInvoiceCommentCreationInterfaceSchema),
        items: Type.Optional(Type.Array(SalesDataInvoiceItemCreationInterfaceSchema)),
        notify: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/refund',
    tbValidator(
      'param',
      Type.Object({
        orderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appendComment: Type.Optional(Type.Boolean()),
        arguments: Type.Optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
        comment: Type.Optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
        items: Type.Optional(Type.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
        notify: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/ship',
    tbValidator(
      'param',
      Type.Object({
        orderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appendComment: Type.Optional(Type.Boolean()),
        arguments: Type.Optional(SalesDataShipmentCreationArgumentsInterfaceSchema),
        comment: Type.Optional(SalesDataShipmentCommentCreationInterfaceSchema),
        items: Type.Optional(Type.Array(SalesDataShipmentItemCreationInterfaceSchema)),
        notify: Type.Optional(Type.Boolean()),
        packages: Type.Optional(Type.Array(SalesDataShipmentPackageCreationInterfaceSchema)),
        tracks: Type.Optional(Type.Array(SalesDataShipmentTrackCreationInterfaceSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/',
    tbValidator('json', Type.Object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/create',
    tbValidator('json', Type.Object({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/cancel',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/emails',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/hold',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/:id/statuses',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/unhold',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/:parent_id',
    tbValidator('param', Type.Object({ parent_id: Type.String() })),
    tbValidator('json', Type.Object({ entity: SalesDataOrderAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products',
    tbValidator(
      'json',
      Type.Object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products-render-info',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        storeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        currencyCode: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets',
    tbValidator(
      'json',
      Type.Object({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: Type.Integer() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    tbValidator(
      'json',
      Type.Object({
        attributeCode: Type.String(),
        attributeGroupId: Type.Integer(),
        attributeSetId: Type.Integer(),
        sortOrder: Type.Integer(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/groups',
    tbValidator('json', Type.Object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/sets/list',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId',
    tbValidator(
      'param',
      Type.Object({
        attributeSetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId',
    tbValidator('param', Type.Object({ attributeSetId: Type.String() })),
    tbValidator('json', Type.Object({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    tbValidator(
      'param',
      Type.Object({
        attributeSetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId/attributes',
    tbValidator('param', Type.Object({ attributeSetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    tbValidator(
      'param',
      Type.Object({ attributeSetId: Type.String(), attributeCode: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    tbValidator('param', Type.Object({ attributeSetId: Type.String() })),
    tbValidator('json', Type.Object({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes',
    tbValidator('json', Type.Object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/attributes/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/attributes/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    tbValidator('json', Type.Object({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    tbValidator('json', Type.Object({ option: EavDataAttributeOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    tbValidator('param', Type.Object({ attributeCode: Type.String(), optionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices',
    tbValidator('json', Type.Object({ prices: Type.Array(CatalogDataBasePriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices-information',
    tbValidator('json', Type.Object({ skus: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost',
    tbValidator('json', Type.Object({ prices: Type.Array(CatalogDataCostInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-delete',
    tbValidator('json', Type.Object({ skus: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-information',
    tbValidator('json', Type.Object({ skus: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/links/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/links/:type/attributes',
    tbValidator('param', Type.Object({ type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    tbValidator('param', Type.Object({ attributeSetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/options',
    tbValidator('json', Type.Object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/options/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/options/:optionId',
    tbValidator('param', Type.Object({ optionId: Type.String() })),
    tbValidator('json', Type.Object({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price',
    tbValidator(
      'json',
      Type.Object({ prices: Type.Array(CatalogDataSpecialPriceInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-delete',
    tbValidator(
      'json',
      Type.Object({ prices: Type.Array(CatalogDataSpecialPriceInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-information',
    tbValidator('json', Type.Object({ skus: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/tier-prices',
    tbValidator('json', Type.Object({ prices: Type.Array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices',
    tbValidator('json', Type.Object({ prices: Type.Array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-delete',
    tbValidator('json', Type.Object({ prices: Type.Array(CatalogDataTierPriceInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-information',
    tbValidator('json', Type.Object({ skus: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/products/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    tbValidator('param', Type.Object({ productSku: Type.String(), itemId: Type.String() })),
    tbValidator('json', Type.Object({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        editMode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        storeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        forceReload: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/V1/products/:sku', tbValidator('param', Type.Object({ sku: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/products/:sku/downloadable-links',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        isGlobalScopeContent: Type.Optional(Type.Boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        isGlobalScopeContent: Type.Optional(Type.Boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    tbValidator('param', Type.Object({ sku: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        isGlobalScopeContent: Type.Optional(Type.Boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    tbValidator('param', Type.Object({ sku: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        isGlobalScopeContent: Type.Optional(Type.Boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    tbValidator('param', Type.Object({ sku: Type.String(), customerGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        customerGroupId: Type.String(),
        qty: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty/price/:price',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        customerGroupId: Type.String(),
        price: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        qty: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/links',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator('json', Type.Object({ entity: CatalogDataProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/links',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator('json', Type.Object({ items: Type.Array(CatalogDataProductLinkInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/links/:type',
    tbValidator('param', Type.Object({ sku: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    tbValidator(
      'param',
      Type.Object({ sku: Type.String(), type: Type.String(), linkedProductSku: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/media',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        entryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/media/:entryId',
    tbValidator('param', Type.Object({ sku: Type.String(), entryId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        entryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/options',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/options/:optionId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/options/:optionId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/websites',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/websites',
    tbValidator('param', Type.Object({ sku: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    tbValidator(
      'param',
      Type.Object({
        sku: Type.String(),
        websiteId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/requisition_lists',
    tbValidator(
      'json',
      Type.Object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns',
    tbValidator('json', Type.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/returns/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ data: RmaDataCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/labels',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/tracking-numbers',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/returns/:id/tracking-numbers',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ track: RmaDataTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        trackId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/returnsAttributeMetadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/V1/returnsAttributeMetadata/custom',
    tbValidator('query', Type.Object({ dataObjectClassName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    tbValidator('param', Type.Object({ formCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    tbValidator('param', Type.Object({ attributeCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/V1/reward/mine/use-reward', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/salesRules',
    tbValidator('json', Type.Object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/salesRules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    tbValidator('json', Type.Object({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/salesRules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[requestName]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog',
    tbValidator(
      'json',
      Type.Object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/sharedCatalog/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ categories: Type.Array(CatalogDataCategoryInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ products: Type.Array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/products',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignCategories',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ categories: Type.Array(CatalogDataCategoryInterfaceSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ products: Type.Array(CatalogDataProductInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    tbValidator(
      'param',
      Type.Object({
        sharedCatalogId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/sharedCatalog/:sharedCatalogId',
    tbValidator(
      'param',
      Type.Object({
        sharedCatalogId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/assignCompanies',
    tbValidator(
      'param',
      Type.Object({
        sharedCatalogId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ companies: Type.Array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    tbValidator(
      'param',
      Type.Object({
        sharedCatalogId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/unassignCompanies',
    tbValidator(
      'param',
      Type.Object({
        sharedCatalogId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ companies: Type.Array(CompanyDataCompanyInterfaceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/',
    tbValidator('json', Type.Object({ entity: SalesDataShipmentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/track',
    tbValidator('json', Type.Object({ entity: SalesDataShipmentTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/shipment/track/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/comments',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ entity: SalesDataShipmentCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/emails',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipment/:id/label',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/shipments',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/lowStock/',
    tbValidator(
      'query',
      Type.Object({
        scopeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        qty: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockItems/:productSku',
    tbValidator('param', Type.Object({ productSku: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scopeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/stockStatuses/:productSku',
    tbValidator('param', Type.Object({ productSku: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scopeId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeConfigs',
    tbValidator('query', Type.Object({ storeCodes: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/V1/store/storeGroups', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/storeViews', (c) => { throw new Error('Not implemented') })
  .get('/V1/store/websites', (c) => { throw new Error('Not implemented') })
  .post(
    '/V1/taxClasses',
    tbValidator('json', Type.Object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxClasses/:classId',
    tbValidator('param', Type.Object({ classId: Type.String() })),
    tbValidator('json', Type.Object({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    tbValidator(
      'param',
      Type.Object({
        taxClassId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxClasses/:taxClassId',
    tbValidator(
      'param',
      Type.Object({
        taxClassId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRates',
    tbValidator('json', Type.Object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRates',
    tbValidator('json', Type.Object({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/:rateId',
    tbValidator(
      'param',
      Type.Object({
        rateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRates/:rateId',
    tbValidator(
      'param',
      Type.Object({
        rateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/taxRules',
    tbValidator('json', Type.Object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRules',
    tbValidator('json', Type.Object({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/search',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/taxRules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/team/:companyId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/:teamId',
    tbValidator(
      'param',
      Type.Object({
        teamId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/team/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', Type.Object({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/team/:teamId',
    tbValidator(
      'param',
      Type.Object({
        teamId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/temando/rma/:rmaId/shipments',
    tbValidator(
      'param',
      Type.Object({
        rmaId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ returnShipmentIds: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions',
    tbValidator(
      'query',
      Type.Object({
        'searchCriteria[filterGroups][0][filters][0][field]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][value]': Type.Optional(Type.String()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][field]': Type.Optional(Type.String()),
        'searchCriteria[sortOrders][0][direction]': Type.Optional(Type.String()),
        'searchCriteria[pageSize]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'searchCriteria[currentPage]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/worldpay-guest-carts/:cartId/payment-information',
    tbValidator('param', Type.Object({ cartId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        billingAddress: Type.Optional(QuoteDataAddressInterfaceSchema),
        email: Type.String(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
