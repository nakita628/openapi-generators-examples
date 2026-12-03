import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnalyticsDataLinkInterfaceSchema,
  AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
  AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  BundleDataOptionTypeInterfaceSchema,
  CatalogDataBasePriceInterfaceSchema,
  CatalogDataCategoryAttributeInterfaceSchema,
  CatalogDataCategoryAttributeSearchResultsInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataCategorySearchResultsInterfaceSchema,
  CatalogDataCategoryTreeInterfaceSchema,
  CatalogDataCostInterfaceSchema,
  CatalogDataPriceUpdateResultInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductAttributeSearchResultsInterfaceSchema,
  CatalogDataProductAttributeTypeInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductCustomOptionTypeInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductLinkAttributeInterfaceSchema,
  CatalogDataProductLinkInterfaceSchema,
  CatalogDataProductLinkTypeInterfaceSchema,
  CatalogDataProductRenderSearchResultsInterfaceSchema,
  CatalogDataProductSearchResultsInterfaceSchema,
  CatalogDataProductTierPriceInterfaceSchema,
  CatalogDataProductTypeInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CatalogInventoryDataStockItemCollectionInterfaceSchema,
  CatalogInventoryDataStockItemInterfaceSchema,
  CatalogInventoryDataStockStatusInterfaceSchema,
  CheckoutAgreementsDataAgreementInterfaceSchema,
  CheckoutDataPaymentDetailsInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataBlockSearchResultsInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CmsDataPageSearchResultsInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyCreditDataCreditLimitInterfaceSchema,
  CompanyCreditDataCreditLimitSearchResultsInterfaceSchema,
  CompanyCreditDataHistorySearchResultsInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataCompanySearchResultsInterfaceSchema,
  CompanyDataHierarchyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataRoleSearchResultsInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  CompanyDataTeamSearchResultsInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataAddressInterfaceSchema,
  CustomerDataAttributeMetadataInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataCustomerSearchResultsInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  CustomerDataGroupSearchResultsInterfaceSchema,
  CustomerDataValidationResultsInterfaceSchema,
  DirectoryDataCountryInformationInterfaceSchema,
  DirectoryDataCurrencyInformationInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeGroupSearchResultsInterfaceSchema,
  EavDataAttributeOptionInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  EavDataAttributeSetSearchResultsInterfaceSchema,
  ErrorResponseSchema,
  FrameworkAttributeInterfaceSchema,
  FrameworkMetadataObjectInterfaceSchema,
  FrameworkSearchSearchResultInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  GiftWrappingDataWrappingSearchResultsInterfaceSchema,
  NegotiableQuoteDataAttachmentContentInterfaceSchema,
  NegotiableQuoteDataCommentInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataCartSearchResultsInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataPaymentMethodInterfaceSchema,
  QuoteDataShippingMethodInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  QuoteDataTotalsInterfaceSchema,
  RequisitionListDataRequisitionListInterfaceSchema,
  RmaDataCommentInterfaceSchema,
  RmaDataCommentSearchResultInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  RmaDataRmaSearchResultInterfaceSchema,
  RmaDataTrackInterfaceSchema,
  RmaDataTrackSearchResultInterfaceSchema,
  SalesDataCreditmemoCommentCreationInterfaceSchema,
  SalesDataCreditmemoCommentInterfaceSchema,
  SalesDataCreditmemoCommentSearchResultInterfaceSchema,
  SalesDataCreditmemoCreationArgumentsInterfaceSchema,
  SalesDataCreditmemoInterfaceSchema,
  SalesDataCreditmemoItemCreationInterfaceSchema,
  SalesDataCreditmemoSearchResultInterfaceSchema,
  SalesDataInvoiceCommentCreationInterfaceSchema,
  SalesDataInvoiceCommentInterfaceSchema,
  SalesDataInvoiceCommentSearchResultInterfaceSchema,
  SalesDataInvoiceCreationArgumentsInterfaceSchema,
  SalesDataInvoiceInterfaceSchema,
  SalesDataInvoiceItemCreationInterfaceSchema,
  SalesDataInvoiceSearchResultInterfaceSchema,
  SalesDataOrderAddressInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesDataOrderItemInterfaceSchema,
  SalesDataOrderItemSearchResultInterfaceSchema,
  SalesDataOrderSearchResultInterfaceSchema,
  SalesDataOrderStatusHistoryInterfaceSchema,
  SalesDataOrderStatusHistorySearchResultInterfaceSchema,
  SalesDataShipmentCommentCreationInterfaceSchema,
  SalesDataShipmentCommentInterfaceSchema,
  SalesDataShipmentCommentSearchResultInterfaceSchema,
  SalesDataShipmentCreationArgumentsInterfaceSchema,
  SalesDataShipmentInterfaceSchema,
  SalesDataShipmentItemCreationInterfaceSchema,
  SalesDataShipmentPackageCreationInterfaceSchema,
  SalesDataShipmentSearchResultInterfaceSchema,
  SalesDataShipmentTrackCreationInterfaceSchema,
  SalesDataShipmentTrackInterfaceSchema,
  SalesDataTransactionInterfaceSchema,
  SalesDataTransactionSearchResultInterfaceSchema,
  SalesRuleDataCouponGenerationSpecInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataCouponMassDeleteResultInterfaceSchema,
  SalesRuleDataCouponSearchResultInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SalesRuleDataRuleSearchResultInterfaceSchema,
  SharedCatalogDataSearchResultsInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  StoreDataGroupInterfaceSchema,
  StoreDataStoreConfigInterfaceSchema,
  StoreDataStoreInterfaceSchema,
  StoreDataWebsiteInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxClassSearchResultsInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRateSearchResultsInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
  TaxDataTaxRuleSearchResultsInterfaceSchema,
  TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
} from '../components'

export const v1Handler = new Hono()
  .delete(
    '/V1/addresses/:addressId',
    describeRoute({
      description: 'Delete customer address by ID.',
      operationId: 'customerAddressRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'addresses/{addressId}',
      tags: ['addresses/{addressId}'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'amazonPaymentAddressManagementV1GetBillingAddressPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'amazon-billing-address/{amazonOrderReferenceId}',
      tags: ['amazon-billing-address/{amazonOrderReferenceId}'],
    }),
    validator('param', type({ amazonOrderReferenceId: 'string' })),
    validator('json', type({ addressConsentToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    describeRoute({
      description: '',
      operationId: 'amazonPaymentAddressManagementV1GetShippingAddressPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'amazon-shipping-address/{amazonOrderReferenceId}',
      tags: ['amazon-shipping-address/{amazonOrderReferenceId}'],
    }),
    validator('param', type({ amazonOrderReferenceId: 'string' })),
    validator('json', type({ addressConsentToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/amazon/order-ref',
    describeRoute({
      description: '',
      operationId: 'amazonPaymentOrderInformationManagementV1RemoveOrderReferenceDelete',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'amazon/order-ref',
      tags: ['amazon/order-ref'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/analytics/link',
    describeRoute({
      description: '',
      operationId: 'analyticsLinkProviderV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsDataLinkInterfaceSchema) },
            'application/xml': { schema: resolver(AnalyticsDataLinkInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'analytics/link',
      tags: ['analytics/link'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer',
    describeRoute({
      description: 'Get all attribute metadata.',
      operationId: 'customerCustomerMetadataV1GetAllAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer',
      tags: ['attributeMetadata/customer'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    describeRoute({
      description: 'Retrieve attribute metadata.',
      operationId: 'customerCustomerMetadataV1GetAttributeMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/attribute/{attributeCode}',
      tags: ['attributeMetadata/customer/attribute/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    describeRoute({
      description: 'Get custom attributes metadata for the given data interface.',
      operationId: 'customerCustomerMetadataV1GetCustomAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/custom',
      tags: ['attributeMetadata/customer/custom'],
    }),
    validator('query', type({ 'dataInterfaceName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    describeRoute({
      description: 'Retrieve all attributes filtered by form code',
      operationId: 'customerCustomerMetadataV1GetAttributesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/form/{formCode}',
      tags: ['attributeMetadata/customer/form/{formCode}'],
    }),
    validator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress',
    describeRoute({
      description: 'Get all attribute metadata.',
      operationId: 'customerAddressMetadataV1GetAllAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress',
      tags: ['attributeMetadata/customerAddress'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    describeRoute({
      description: 'Retrieve attribute metadata.',
      operationId: 'customerAddressMetadataV1GetAttributeMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/attribute/{attributeCode}',
      tags: ['attributeMetadata/customerAddress/attribute/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    describeRoute({
      description: 'Get custom attributes metadata for the given data interface.',
      operationId: 'customerAddressMetadataV1GetCustomAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/custom',
      tags: ['attributeMetadata/customerAddress/custom'],
    }),
    validator('query', type({ 'dataInterfaceName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    describeRoute({
      description: 'Retrieve all attributes filtered by form code',
      operationId: 'customerAddressMetadataV1GetAttributesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/form/{formCode}',
      tags: ['attributeMetadata/customerAddress/form/{formCode}'],
    }),
    validator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    describeRoute({
      description: 'Get Bulk summary data with list of operations items full data.',
      operationId: 'asynchronousOperationsBulkStatusV1GetBulkDetailedStatusGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
              ),
            },
            'application/xml': {
              schema: resolver(
                AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/detailed-status',
      tags: ['bulk/{bulkUuid}/detailed-status'],
    }),
    validator('param', type({ bulkUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    describeRoute({
      description: 'Get operations count by bulk uuid and status.',
      operationId: 'asynchronousOperationsBulkStatusV1GetOperationsCountByBulkIdAndStatusGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/operation-status/{status}',
      tags: ['bulk/{bulkUuid}/operation-status/{status}'],
    }),
    validator(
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
  .get(
    '/V1/bulk/:bulkUuid/status',
    describeRoute({
      description: 'Get Bulk summary data with list of operations items short data.',
      operationId: 'asynchronousOperationsBulkStatusV1GetBulkShortStatusGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/status',
      tags: ['bulk/{bulkUuid}/status'],
    }),
    validator('param', type({ bulkUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/options/add',
    describeRoute({
      description: 'Add new option for bundle product',
      operationId: 'bundleProductOptionManagementV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/options/add',
      tags: ['bundle-products/options/add'],
    }),
    validator('json', type({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/options/types',
    describeRoute({
      description: 'Get all types for options for bundle products',
      operationId: 'bundleProductOptionTypeListV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(BundleDataOptionTypeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(BundleDataOptionTypeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/options/types',
      tags: ['bundle-products/options/types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/bundle-products/options/:optionId',
    describeRoute({
      description: 'Add new option for bundle product',
      operationId: 'bundleProductOptionManagementV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/options/{optionId}',
      tags: ['bundle-products/options/{optionId}'],
    }),
    validator('param', type({ optionId: 'string' })),
    validator('json', type({ option: BundleDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    describeRoute({
      description: 'Get all children for Bundle product',
      operationId: 'bundleProductLinkManagementV1GetChildrenGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BundleDataLinkInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(BundleDataLinkInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{productSku}/children',
      tags: ['bundle-products/{productSku}/children'],
    }),
    validator('param', type({ productSku: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'bundleProductLinkManagementV1SaveChildPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/links/{id}',
      tags: ['bundle-products/{sku}/links/{id}'],
    }),
    validator('param', type({ sku: 'string', id: 'string' })),
    validator('json', type({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    describeRoute({
      description: 'Add child product to specified Bundle option by product sku',
      operationId: 'bundleProductLinkManagementV1AddChildByProductSkuPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/links/{optionId}',
      tags: ['bundle-products/{sku}/links/{optionId}'],
    }),
    validator(
      'param',
      type({
        sku: 'string',
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ linkedProduct: BundleDataLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    describeRoute({
      description: 'Get all options for bundle product',
      operationId: 'bundleProductOptionRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BundleDataOptionInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(BundleDataOptionInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/all',
      tags: ['bundle-products/{sku}/options/all'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    describeRoute({
      description: 'Get option for bundle product',
      operationId: 'bundleProductOptionRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BundleDataOptionInterfaceSchema) },
            'application/xml': { schema: resolver(BundleDataOptionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Remove bundle option',
      operationId: 'bundleProductOptionRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Remove product from Bundle product option',
      operationId: 'bundleProductLinkManagementV1RemoveChildDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}/children/{childSku}',
      tags: ['bundle-products/{sku}/options/{optionId}/children/{childSku}'],
    }),
    validator(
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
  .post(
    '/V1/carts/',
    describeRoute({
      description: 'Creates an empty cart and quote for a guest.',
      operationId: 'quoteCartManagementV1CreateEmptyCartPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Cart ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Cart ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/',
      tags: ['carts/'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    describeRoute({
      description: '',
      operationId: 'giftCardAccountGuestGiftCardAccountManagementV1CheckGiftCardGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number')) },
            'application/xml': { schema: resolver(type('number')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}'],
    }),
    validator('param', type({ cartId: 'string', giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    describeRoute({
      description: '',
      operationId: 'giftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/giftCards',
      tags: ['carts/guest-carts/{cartId}/giftCards'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    describeRoute({
      description: 'Remove GiftCard Account entity',
      operationId: 'giftCardAccountGuestGiftCardAccountManagementV1DeleteByQuoteIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator('param', type({ cartId: 'string', giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/licence',
    describeRoute({
      description: 'Lists active checkout agreements.',
      operationId: 'checkoutAgreementsCheckoutAgreementsRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CheckoutAgreementsDataAgreementInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CheckoutAgreementsDataAgreementInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/licence',
      tags: ['carts/licence'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine',
    describeRoute({
      description: 'Returns information for the cart for a specified customer.',
      operationId: 'quoteCartManagementV1GetCartForCustomerGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine',
      tags: ['carts/mine'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine',
    describeRoute({
      description: 'Save quote',
      operationId: 'quoteCartRepositoryV1SavePut',
      responses: {
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine',
      tags: ['carts/mine'],
    }),
    validator('json', type({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine',
    describeRoute({
      description:
        'Creates an empty cart and quote for a specified customer if customer does not have a cart yet.',
      operationId: 'quoteCartManagementV1CreateEmptyCartForCustomerPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer').describe(
                  'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer').describe(
                  'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine',
      tags: ['carts/mine'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/balance/apply',
    describeRoute({
      description: 'Apply store credit.',
      operationId: 'customerBalanceBalanceManagementFromQuoteV1ApplyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/balance/apply',
      tags: ['carts/mine/balance/apply'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/balance/unapply',
    describeRoute({
      description: 'Unapply store credit.',
      operationId: 'customerBalanceBalanceManagementFromQuoteV1UnapplyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/balance/unapply',
      tags: ['carts/mine/balance/unapply'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/billing-address',
    describeRoute({
      description: 'Returns the billing address for a specified quote.',
      operationId: 'quoteBillingAddressManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/billing-address',
      tags: ['carts/mine/billing-address'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/billing-address',
    describeRoute({
      description: 'Assigns a specified billing address to a specified cart.',
      operationId: 'quoteBillingAddressManagementV1AssignPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Address ID.')),
            },
            'application/xml': { schema: resolver(type('number.integer').describe('Address ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/billing-address',
      tags: ['carts/mine/billing-address'],
    }),
    validator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    describeRoute({
      description: '',
      operationId: 'giftCardAccountGiftCardAccountManagementV1CheckGiftCardGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number')) },
            'application/xml': { schema: resolver(type('number')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/checkGiftCard/{giftCardCode}',
      tags: ['carts/mine/checkGiftCard/{giftCardCode}'],
    }),
    validator('param', type({ giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    describeRoute({
      description: '',
      operationId: 'temandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPost',
      responses: {
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/checkout-fields',
      tags: ['carts/mine/checkout-fields'],
    }),
    validator('json', type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/collect-totals',
    describeRoute({
      description: 'Set shipping/billing methods and additional data for cart and collect totals.',
      operationId: 'quoteCartTotalManagementV1CollectTotalsPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collect-totals',
      tags: ['carts/mine/collect-totals'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/search-request',
      tags: ['carts/mine/collection-point/search-request'],
    }),
    validator('json', type({ countryId: 'string', postcode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/collection-point/search-request',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointCartCollectionPointManagementV1DeleteSearchRequestDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/search-request',
      tags: ['carts/mine/collection-point/search-request'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/collection-point/search-result',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointCartCollectionPointManagementV1GetCollectionPointsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array(),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/search-result',
      tags: ['carts/mine/collection-point/search-result'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/collection-point/select',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/select',
      tags: ['carts/mine/collection-point/select'],
    }),
    validator('json', type({ entityId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/coupons',
    describeRoute({
      description: 'Returns information for a coupon in a specified cart.',
      operationId: 'quoteCouponManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/coupons',
      tags: ['carts/mine/coupons'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/coupons',
    describeRoute({
      description: 'Deletes a coupon from a specified cart.',
      operationId: 'quoteCouponManagementV1RemoveDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/coupons',
      tags: ['carts/mine/coupons'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    describeRoute({
      description: 'Adds a coupon by code to a specified cart.',
      operationId: 'quoteCouponManagementV1SetPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/coupons/{couponCode}',
      tags: ['carts/mine/coupons/{couponCode}'],
    }),
    validator('param', type({ couponCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/delivery-option',
    describeRoute({
      description: 'Handle selected delivery option.',
      operationId: 'temandoShippingQuoteCartDeliveryOptionManagementV1SavePost',
      responses: {
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/delivery-option',
      tags: ['carts/mine/delivery-option'],
    }),
    validator('json', type({ selectedOption: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    describeRoute({
      description: 'Estimate shipping by address and return list of available shipping methods',
      operationId: 'quoteShipmentEstimationV1EstimateByExtendedAddressPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/estimate-shipping-methods',
      tags: ['carts/mine/estimate-shipping-methods'],
    }),
    validator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    describeRoute({
      description: 'Estimate shipping',
      operationId: 'quoteShippingMethodManagementV1EstimateByAddressIdPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/estimate-shipping-methods-by-address-id',
      tags: ['carts/mine/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message',
    describeRoute({
      description: 'Return the gift message for a specified order.',
      operationId: 'giftMessageCartRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message',
      tags: ['carts/mine/gift-message'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/gift-message',
    describeRoute({
      description: 'Set the gift message for an entire order.',
      operationId: 'giftMessageCartRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message',
      tags: ['carts/mine/gift-message'],
    }),
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    describeRoute({
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      operationId: 'giftMessageItemRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      operationId: 'giftMessageItemRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
    }),
    validator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/giftCards',
    describeRoute({
      description: '',
      operationId: 'giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/giftCards',
      tags: ['carts/mine/giftCards'],
    }),
    validator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    describeRoute({
      description: 'Remove GiftCard Account entity',
      operationId: 'giftCardAccountGiftCardAccountManagementV1DeleteByQuoteIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/giftCards/{giftCardCode}',
      tags: ['carts/mine/giftCards/{giftCardCode}'],
    }),
    validator('param', type({ giftCardCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/items',
    describeRoute({
      description: 'Lists items that are assigned to a specified cart.',
      operationId: 'quoteCartItemRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items',
      tags: ['carts/mine/items'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/items',
    describeRoute({
      description: 'Add/update the specified cart item.',
      operationId: 'quoteCartItemRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items',
      tags: ['carts/mine/items'],
    }),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    describeRoute({
      description: 'Add/update the specified cart item.',
      operationId: 'quoteCartItemRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
    }),
    validator('param', type({ itemId: 'string' })),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    describeRoute({
      description: 'Removes the specified item from the specified cart.',
      operationId: 'quoteCartItemRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Places an order for a specified cart.',
      operationId: 'quoteCartManagementV1PlaceOrderPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/order',
      tags: ['carts/mine/order'],
    }),
    validator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/payment-information',
    describeRoute({
      description: 'Get payment information',
      operationId: 'checkoutPaymentInformationManagementV1GetPaymentInformationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/payment-information',
      tags: ['carts/mine/payment-information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/payment-information',
    describeRoute({
      description: 'Set payment information and place order for a specified cart.',
      operationId: 'checkoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/payment-information',
      tags: ['carts/mine/payment-information'],
    }),
    validator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/payment-methods',
    describeRoute({
      description:
        'Lists available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#PaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'quotePaymentMethodManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/payment-methods',
      tags: ['carts/mine/payment-methods'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/selected-payment-method',
    describeRoute({
      description: 'Returns the payment method for a specified shopping cart.',
      operationId: 'quotePaymentMethodManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/selected-payment-method',
      tags: ['carts/mine/selected-payment-method'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/mine/selected-payment-method',
    describeRoute({
      description: 'Adds a specified payment method to a specified shopping cart.',
      operationId: 'quotePaymentMethodManagementV1SetPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('redirect url or error message.')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('redirect url or error message.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/selected-payment-method',
      tags: ['carts/mine/selected-payment-method'],
    }),
    validator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    describeRoute({
      description: 'Set payment information for a specified cart.',
      operationId: 'checkoutPaymentInformationManagementV1SavePaymentInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/set-payment-information',
      tags: ['carts/mine/set-payment-information'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'checkoutShippingInformationManagementV1SaveAddressInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/shipping-information',
      tags: ['carts/mine/shipping-information'],
    }),
    validator('json', type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/shipping-methods',
    describeRoute({
      description: 'Lists applicable shipping methods for a specified quote.',
      operationId: 'quoteShippingMethodManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/shipping-methods',
      tags: ['carts/mine/shipping-methods'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/mine/totals',
    describeRoute({
      description: 'Returns quote totals data for a specified cart.',
      operationId: 'quoteCartTotalRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/totals',
      tags: ['carts/mine/totals'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/mine/totals-information',
    describeRoute({
      description: 'Calculate quote totals based on address and shipping method.',
      operationId: 'checkoutTotalsInformationManagementV1CalculatePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/totals-information',
      tags: ['carts/mine/totals-information'],
    }),
    validator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/search',
    describeRoute({
      description:
        'Enables administrative users to list carts that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#CartRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'quoteCartRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/search',
      tags: ['carts/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Enables an administrative user to return information for a specified cart.',
      operationId: 'quoteCartRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}',
      tags: ['carts/{cartId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Assigns a specified customer to a specified shopping cart.',
      operationId: 'quoteCartManagementV1AssignCustomerPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}',
      tags: ['carts/{cartId}'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Returns the billing address for a specified quote.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
    }),
    validator(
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
    describeRoute({
      description: 'Assigns a specified billing address to a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Address ID.')),
            },
            'application/xml': { schema: resolver(type('number.integer').describe('Address ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/coupons',
    describeRoute({
      description: 'Returns information for a coupon in a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
    }),
    validator(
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
    describeRoute({
      description: 'Deletes a coupon from a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
    }),
    validator(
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
    describeRoute({
      description: 'Adds a coupon by code to a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons/{couponCode}',
      tags: ['carts/{cartId}/coupons/{couponCode}'],
    }),
    validator(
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
    describeRoute({
      description: 'Estimate shipping by address and return list of available shipping methods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/estimate-shipping-methods',
      tags: ['carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    describeRoute({
      description: 'Estimate shipping',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['carts/{cartId}/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    describeRoute({
      description: 'Return the gift message for a specified order.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
    }),
    validator(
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
    describeRoute({
      description: 'Set the gift message for an entire order.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    describeRoute({
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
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
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    describeRoute({
      description: '',
      operationId: 'giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/giftCards',
      tags: ['carts/{cartId}/giftCards'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    describeRoute({
      description: 'Remove GiftCard Account entity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator(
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
    describeRoute({
      description: 'Lists items that are assigned to a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items',
      tags: ['carts/{cartId}/items'],
    }),
    validator(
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
    describeRoute({
      description: 'Add/update the specified cart item.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
    }),
    validator('param', type({ cartId: 'string', itemId: 'string' })),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    describeRoute({
      description: 'Removes the specified item from the specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Places an order for a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/order',
      tags: ['carts/{cartId}/order'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    describeRoute({
      description:
        'Lists available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#PaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/payment-methods',
      tags: ['carts/{cartId}/payment-methods'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns the payment method for a specified shopping cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
    }),
    validator(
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
    describeRoute({
      description: 'Adds a specified payment method to a specified shopping cart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('redirect url or error message.')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('redirect url or error message.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/shipping-information',
      tags: ['carts/{cartId}/shipping-information'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    describeRoute({
      description: 'Lists applicable shipping methods for a specified quote.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/shipping-methods',
      tags: ['carts/{cartId}/shipping-methods'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns quote totals data for a specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/totals',
      tags: ['carts/{cartId}/totals'],
    }),
    validator(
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
    describeRoute({
      description: 'Calculate quote totals based on address and shipping method.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/totals-information',
      tags: ['carts/{cartId}/totals-information'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    describeRoute({
      description: 'Return GiftCard Account cards',
      operationId: 'giftCardAccountGiftCardAccountManagementV1GetListByQuoteIdGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GiftCardAccountDataGiftCardAccountInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(GiftCardAccountDataGiftCardAccountInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{quoteId}/giftCards',
      tags: ['carts/{quoteId}/giftCards'],
    }),
    validator(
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
    describeRoute({
      description: 'Add/update the specified cart item.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{quoteId}/items',
      tags: ['carts/{quoteId}/items'],
    }),
    validator('param', type({ quoteId: 'string' })),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories',
    describeRoute({
      description: 'Retrieve list of categories',
      operationId: 'catalogCategoryManagementV1GetTreeGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataCategoryTreeInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataCategoryTreeInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories',
      tags: ['categories'],
    }),
    validator(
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
    describeRoute({
      description: 'Create category service',
      operationId: 'catalogCategoryRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories',
      tags: ['categories'],
    }),
    validator('json', type({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes',
    describeRoute({
      description: 'Retrieve all attributes for entity type',
      operationId: 'catalogCategoryAttributeRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataCategoryAttributeSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogDataCategoryAttributeSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes',
      tags: ['categories/attributes'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve specific attribute',
      operationId: 'catalogCategoryAttributeRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataCategoryAttributeInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataCategoryAttributeInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes/{attributeCode}',
      tags: ['categories/attributes/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    describeRoute({
      description: 'Retrieve list of attribute options',
      operationId: 'catalogCategoryAttributeOptionManagementV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(EavDataAttributeOptionInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(EavDataAttributeOptionInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes/{attributeCode}/options',
      tags: ['categories/attributes/{attributeCode}/options'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/list',
    describeRoute({
      description: 'Get category list',
      operationId: 'catalogCategoryListV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataCategorySearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogDataCategorySearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/list',
      tags: ['categories/list'],
    }),
    validator(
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
    describeRoute({
      description: 'Get info about category by category id',
      operationId: 'catalogCategoryRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}',
      tags: ['categories/{categoryId}'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Delete category by identifier',
      operationId: 'catalogCategoryRepositoryV1DeleteByIdentifierDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('Will returned True if deleted')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('Will returned True if deleted')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}',
      tags: ['categories/{categoryId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Move category',
      operationId: 'catalogCategoryManagementV1MovePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/move',
      tags: ['categories/{categoryId}/move'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ 'afterId?': 'number.integer', parentId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/categories/:categoryId/products',
    describeRoute({
      description: 'Get products assigned to category',
      operationId: 'catalogCategoryLinkManagementV1GetAssignedProductsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataCategoryProductLinkInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataCategoryProductLinkInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator(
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
    describeRoute({
      description: 'Assign a product to the required category',
      operationId: 'catalogCategoryLinkRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('will returned True if assigned')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('will returned True if assigned')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator('param', type({ categoryId: 'string' })),
    validator('json', type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/categories/:categoryId/products',
    describeRoute({
      description: 'Assign a product to the required category',
      operationId: 'catalogCategoryLinkRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('will returned True if assigned')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('will returned True if assigned')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator('param', type({ categoryId: 'string' })),
    validator('json', type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    describeRoute({
      description: 'Remove the product assignment from the category by category id and sku',
      operationId: 'catalogCategoryLinkRepositoryV1DeleteByIdsDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe('will returned True if products successfully deleted'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('boolean').describe('will returned True if products successfully deleted'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products/{sku}',
      tags: ['categories/{categoryId}/products/{sku}'],
    }),
    validator('param', type({ categoryId: 'string', sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/categories/:id',
    describeRoute({
      description: 'Create category service',
      operationId: 'catalogCategoryRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataCategoryInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{id}',
      tags: ['categories/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ category: CatalogDataCategoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsBlock',
    describeRoute({
      description: 'Save block.',
      operationId: 'cmsBlockRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataBlockInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataBlockInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock',
      tags: ['cmsBlock'],
    }),
    validator('json', type({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsBlock/search',
    describeRoute({
      description: 'Retrieve blocks matching the specified criteria.',
      operationId: 'cmsBlockRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataBlockSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataBlockSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/search',
      tags: ['cmsBlock/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve block.',
      operationId: 'cmsBlockRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataBlockInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataBlockInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete block by ID.',
      operationId: 'cmsBlockRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save block.',
      operationId: 'cmsBlockRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataBlockInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataBlockInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{id}',
      tags: ['cmsBlock/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ block: CmsDataBlockInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/cmsPage',
    describeRoute({
      description: 'Save page.',
      operationId: 'cmsPageRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataPageInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataPageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage',
      tags: ['cmsPage'],
    }),
    validator('json', type({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/search',
    describeRoute({
      description: 'Retrieve pages matching the specified criteria.',
      operationId: 'cmsPageRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataPageSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataPageSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/search',
      tags: ['cmsPage/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Save page.',
      operationId: 'cmsPageRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataPageInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataPageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{id}',
      tags: ['cmsPage/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ page: CmsDataPageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/cmsPage/:pageId',
    describeRoute({
      description: 'Retrieve page.',
      operationId: 'cmsPageRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CmsDataPageInterfaceSchema) },
            'application/xml': { schema: resolver(CmsDataPageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete page by ID.',
      operationId: 'cmsPageRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
    }),
    validator(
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
    describeRoute({
      description:
        'Returns the list of companies. The list is an array of objects, and detailed information about item attributes might not be included.',
      operationId: 'companyCompanyRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CompanyDataCompanySearchResultsInterfaceSchema),
            },
            'application/xml': { schema: resolver(CompanyDataCompanySearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/',
      tags: ['company/'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update a company account.',
      operationId: 'companyCompanyRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/',
      tags: ['company/'],
    }),
    validator('json', type({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/assignRoles',
    describeRoute({
      description: 'Change a role for a company user.',
      operationId: 'companyAclV1AssignRolesPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/assignRoles',
      tags: ['company/assignRoles'],
    }),
    validator(
      'json',
      type({ roles: type(CompanyDataRoleInterfaceSchema).array(), userId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/',
    describeRoute({
      description: 'Returns the list of roles and permissions for a specified company.',
      operationId: 'companyRoleRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataRoleSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataRoleSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/',
      tags: ['company/role/'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update a role for a selected company.',
      operationId: 'companyRoleRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataRoleInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataRoleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/',
      tags: ['company/role/'],
    }),
    validator('json', type({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/company/role/:id',
    describeRoute({
      description: 'Create or update a role for a selected company.',
      operationId: 'companyRoleRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataRoleInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataRoleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{id}',
      tags: ['company/role/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ role: CompanyDataRoleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/company/role/:roleId',
    describeRoute({
      description: 'Returns the list of permissions for a specified role.',
      operationId: 'companyRoleRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataRoleInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataRoleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}',
      tags: ['company/role/{roleId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete a role.',
      operationId: 'companyRoleRepositoryV1DeleteDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}',
      tags: ['company/role/{roleId}'],
    }),
    validator(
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
    describeRoute({
      description: 'View the list of company users assigned to a specified role.',
      operationId: 'companyAclV1GetUsersByRoleIdGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataCustomerInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataCustomerInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}/users',
      tags: ['company/role/{roleId}/users'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns company details.',
      operationId: 'companyCompanyRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update a company account.',
      operationId: 'companyCompanyRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataCompanyInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator('param', type({ companyId: 'string' })),
    validator('json', type({ company: CompanyDataCompanyInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/company/:companyId',
    describeRoute({
      description:
        'Delete a company. Customers belonging to a company are not deleted with this request.',
      operationId: 'companyCompanyRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns the list of credits for specified companies.',
      operationId: 'companyCreditCreditLimitRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/',
      tags: ['companyCredits/'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns data on the credit limit for a specified company.',
      operationId: 'companyCreditCreditLimitManagementV1GetCreditByCompanyIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/company/{companyId}',
      tags: ['companyCredits/company/{companyId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns the credit history for one or more companies.',
      operationId: 'companyCreditCreditHistoryManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CompanyCreditDataHistorySearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CompanyCreditDataHistorySearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/history',
      tags: ['companyCredits/history'],
    }),
    validator(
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
    describeRoute({
      description: 'Update the PO Number and/or comment for a Reimburse transaction.',
      operationId: 'companyCreditCreditHistoryManagementV1UpdatePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/history/{historyId}',
      tags: ['companyCredits/history/{historyId}'],
    }),
    validator(
      'param',
      type({
        historyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Returns data on the credit limit for a specified credit limit ID.',
      operationId: 'companyCreditCreditLimitRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}',
      tags: ['companyCredits/{creditId}'],
    }),
    validator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        "Decreases the company credit with an Update, Reimburse, or Purchase transaction. This transaction increases company's outstanding balance and decreases company's available credit.",
      operationId: 'companyCreditCreditBalanceManagementV1DecreasePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}/decreaseBalance',
      tags: ['companyCredits/{creditId}/decreaseBalance'],
    }),
    validator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        "Increases the company credit with an Allocate, Update, Refund, Revert, or Reimburse transaction. This transaction decreases company's outstanding balance and increases company's available credit.",
      operationId: 'companyCreditCreditBalanceManagementV1IncreasePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}/increaseBalance',
      tags: ['companyCredits/{creditId}/increaseBalance'],
    }),
    validator(
      'param',
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'Update the following company credit attributes: credit currency, credit limit and setting to exceed credit.',
      operationId: 'companyCreditCreditLimitRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyCreditDataCreditLimitInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{id}',
      tags: ['companyCredits/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/configurable-products/variation',
    describeRoute({
      description: 'Generate variation based on same product',
      operationId: 'configurableProductConfigurableProductManagementV1GenerateVariationPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/variation',
      tags: ['configurable-products/variation'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'configurableProductLinkManagementV1AddChildPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/child',
      tags: ['configurable-products/{sku}/child'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ childSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/children',
    describeRoute({
      description: 'Get all children for Configurable product',
      operationId: 'configurableProductLinkManagementV1GetChildrenGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/children',
      tags: ['configurable-products/{sku}/children'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    describeRoute({
      description: 'Remove configurable product option',
      operationId: 'configurableProductLinkManagementV1RemoveChildDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/children/{childSku}',
      tags: ['configurable-products/{sku}/children/{childSku}'],
    }),
    validator('param', type({ sku: 'string', childSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/configurable-products/:sku/options',
    describeRoute({
      description: 'Save option',
      operationId: 'configurableProductOptionRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options',
      tags: ['configurable-products/{sku}/options'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    describeRoute({
      description: 'Get all options for configurable product',
      operationId: 'configurableProductOptionRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(ConfigurableProductDataOptionInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(ConfigurableProductDataOptionInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/all',
      tags: ['configurable-products/{sku}/options/all'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    describeRoute({
      description: 'Get option for configurable product',
      operationId: 'configurableProductOptionRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ConfigurableProductDataOptionInterfaceSchema) },
            'application/xml': { schema: resolver(ConfigurableProductDataOptionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save option',
      operationId: 'configurableProductOptionRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator('param', type({ sku: 'string', id: 'string' })),
    validator('json', type({ option: ConfigurableProductDataOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    describeRoute({
      description: 'Remove option from configurable product',
      operationId: 'configurableProductOptionRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save a coupon.',
      operationId: 'salesRuleCouponRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons',
      tags: ['coupons'],
    }),
    validator('json', type({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByCodes',
    describeRoute({
      description: 'Delete coupon by coupon codes.',
      operationId: 'salesRuleCouponManagementV1DeleteByCodesPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/deleteByCodes',
      tags: ['coupons/deleteByCodes'],
    }),
    validator('json', type({ codes: 'string[]', 'ignoreInvalidCoupons?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/deleteByIds',
    describeRoute({
      description: 'Delete coupon by coupon ids.',
      operationId: 'salesRuleCouponManagementV1DeleteByIdsPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/deleteByIds',
      tags: ['coupons/deleteByIds'],
    }),
    validator('json', type({ ids: 'number.integer[]', 'ignoreInvalidCoupons?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/coupons/generate',
    describeRoute({
      description: 'Generate coupon for a rule',
      operationId: 'salesRuleCouponManagementV1GeneratePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/generate',
      tags: ['coupons/generate'],
    }),
    validator('json', type({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/coupons/search',
    describeRoute({
      description:
        'Retrieve a coupon using the specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CouponRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesRuleCouponRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesRuleDataCouponSearchResultInterfaceSchema),
            },
            'application/xml': { schema: resolver(SalesRuleDataCouponSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/search',
      tags: ['coupons/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Get coupon by coupon id.',
      operationId: 'salesRuleCouponRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save a coupon.',
      operationId: 'salesRuleCouponRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataCouponInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator('param', type({ couponId: 'string' })),
    validator('json', type({ coupon: SalesRuleDataCouponInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/coupons/:couponId',
    describeRoute({
      description: 'Delete coupon by coupon id.',
      operationId: 'salesRuleCouponRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified credit memo.',
      operationId: 'salesCreditmemoRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo',
      tags: ['creditmemo'],
    }),
    validator('json', type({ entity: SalesDataCreditmemoInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/refund',
    describeRoute({
      description: 'Prepare creditmemo to refund and save it.',
      operationId: 'salesCreditmemoManagementV1RefundPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/refund',
      tags: ['creditmemo/refund'],
    }),
    validator(
      'json',
      type({ creditmemo: SalesDataCreditmemoInterfaceSchema, 'offlineRequested?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/creditmemo/:id',
    describeRoute({
      description: 'Loads a specified credit memo.',
      operationId: 'salesCreditmemoRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataCreditmemoInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}',
      tags: ['creditmemo/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Cancels a specified credit memo.',
      operationId: 'salesCreditmemoManagementV1CancelPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}',
      tags: ['creditmemo/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Lists comments for a specified credit memo.',
      operationId: 'salesCreditmemoManagementV1GetCommentsListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataCreditmemoCommentSearchResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesDataCreditmemoCommentSearchResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified entity.',
      operationId: 'salesCreditmemoCommentRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataCreditmemoCommentInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataCreditmemoCommentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ entity: SalesDataCreditmemoCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/creditmemo/:id/emails',
    describeRoute({
      description: 'Emails a user a specified credit memo.',
      operationId: 'salesCreditmemoManagementV1NotifyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/emails',
      tags: ['creditmemo/{id}/emails'],
    }),
    validator(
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
    describeRoute({
      description:
        'Lists credit memos that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CreditmemoRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesCreditmemoRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataCreditmemoSearchResultInterfaceSchema),
            },
            'application/xml': { schema: resolver(SalesDataCreditmemoSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemos',
      tags: ['creditmemos'],
    }),
    validator(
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
    describeRoute({
      description: 'Save customer group.',
      operationId: 'customerGroupRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups',
      tags: ['customerGroups'],
    }),
    validator('json', type({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customerGroups/default',
    describeRoute({
      description: 'Get default customer group.',
      operationId: 'customerGroupManagementV1GetDefaultGroupGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default',
      tags: ['customerGroups/default'],
    }),
    validator(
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
    describeRoute({
      description: 'Set system default customer group.',
      operationId: 'customerCustomerGroupConfigV1SetDefaultCustomerGroupPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default/{id}',
      tags: ['customerGroups/default/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Get default customer group.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default/{storeId}',
      tags: ['customerGroups/default/{storeId}'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve customer groups. The list of groups can be filtered to exclude the NOT_LOGGED_IN group using the first parameter and/or it can be filtered by tax class. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#GroupRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'customerGroupRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/search',
      tags: ['customerGroups/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Get customer group by group ID.',
      operationId: 'customerGroupRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save customer group.',
      operationId: 'customerGroupRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataGroupInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ group: CustomerDataGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customerGroups/:id',
    describeRoute({
      description: 'Delete customer group by ID.',
      operationId: 'customerGroupRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Check if customer group can be deleted.',
      operationId: 'customerGroupManagementV1IsReadonlyGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}/permissions',
      tags: ['customerGroups/{id}/permissions'],
    }),
    validator(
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
    describeRoute({
      description:
        'Create customer account. Perform necessary business operations like sending email.',
      operationId: 'customerAccountManagementV1CreateAccountPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers',
      tags: ['customers'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve customer address.',
      operationId: 'customerAddressRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/addresses/{addressId}',
      tags: ['customers/addresses/{addressId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Resend confirmation email.',
      operationId: 'customerAccountManagementV1ResendConfirmationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/confirm',
      tags: ['customers/confirm'],
    }),
    validator(
      'json',
      type({ email: 'string', 'redirectUrl?': 'string', websiteId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/isEmailAvailable',
    describeRoute({
      description: 'Check if given email is associated with a customer account in given website.',
      operationId: 'customerAccountManagementV1IsEmailAvailablePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/isEmailAvailable',
      tags: ['customers/isEmailAvailable'],
    }),
    validator(
      'json',
      type({
        customerEmail: 'string',
        'websiteId?': type('number.integer').describe('If not set, will use the current websiteId'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/me',
    describeRoute({
      description: 'Get customer by Customer ID.',
      operationId: 'customerCustomerRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me',
      tags: ['customers/me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me',
    describeRoute({
      description: 'Create or update a customer.',
      operationId: 'customerCustomerRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me',
      tags: ['customers/me'],
    }),
    validator(
      'json',
      type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/activate',
    describeRoute({
      description: 'Activate a customer account using a key that was sent in a confirmation email.',
      operationId: 'customerAccountManagementV1ActivateByIdPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/activate',
      tags: ['customers/me/activate'],
    }),
    validator('json', type({ confirmationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/me/billingAddress',
    describeRoute({
      description: 'Retrieve default billing address for the given customerId.',
      operationId: 'customerAccountManagementV1GetDefaultBillingAddressGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/billingAddress',
      tags: ['customers/me/billingAddress'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/me/password',
    describeRoute({
      description: 'Change customer password.',
      operationId: 'customerAccountManagementV1ChangePasswordByIdPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/password',
      tags: ['customers/me/password'],
    }),
    validator('json', type({ currentPassword: 'string', newPassword: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/me/shippingAddress',
    describeRoute({
      description: 'Retrieve default shipping address for the given customerId.',
      operationId: 'customerAccountManagementV1GetDefaultShippingAddressGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/shippingAddress',
      tags: ['customers/me/shippingAddress'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/customers/password',
    describeRoute({
      description: 'Send an email to the customer with a password reset link.',
      operationId: 'customerAccountManagementV1InitiatePasswordResetPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/password',
      tags: ['customers/password'],
    }),
    validator(
      'json',
      type({ email: 'string', template: 'string', 'websiteId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/customers/resetPassword',
    describeRoute({
      description: 'Reset customer password.',
      operationId: 'customerAccountManagementV1ResetPasswordPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/resetPassword',
      tags: ['customers/resetPassword'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve customers which match a specified criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CustomerRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'customerCustomerRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CustomerDataCustomerSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CustomerDataCustomerSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/search',
      tags: ['customers/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Validate customer data.',
      operationId: 'customerAccountManagementV1ValidatePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataValidationResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataValidationResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/validate',
      tags: ['customers/validate'],
    }),
    validator('json', type({ customer: CustomerDataCustomerInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    describeRoute({
      description: 'Get customer by Customer ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update a customer.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator('param', type({ customerId: 'string' })),
    validator(
      'json',
      type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/customers/:customerId',
    describeRoute({
      description: 'Delete customer by Customer ID.',
      operationId: 'customerCustomerRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve default billing address for the given customerId.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/billingAddress',
      tags: ['customers/{customerId}/billingAddress'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates an empty cart and quote for a specified customer if customer does not have a cart yet.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer').describe(
                  'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer').describe(
                  'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/carts',
      tags: ['customers/{customerId}/carts'],
    }),
    validator(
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
    describeRoute({
      description: 'Gets the account confirmation status.',
      operationId: 'customerAccountManagementV1GetConfirmationStatusGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/confirm',
      tags: ['customers/{customerId}/confirm'],
    }),
    validator(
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
    describeRoute({
      description: 'Check if password reset token is valid.',
      operationId: 'customerAccountManagementV1ValidateResetPasswordLinkTokenGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('True if the token is valid')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('True if the token is valid')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
      tags: ['customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}'],
    }),
    validator(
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
    describeRoute({
      description: 'Check if customer can be deleted.',
      operationId: 'customerAccountManagementV1IsReadonlyGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/permissions/readonly',
      tags: ['customers/{customerId}/permissions/readonly'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve default shipping address for the given customerId.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/shippingAddress',
      tags: ['customers/{customerId}/shippingAddress'],
    }),
    validator(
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
    describeRoute({
      description: 'Activate a customer account using a key that was sent in a confirmation email.',
      operationId: 'customerAccountManagementV1ActivatePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataCustomerInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{email}/activate',
      tags: ['customers/{email}/activate'],
    }),
    validator('param', type({ email: 'string' })),
    validator('json', type({ confirmationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/directory/countries',
    describeRoute({
      description: 'Get all countries and regions information for the store.',
      operationId: 'directoryCountryInformationAcquirerV1GetCountriesInfoGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(DirectoryDataCountryInformationInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(DirectoryDataCountryInformationInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'directory/countries',
      tags: ['directory/countries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/directory/countries/:countryId',
    describeRoute({
      description: 'Get country and region information for the store.',
      operationId: 'directoryCountryInformationAcquirerV1GetCountryInfoGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DirectoryDataCountryInformationInterfaceSchema),
            },
            'application/xml': { schema: resolver(DirectoryDataCountryInformationInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'directory/countries/{countryId}',
      tags: ['directory/countries/{countryId}'],
    }),
    validator('param', type({ countryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/directory/currency',
    describeRoute({
      description: 'Get currency information for the store.',
      operationId: 'directoryCurrencyInformationAcquirerV1GetCurrencyInfoGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DirectoryDataCurrencyInformationInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(DirectoryDataCurrencyInformationInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'directory/currency',
      tags: ['directory/currency'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/eav/attribute-sets',
    describeRoute({
      description: 'Create attribute set from data',
      operationId: 'eavAttributeSetManagementV1CreatePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets',
      tags: ['eav/attribute-sets'],
    }),
    validator(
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
    describeRoute({
      description:
        'Retrieve list of Attribute Sets This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#AttributeSetRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'eavAttributeSetRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EavDataAttributeSetSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(EavDataAttributeSetSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/list',
      tags: ['eav/attribute-sets/list'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve attribute set information based on given ID',
      operationId: 'eavAttributeSetRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save attribute set data',
      operationId: 'eavAttributeSetRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator('param', type({ attributeSetId: 'string' })),
    validator('json', type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    describeRoute({
      description: 'Remove attribute set by given ID',
      operationId: 'eavAttributeSetRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Return list of gift wrapping data objects based on search criteria',
      operationId: 'giftWrappingWrappingRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GiftWrappingDataWrappingSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(GiftWrappingDataWrappingSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings',
      tags: ['gift-wrappings'],
    }),
    validator(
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
    describeRoute({
      description: 'Create/Update new gift wrapping with data object values',
      operationId: 'giftWrappingWrappingRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
            'application/xml': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings',
      tags: ['gift-wrappings'],
    }),
    validator(
      'json',
      type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/gift-wrappings/:id',
    describeRoute({
      description: 'Return data object for specified wrapping ID and store.',
      operationId: 'giftWrappingWrappingRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
            'application/xml': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Delete gift wrapping',
      operationId: 'giftWrappingWrappingRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create/Update new gift wrapping with data object values',
      operationId: 'giftWrappingWrappingRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
            'application/xml': { schema: resolver(GiftWrappingDataWrappingInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{wrappingId}',
      tags: ['gift-wrappings/{wrappingId}'],
    }),
    validator('param', type({ wrappingId: 'string' })),
    validator(
      'json',
      type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    describeRoute({
      description: 'Estimate shipping',
      operationId: 'giftRegistryShippingMethodManagementV1EstimateByRegistryIdPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'giftregistry/mine/estimate-shipping-methods',
      tags: ['giftregistry/mine/estimate-shipping-methods'],
    }),
    validator(
      'json',
      type({ registryId: type('number.integer').describe('The estimate registry id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts',
    describeRoute({
      description:
        'Enable an customer or guest user to create an empty cart and quote for an anonymous customer.',
      operationId: 'quoteGuestCartManagementV1CreateEmptyCartPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string').describe('Cart ID.')) },
            'application/xml': { schema: resolver(type('string').describe('Cart ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts',
      tags: ['guest-carts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId',
    describeRoute({
      description: 'Enable a guest user to return information for a specified cart.',
      operationId: 'quoteGuestCartRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId',
    describeRoute({
      description: 'Assign a specified customer to a specified shopping cart.',
      operationId: 'quoteGuestCartManagementV1AssignCustomerPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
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
    describeRoute({
      description: 'Return the billing address for a specified quote.',
      operationId: 'quoteGuestBillingAddressManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    describeRoute({
      description: 'Assign a specified billing address to a specified cart.',
      operationId: 'quoteGuestBillingAddressManagementV1AssignPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Address ID.')),
            },
            'application/xml': { schema: resolver(type('number.integer').describe('Address ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    describeRoute({
      description: '',
      operationId: 'temandoShippingQuoteGuestCartCheckoutFieldManagementV1SaveCheckoutFieldsPost',
      responses: {
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/checkout-fields',
      tags: ['guest-carts/{cartId}/checkout-fields'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    describeRoute({
      description:
        'Set shipping/billing methods and additional data for cart and collect totals for guest.',
      operationId: 'quoteGuestCartTotalManagementV1CollectTotalsPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collect-totals',
      tags: ['guest-carts/{cartId}/collect-totals'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointGuestCartCollectionPointManagementV1SaveSearchRequestPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ countryId: 'string', postcode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointGuestCartCollectionPointManagementV1DeleteSearchRequestDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointGuestCartCollectionPointManagementV1GetCollectionPointsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array(),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-result',
      tags: ['guest-carts/{cartId}/collection-point/search-result'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    describeRoute({
      description: '',
      operationId:
        'temandoShippingCollectionPointGuestCartCollectionPointManagementV1SelectCollectionPointPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/select',
      tags: ['guest-carts/{cartId}/collection-point/select'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ entityId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    describeRoute({
      description: 'Return information for a coupon in a specified cart.',
      operationId: 'quoteGuestCouponManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('The coupon code data.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    describeRoute({
      description: 'Delete a coupon from a specified cart.',
      operationId: 'quoteGuestCouponManagementV1RemoveDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    describeRoute({
      description: 'Add a coupon by code to a specified cart.',
      operationId: 'quoteGuestCouponManagementV1SetPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons/{couponCode}',
      tags: ['guest-carts/{cartId}/coupons/{couponCode}'],
    }),
    validator('param', type({ cartId: 'string', couponCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    describeRoute({
      description: 'Handle selected delivery option.',
      operationId: 'temandoShippingQuoteGuestCartDeliveryOptionManagementV1SavePost',
      responses: {
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/delivery-option',
      tags: ['guest-carts/{cartId}/delivery-option'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ selectedOption: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    describeRoute({
      description: 'Estimate shipping by address and return list of available shipping methods',
      operationId: 'quoteGuestShipmentEstimationV1EstimateByExtendedAddressPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/estimate-shipping-methods',
      tags: ['guest-carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    describeRoute({
      description: 'Return the gift message for a specified order.',
      operationId: 'giftMessageGuestCartRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    describeRoute({
      description: 'Set the gift message for an entire order.',
      operationId: 'giftMessageGuestCartRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    describeRoute({
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      operationId: 'giftMessageGuestItemRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
            'application/xml': { schema: resolver(GiftMessageDataMessageInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      operationId: 'giftMessageGuestItemRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
      'param',
      type({
        cartId: 'string',
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/items',
    describeRoute({
      description: 'List items that are assigned to a specified cart.',
      operationId: 'quoteGuestCartItemRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/items',
    describeRoute({
      description: 'Add/update the specified cart item.',
      operationId: 'quoteGuestCartItemRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    describeRoute({
      description: 'Add/update the specified cart item.',
      operationId: 'quoteGuestCartItemRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataCartItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
    }),
    validator('param', type({ cartId: 'string', itemId: 'string' })),
    validator('json', type({ cartItem: QuoteDataCartItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    describeRoute({
      description: 'Remove the specified item from the specified cart.',
      operationId: 'quoteGuestCartItemRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Place an order for a specified cart.',
      operationId: 'quoteGuestCartManagementV1PlaceOrderPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/order',
      tags: ['guest-carts/{cartId}/order'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    describeRoute({
      description: 'Get payment information',
      operationId: 'checkoutGuestPaymentInformationManagementV1GetPaymentInformationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    describeRoute({
      description: 'Set payment information and place order for a specified cart.',
      operationId:
        'checkoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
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
    describeRoute({
      description:
        'List available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#GuestPaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'quoteGuestPaymentMethodManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataPaymentMethodInterfaceSchema)
                  .array()
                  .describe('Array of payment methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-methods',
      tags: ['guest-carts/{cartId}/payment-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    describeRoute({
      description: 'Return the payment method for a specified shopping cart.',
      operationId: 'quoteGuestPaymentMethodManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataPaymentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    describeRoute({
      description: 'Add a specified payment method to a specified shopping cart.',
      operationId: 'quoteGuestPaymentMethodManagementV1SetPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Payment method ID.')),
            },
            'application/xml': {
              schema: resolver(type('number.integer').describe('Payment method ID.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ method: QuoteDataPaymentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    describeRoute({
      description: 'Set payment information for a specified cart.',
      operationId: 'checkoutGuestPaymentInformationManagementV1SavePaymentInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/set-payment-information',
      tags: ['guest-carts/{cartId}/set-payment-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'checkoutGuestShippingInformationManagementV1SaveAddressInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/shipping-information',
      tags: ['guest-carts/{cartId}/shipping-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    describeRoute({
      description: 'List applicable shipping methods for a specified quote.',
      operationId: 'quoteGuestShippingMethodManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/shipping-methods',
      tags: ['guest-carts/{cartId}/shipping-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/guest-carts/:cartId/totals',
    describeRoute({
      description: 'Return quote totals data for a specified cart.',
      operationId: 'quoteGuestCartTotalRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/totals',
      tags: ['guest-carts/{cartId}/totals'],
    }),
    validator('param', type({ cartId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    describeRoute({
      description: 'Calculate quote totals based on address and shipping method.',
      operationId: 'checkoutGuestTotalsInformationManagementV1CalculatePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/totals-information',
      tags: ['guest-carts/{cartId}/totals-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    describeRoute({
      description: 'Estimate shipping',
      operationId: 'giftRegistryGuestCartShippingMethodManagementV1EstimateByRegistryIdPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-giftregistry/{cartId}/estimate-shipping-methods',
      tags: ['guest-giftregistry/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
      'json',
      type({ registryId: type('number.integer').describe('The estimate registry id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/hierarchy/move/:id',
    describeRoute({
      description: 'Moves teams and users within the company structure.',
      operationId: 'companyCompanyHierarchyV1MoveNodePut',
      responses: {
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'hierarchy/move/{id}',
      tags: ['hierarchy/move/{id}'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ newParentId: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/hierarchy/:id',
    describeRoute({
      description: 'Returns the list of teams and company users in the company structure.',
      operationId: 'companyCompanyHierarchyV1GetCompanyHierarchyGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CompanyDataHierarchyInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CompanyDataHierarchyInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'hierarchy/{id}',
      tags: ['hierarchy/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create access token for admin given the admin credentials.',
      operationId: 'integrationAdminTokenServiceV1CreateAdminAccessTokenPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string').describe('Token created')) },
            'application/xml': { schema: resolver(type('string').describe('Token created')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'integration/admin/token',
      tags: ['integration/admin/token'],
    }),
    validator('json', type({ password: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/integration/customer/token',
    describeRoute({
      description: 'Create access token for admin given the customer credentials.',
      operationId: 'integrationCustomerTokenServiceV1CreateCustomerAccessTokenPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string').describe('Token created')) },
            'application/xml': { schema: resolver(type('string').describe('Token created')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'integration/customer/token',
      tags: ['integration/customer/token'],
    }),
    validator('json', type({ password: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    describeRoute({
      description: 'Create refund for invoice',
      operationId: 'salesRefundInvoiceV1ExecutePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoice/{invoiceId}/refund',
      tags: ['invoice/{invoiceId}/refund'],
    }),
    validator(
      'param',
      type({
        invoiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'Lists invoices that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#InvoiceRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesInvoiceRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataInvoiceSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataInvoiceSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices',
      tags: ['invoices'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified invoice.',
      operationId: 'salesInvoiceRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataInvoiceInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataInvoiceInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/',
      tags: ['invoices/'],
    }),
    validator('json', type({ entity: SalesDataInvoiceInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/invoices/comments',
    describeRoute({
      description: 'Performs persist operations for a specified invoice comment.',
      operationId: 'salesInvoiceCommentRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataInvoiceCommentInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataInvoiceCommentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/comments',
      tags: ['invoices/comments'],
    }),
    validator('json', type({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/invoices/:id',
    describeRoute({
      description: 'Loads a specified invoice.',
      operationId: 'salesInvoiceRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataInvoiceInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataInvoiceInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}',
      tags: ['invoices/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Sets invoice capture.',
      operationId: 'salesInvoiceManagementV1SetCapturePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/capture',
      tags: ['invoices/{id}/capture'],
    }),
    validator(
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
    describeRoute({
      description: 'Lists comments for a specified invoice.',
      operationId: 'salesInvoiceManagementV1GetCommentsListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataInvoiceCommentSearchResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesDataInvoiceCommentSearchResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/comments',
      tags: ['invoices/{id}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Emails a user a specified invoice.',
      operationId: 'salesInvoiceManagementV1NotifyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/emails',
      tags: ['invoices/{id}/emails'],
    }),
    validator(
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
    describeRoute({
      description: 'Voids a specified invoice.',
      operationId: 'salesInvoiceManagementV1SetVoidPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/void',
      tags: ['invoices/{id}/void'],
    }),
    validator(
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
    '/V1/modules',
    describeRoute({
      description: 'Returns an array of enabled modules',
      operationId: 'backendModuleServiceV1GetModulesGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'modules',
      tags: ['modules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/billing-address',
    describeRoute({
      description: 'Returns the billing address for a specified quote.',
      operationId: 'negotiableQuoteBillingAddressManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataAddressInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
    }),
    validator(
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
    describeRoute({
      description: 'Assigns a specified billing address to a specified cart.',
      operationId: 'negotiableQuoteBillingAddressManagementV1AssignPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Address ID.')),
            },
            'application/xml': { schema: resolver(type('number.integer').describe('Address ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    describeRoute({
      description: 'Deletes a coupon from a specified cart.',
      operationId: 'negotiableQuoteCouponManagementV1RemoveDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/coupons',
      tags: ['negotiable-carts/{cartId}/coupons'],
    }),
    validator(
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
    describeRoute({
      description: 'Adds a coupon by code to a specified cart.',
      operationId: 'negotiableQuoteCouponManagementV1SetPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/coupons/{couponCode}',
      tags: ['negotiable-carts/{cartId}/coupons/{couponCode}'],
    }),
    validator(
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
    describeRoute({
      description: 'Estimate shipping by address and return list of available shipping methods',
      operationId: 'negotiableQuoteShipmentEstimationV1EstimateByExtendedAddressPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator('json', type({ address: QuoteDataAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    describeRoute({
      description: 'Estimate shipping',
      operationId: 'negotiableQuoteShippingMethodManagementV1EstimateByAddressIdPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(QuoteDataShippingMethodInterfaceSchema)
                  .array()
                  .describe('An array of shipping methods.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ addressId: type('number.integer').describe('The estimate address id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    describeRoute({
      description: '',
      operationId: 'negotiableQuoteGiftCardAccountManagementV1SaveByQuoteIdPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/giftCards',
      tags: ['negotiable-carts/{cartId}/giftCards'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    describeRoute({
      description: 'Remove GiftCard Account entity',
      operationId: 'negotiableQuoteGiftCardAccountManagementV1DeleteByQuoteIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['negotiable-carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator(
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
    describeRoute({
      description: 'Get payment information',
      operationId: 'negotiableQuotePaymentInformationManagementV1GetPaymentInformationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
    }),
    validator(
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
    describeRoute({
      description: 'Set payment information and place order for a specified cart.',
      operationId:
        'negotiableQuotePaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Set payment information for a specified cart.',
      operationId: 'negotiableQuotePaymentInformationManagementV1SavePaymentInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/set-payment-information',
      tags: ['negotiable-carts/{cartId}/set-payment-information'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'negotiableQuoteShippingInformationManagementV1SaveAddressInformationPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
            'application/xml': { schema: resolver(CheckoutDataPaymentDetailsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/shipping-information',
      tags: ['negotiable-carts/{cartId}/shipping-information'],
    }),
    validator(
      'param',
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    describeRoute({
      description: 'Returns quote totals data for a specified cart.',
      operationId: 'negotiableQuoteCartTotalRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
            'application/xml': { schema: resolver(QuoteDataTotalsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/totals',
      tags: ['negotiable-carts/{cartId}/totals'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns content for one or more files attached on the quote comment.',
      operationId: 'negotiableQuoteAttachmentContentManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/attachmentContent',
      tags: ['negotiableQuote/attachmentContent'],
    }),
    validator(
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
    describeRoute({
      description:
        'Decline the B2B quote. All custom pricing will be removed from this quote. The buyer will be able to place an order using their standard catalog prices and discounts.',
      operationId: 'negotiableQuoteNegotiableQuoteManagementV1DeclinePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/decline',
      tags: ['negotiableQuote/decline'],
    }),
    validator('json', type({ quoteId: 'number.integer', reason: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    describeRoute({
      description:
        "Refreshes item prices, taxes, discounts, cart rules in the negotiable quote as per the latest changes in the catalog / shared catalog and in the price rules. Depending on the negotiable quote state and totals, all or just some of quote numbers will be recalculated. 'Update Prices' parameter forces refresh on any quote that is not locked for admin user, including the quotes with a negotiated price. The request can be applied to one or more quotes at the same time.",
      operationId: 'negotiableQuoteNegotiableQuotePriceManagementV1PricesUpdatedPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/pricesUpdated',
      tags: ['negotiableQuote/pricesUpdated'],
    }),
    validator('json', type({ quoteIds: 'number.integer[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/negotiableQuote/request',
    describeRoute({
      description:
        'Create a B2B quote based on a regular Magento quote. If the B2B quote requires a shipping address (for negotiation or tax calculations), add it to the regular quote before you create a B2B quote.',
      operationId: 'negotiableQuoteNegotiableQuoteManagementV1CreatePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/request',
      tags: ['negotiableQuote/request'],
    }),
    validator(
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
    describeRoute({
      description:
        "Submit the B2B quote to the customer. The quote status for the customer will be changed to 'Updated', and the customer can work with the quote.",
      operationId: 'negotiableQuoteNegotiableQuoteManagementV1AdminSendPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/submitToCustomer',
      tags: ['negotiableQuote/submitToCustomer'],
    }),
    validator(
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
    describeRoute({
      description: 'Save quote',
      operationId: 'negotiableQuoteNegotiableCartRepositoryV1SavePut',
      responses: {
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}',
      tags: ['negotiableQuote/{quoteId}'],
    }),
    validator('param', type({ quoteId: 'string' })),
    validator('json', type({ quote: QuoteDataCartInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    describeRoute({
      description: 'Returns comments for a specified negotiable quote.',
      operationId: 'negotiableQuoteCommentLocatorV1GetListForQuoteGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(NegotiableQuoteDataCommentInterfaceSchema)
                  .array()
                  .describe('An array of quote comments.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(NegotiableQuoteDataCommentInterfaceSchema)
                  .array()
                  .describe('An array of quote comments.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}/comments',
      tags: ['negotiableQuote/{quoteId}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Updates the shipping method on a negotiable quote.',
      operationId: 'negotiableQuoteNegotiableQuoteShippingManagementV1SetShippingMethodPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}/shippingMethod',
      tags: ['negotiableQuote/{quoteId}/shippingMethod'],
    }),
    validator(
      'param',
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ shippingMethod: type('string').describe('The shipping method code.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/order/:orderId/invoice',
    describeRoute({
      description: '',
      operationId: 'salesInvoiceOrderV1ExecutePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/invoice',
      tags: ['order/{orderId}/invoice'],
    }),
    validator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Create offline refund for order',
      operationId: 'salesRefundOrderV1ExecutePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/refund',
      tags: ['order/{orderId}/refund'],
    }),
    validator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Creates new Shipment for given Order.',
      operationId: 'salesShipOrderV1ExecutePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('Id of created Shipment.')),
            },
            'application/xml': {
              schema: resolver(type('number.integer').describe('Id of created Shipment.')),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/ship',
      tags: ['order/{orderId}/ship'],
    }),
    validator(
      'param',
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'Lists orders that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#OrderRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesOrderRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders',
      tags: ['orders'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified order.',
      operationId: 'salesOrderRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/',
      tags: ['orders/'],
    }),
    validator('json', type({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/orders/create',
    describeRoute({
      description: 'Performs persist operations for a specified order.',
      operationId: 'salesOrderRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/create',
      tags: ['orders/create'],
    }),
    validator('json', type({ entity: SalesDataOrderInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/orders/items',
    describeRoute({
      description:
        'Lists order items that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#OrderItemRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesOrderItemRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderItemSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderItemSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/items',
      tags: ['orders/items'],
    }),
    validator(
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
    describeRoute({
      description: 'Loads a specified order item.',
      operationId: 'salesOrderItemRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderItemInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/items/{id}',
      tags: ['orders/items/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Loads a specified order.',
      operationId: 'salesOrderRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}',
      tags: ['orders/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Cancels a specified order.',
      operationId: 'salesOrderManagementV1CancelPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/cancel',
      tags: ['orders/{id}/cancel'],
    }),
    validator(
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
    describeRoute({
      description: 'Lists comments for a specified order.',
      operationId: 'salesOrderManagementV1GetCommentsListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataOrderStatusHistorySearchResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesDataOrderStatusHistorySearchResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/comments',
      tags: ['orders/{id}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Adds a comment to a specified order.',
      operationId: 'salesOrderManagementV1AddCommentPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/comments',
      tags: ['orders/{id}/comments'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/orders/:id/emails',
    describeRoute({
      description: 'Emails a user a specified order.',
      operationId: 'salesOrderManagementV1NotifyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/emails',
      tags: ['orders/{id}/emails'],
    }),
    validator(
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
    describeRoute({
      description: 'Holds a specified order.',
      operationId: 'salesOrderManagementV1HoldPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/hold',
      tags: ['orders/{id}/hold'],
    }),
    validator(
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
    describeRoute({
      description: 'Gets the status for a specified order.',
      operationId: 'salesOrderManagementV1GetStatusGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string').describe('Order status.')) },
            'application/xml': { schema: resolver(type('string').describe('Order status.')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/statuses',
      tags: ['orders/{id}/statuses'],
    }),
    validator(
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
    describeRoute({
      description: 'Releases a specified order from hold status.',
      operationId: 'salesOrderManagementV1UnHoldPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/unhold',
      tags: ['orders/{id}/unhold'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified order address.',
      operationId: 'salesOrderAddressRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataOrderAddressInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataOrderAddressInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{parent_id}',
      tags: ['orders/{parent_id}'],
    }),
    validator('param', type({ parent_id: 'string' })),
    validator('json', type({ entity: SalesDataOrderAddressInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products',
    describeRoute({
      description: 'Get product list',
      operationId: 'catalogProductRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataProductSearchResultsInterfaceSchema),
            },
            'application/xml': { schema: resolver(CatalogDataProductSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products',
      tags: ['products'],
    }),
    validator(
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
    describeRoute({
      description: 'Create product',
      operationId: 'catalogProductRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products',
      tags: ['products'],
    }),
    validator(
      'json',
      type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products-render-info',
    describeRoute({
      description:
        'Collect and retrieve the list of product render info This info contains raw prices and formated prices, product name, stock status, store_id, etc',
      operationId: 'catalogProductRenderListV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataProductRenderSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogDataProductRenderSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products-render-info',
      tags: ['products-render-info'],
    }),
    validator(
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
    describeRoute({
      description: 'Create attribute set from data',
      operationId: 'catalogAttributeSetManagementV1CreatePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets',
      tags: ['products/attribute-sets'],
    }),
    validator(
      'json',
      type({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: 'number.integer' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    describeRoute({
      description: 'Assign attribute to attribute set',
      operationId: 'catalogProductAttributeManagementV1AssignPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/attributes',
      tags: ['products/attribute-sets/attributes'],
    }),
    validator(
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
    describeRoute({
      description: 'Save attribute group',
      operationId: 'catalogProductAttributeGroupRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeGroupInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups',
      tags: ['products/attribute-sets/groups'],
    }),
    validator('json', type({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    describeRoute({
      description: 'Retrieve list of attribute groups',
      operationId: 'catalogProductAttributeGroupRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EavDataAttributeGroupSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(EavDataAttributeGroupSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups/list',
      tags: ['products/attribute-sets/groups/list'],
    }),
    validator(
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
    describeRoute({
      description: 'Remove attribute group by id',
      operationId: 'catalogProductAttributeGroupRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups/{groupId}',
      tags: ['products/attribute-sets/groups/{groupId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve list of Attribute Sets',
      operationId: 'catalogAttributeSetRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EavDataAttributeSetSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(EavDataAttributeSetSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/sets/list',
      tags: ['products/attribute-sets/sets/list'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve attribute set information based on given ID',
      operationId: 'catalogAttributeSetRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save attribute set data',
      operationId: 'catalogAttributeSetRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeSetInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator('param', type({ attributeSetId: 'string' })),
    validator('json', type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    describeRoute({
      description: 'Remove attribute set by given ID',
      operationId: 'catalogAttributeSetRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve related attributes based on given attribute set ID',
      operationId: 'catalogProductAttributeManagementV1GetAttributesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductAttributeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductAttributeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/attributes',
      tags: ['products/attribute-sets/{attributeSetId}/attributes'],
    }),
    validator('param', type({ attributeSetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    describeRoute({
      description: 'Remove attribute from attribute set',
      operationId: 'catalogProductAttributeManagementV1UnassignDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
      tags: ['products/attribute-sets/{attributeSetId}/attributes/{attributeCode}'],
    }),
    validator('param', type({ attributeSetId: 'string', attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    describeRoute({
      description: 'Save attribute group',
      operationId: 'catalogProductAttributeGroupRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EavDataAttributeGroupInterfaceSchema) },
            'application/xml': { schema: resolver(EavDataAttributeGroupInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/groups',
      tags: ['products/attribute-sets/{attributeSetId}/groups'],
    }),
    validator('param', type({ attributeSetId: 'string' })),
    validator('json', type({ group: EavDataAttributeGroupInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes',
    describeRoute({
      description: 'Retrieve all attributes for entity type',
      operationId: 'catalogProductAttributeRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataProductAttributeSearchResultsInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogDataProductAttributeSearchResultsInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes',
      tags: ['products/attributes'],
    }),
    validator(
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
    describeRoute({
      description: 'Save attribute data',
      operationId: 'catalogProductAttributeRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes',
      tags: ['products/attributes'],
    }),
    validator('json', type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/types',
    describeRoute({
      description: 'Retrieve list of product attribute types',
      operationId: 'catalogProductAttributeTypesListV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductAttributeTypeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductAttributeTypeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/types',
      tags: ['products/attributes/types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode',
    describeRoute({
      description: 'Retrieve specific attribute',
      operationId: 'catalogProductAttributeRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    describeRoute({
      description: 'Save attribute data',
      operationId: 'catalogProductAttributeRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductAttributeInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    validator('json', type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    describeRoute({
      description: 'Delete Attribute by id',
      operationId: 'catalogProductAttributeRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    describeRoute({
      description: 'Retrieve list of attribute options',
      operationId: 'catalogProductAttributeOptionManagementV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(EavDataAttributeOptionInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(EavDataAttributeOptionInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    describeRoute({
      description: 'Add option to attribute',
      operationId: 'catalogProductAttributeOptionManagementV1AddPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    validator('json', type({ option: EavDataAttributeOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    describeRoute({
      description: 'Delete option from attribute',
      operationId: 'catalogProductAttributeOptionManagementV1DeleteDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options/{optionId}',
      tags: ['products/attributes/{attributeCode}/options/{optionId}'],
    }),
    validator('param', type({ attributeCode: 'string', optionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices',
    describeRoute({
      description:
        'Add or update product prices. Input item should correspond \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid price, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      operationId: 'catalogBasePriceStorageV1UpdatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/base-prices',
      tags: ['products/base-prices'],
    }),
    validator('json', type({ prices: type(CatalogDataBasePriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/base-prices-information',
    describeRoute({
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      operationId: 'catalogBasePriceStorageV1GetPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataBasePriceInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataBasePriceInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/base-prices-information',
      tags: ['products/base-prices-information'],
    }),
    validator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost',
    describeRoute({
      description:
        'Add or update product cost. Input item should correspond to \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid cost, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      operationId: 'catalogCostStorageV1UpdatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost',
      tags: ['products/cost'],
    }),
    validator('json', type({ prices: type(CatalogDataCostInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-delete',
    describeRoute({
      description:
        'Delete product cost. In case of at least one of skus is not found exception will be thrown. If error occurred during the delete exception will be thrown.',
      operationId: 'catalogCostStorageV1DeletePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('Will return True if deleted.')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('Will return True if deleted.')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost-delete',
      tags: ['products/cost-delete'],
    }),
    validator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/cost-information',
    describeRoute({
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      operationId: 'catalogCostStorageV1GetPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CatalogDataCostInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(CatalogDataCostInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost-information',
      tags: ['products/cost-information'],
    }),
    validator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    describeRoute({
      description: 'Delete downloadable sample',
      operationId: 'downloadableSampleRepositoryV1DeleteDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/downloadable-links/samples/{id}',
      tags: ['products/downloadable-links/samples/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete downloadable link',
      operationId: 'downloadableLinkRepositoryV1DeleteDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/downloadable-links/{id}',
      tags: ['products/downloadable-links/{id}'],
    }),
    validator(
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
    '/V1/products/links/types',
    describeRoute({
      description: 'Retrieve information about available product link types',
      operationId: 'catalogProductLinkTypeListV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductLinkTypeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductLinkTypeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/links/types',
      tags: ['products/links/types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/links/:type/attributes',
    describeRoute({
      description: 'Provide a list of the product link type attributes',
      operationId: 'catalogProductLinkTypeListV1GetItemAttributesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductLinkAttributeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductLinkAttributeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/links/{type}/attributes',
      tags: ['products/links/{type}/attributes'],
    }),
    validator('param', type({ type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    describeRoute({
      description:
        'Retrieve the list of media attributes (fronted input type is media_image) assigned to the given attribute set.',
      operationId: 'catalogProductMediaAttributeManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(CatalogDataProductAttributeInterfaceSchema)
                  .array()
                  .describe('list of media attributes'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(CatalogDataProductAttributeInterfaceSchema)
                  .array()
                  .describe('list of media attributes'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/media/types/{attributeSetName}',
      tags: ['products/media/types/{attributeSetName}'],
    }),
    validator('param', type({ attributeSetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/options',
    describeRoute({
      description: 'Save Custom Option',
      operationId: 'catalogProductCustomOptionRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/options',
      tags: ['products/options'],
    }),
    validator('json', type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/options/types',
    describeRoute({
      description: 'Get custom option types',
      operationId: 'catalogProductCustomOptionTypeListV1GetItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductCustomOptionTypeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductCustomOptionTypeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/options/types',
      tags: ['products/options/types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/options/:optionId',
    describeRoute({
      description: 'Save Custom Option',
      operationId: 'catalogProductCustomOptionRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/options/{optionId}',
      tags: ['products/options/{optionId}'],
    }),
    validator('param', type({ optionId: 'string' })),
    validator('json', type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price',
    describeRoute({
      description:
        "Add or update product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.",
      operationId: 'catalogSpecialPriceStorageV1UpdatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price',
      tags: ['products/special-price'],
    }),
    validator('json', type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-delete',
    describeRoute({
      description:
        "Delete product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the delete exception will be thrown.",
      operationId: 'catalogSpecialPriceStorageV1DeletePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price-delete',
      tags: ['products/special-price-delete'],
    }),
    validator('json', type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/special-price-information',
    describeRoute({
      description:
        "Return product's special price. In case of at least one of skus is not found exception will be thrown.",
      operationId: 'catalogSpecialPriceStorageV1GetPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataSpecialPriceInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataSpecialPriceInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price-information',
      tags: ['products/special-price-information'],
    }),
    validator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/tier-prices',
    describeRoute({
      description:
        'Remove existing tier prices and replace them with the new ones. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from replace list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      operationId: 'catalogTierPriceStorageV1ReplacePut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices',
      tags: ['products/tier-prices'],
    }),
    validator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices',
    describeRoute({
      description:
        'Add or update product prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      operationId: 'catalogTierPriceStorageV1UpdatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices',
      tags: ['products/tier-prices'],
    }),
    validator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-delete',
    describeRoute({
      description:
        'Delete product tier prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      operationId: 'catalogTierPriceStorageV1DeletePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices-delete',
      tags: ['products/tier-prices-delete'],
    }),
    validator('json', type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/tier-prices-information',
    describeRoute({
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      operationId: 'catalogTierPriceStorageV1GetPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataTierPriceInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataTierPriceInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices-information',
      tags: ['products/tier-prices-information'],
    }),
    validator('json', type({ skus: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/types',
    describeRoute({
      description: 'Retrieve available product types',
      operationId: 'catalogProductTypeListV1GetProductTypesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductTypeInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductTypeInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/types',
      tags: ['products/types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    describeRoute({
      description: '',
      operationId: 'catalogInventoryStockRegistryV1UpdateStockItemBySkuPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{productSku}/stockItems/{itemId}',
      tags: ['products/{productSku}/stockItems/{itemId}'],
    }),
    validator('param', type({ productSku: 'string', itemId: 'string' })),
    validator('json', type({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku',
    describeRoute({
      description: 'Get info about product by product SKU',
      operationId: 'catalogProductRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', type({ sku: 'string' })),
    validator(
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
    describeRoute({
      description: 'Create product',
      operationId: 'catalogProductRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', type({ sku: 'string' })),
    validator(
      'json',
      type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku',
    describeRoute({
      description: '',
      operationId: 'catalogProductRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('boolean').describe('Will returned True if deleted')),
            },
            'application/xml': {
              schema: resolver(type('boolean').describe('Will returned True if deleted')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links',
    describeRoute({
      description: 'List of links with associated samples',
      operationId: 'downloadableLinkRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(DownloadableDataLinkInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(DownloadableDataLinkInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links',
      tags: ['products/{sku}/downloadable-links'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    describeRoute({
      description:
        'Update downloadable link of the given product (link type and its resources cannot be changed)',
      operationId: 'downloadableLinkRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links',
      tags: ['products/{sku}/downloadable-links'],
    }),
    validator('param', type({ sku: 'string' })),
    validator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    describeRoute({
      description: 'List of samples for downloadable product',
      operationId: 'downloadableSampleRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(DownloadableDataSampleInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(DownloadableDataSampleInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    describeRoute({
      description: 'Update downloadable sample of the given product',
      operationId: 'downloadableSampleRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
    }),
    validator('param', type({ sku: 'string' })),
    validator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', sample: DownloadableDataSampleInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    describeRoute({
      description: 'Update downloadable sample of the given product',
      operationId: 'downloadableSampleRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples/{id}',
      tags: ['products/{sku}/downloadable-links/samples/{id}'],
    }),
    validator('param', type({ sku: 'string', id: 'string' })),
    validator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', sample: DownloadableDataSampleInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    describeRoute({
      description:
        'Update downloadable link of the given product (link type and its resources cannot be changed)',
      operationId: 'downloadableLinkRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/{id}',
      tags: ['products/{sku}/downloadable-links/{id}'],
    }),
    validator('param', type({ sku: 'string', id: 'string' })),
    validator(
      'json',
      type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    describeRoute({
      description: 'Get tier price of product',
      operationId: 'catalogProductTierPriceManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductTierPriceInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductTierPriceInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers'],
    }),
    validator('param', type({ sku: 'string', customerGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    describeRoute({
      description: 'Remove tier price from product',
      operationId: 'catalogProductTierPriceManagementV1RemoveDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create tier price for product',
      operationId: 'catalogProductTierPriceManagementV1AddPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save product link',
      operationId: 'catalogProductLinkRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links',
      tags: ['products/{sku}/links'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ entity: CatalogDataProductLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/links',
    describeRoute({
      description: 'Assign a product link to another product',
      operationId: 'catalogProductLinkManagementV1SetProductLinksPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links',
      tags: ['products/{sku}/links'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ items: type(CatalogDataProductLinkInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/links/:type',
    describeRoute({
      description: 'Provide the list of links for a specific product',
      operationId: 'catalogProductLinkManagementV1GetLinkedItemsByTypeGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductLinkInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductLinkInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links/{type}',
      tags: ['products/{sku}/links/{type}'],
    }),
    validator('param', type({ sku: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    describeRoute({
      description: '',
      operationId: 'catalogProductLinkRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links/{type}/{linkedProductSku}',
      tags: ['products/{sku}/links/{type}/{linkedProductSku}'],
    }),
    validator('param', type({ sku: 'string', type: 'string', linkedProductSku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media',
    describeRoute({
      description: 'Retrieve the list of gallery entries associated with given product',
      operationId: 'catalogProductAttributeMediaGalleryManagementV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).array(),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media',
      tags: ['products/{sku}/media'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/media',
    describeRoute({
      description: 'Create new gallery entry',
      operationId: 'catalogProductAttributeMediaGalleryManagementV1CreatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('number.integer').describe('gallery entry ID')),
            },
            'application/xml': {
              schema: resolver(type('number.integer').describe('gallery entry ID')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media',
      tags: ['products/{sku}/media'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    describeRoute({
      description: 'Return information about gallery entry',
      operationId: 'catalogProductAttributeMediaGalleryManagementV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Update gallery entry',
      operationId: 'catalogProductAttributeMediaGalleryManagementV1UpdatePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator('param', type({ sku: 'string', entryId: 'string' })),
    validator('json', type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    describeRoute({
      description: 'Remove gallery entry',
      operationId: 'catalogProductAttributeMediaGalleryManagementV1RemoveDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator(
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
  .get(
    '/V1/products/:sku/options',
    describeRoute({
      description: 'Get the list of custom options for a specific product',
      operationId: 'catalogProductCustomOptionRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CatalogDataProductCustomOptionInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CatalogDataProductCustomOptionInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options',
      tags: ['products/{sku}/options'],
    }),
    validator('param', type({ sku: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/products/:sku/options/:optionId',
    describeRoute({
      description: 'Get custom option for a specific product',
      operationId: 'catalogProductCustomOptionRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogDataProductCustomOptionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'catalogProductCustomOptionRepositoryV1DeleteByIdentifierDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Assign a product to the website',
      operationId: 'catalogProductWebsiteLinkRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully assigned to product',
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully assigned to product',
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites',
      tags: ['products/{sku}/websites'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/products/:sku/websites',
    describeRoute({
      description: 'Assign a product to the website',
      operationId: 'catalogProductWebsiteLinkRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully assigned to product',
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully assigned to product',
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites',
      tags: ['products/{sku}/websites'],
    }),
    validator('param', type({ sku: 'string' })),
    validator('json', type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    describeRoute({
      description: 'Remove the website assignment from the product by product sku',
      operationId: 'catalogProductWebsiteLinkRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully unassigned from product',
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('boolean').describe(
                  'will returned True if website successfully unassigned from product',
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites/{websiteId}',
      tags: ['products/{sku}/websites/{websiteId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save Requisition List',
      operationId: 'requisitionListRequisitionListRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(RequisitionListDataRequisitionListInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(RequisitionListDataRequisitionListInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'requisition_lists',
      tags: ['requisition_lists'],
    }),
    validator('json', type({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns',
    describeRoute({
      description: 'Return list of rma data objects based on search criteria',
      operationId: 'rmaRmaManagementV1SearchGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataRmaSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataRmaSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns',
      tags: ['returns'],
    }),
    validator(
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
    describeRoute({
      description: 'Save RMA',
      operationId: 'rmaRmaManagementV1SaveRmaPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataRmaInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataRmaInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns',
      tags: ['returns'],
    }),
    validator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id',
    describeRoute({
      description: 'Return data object for specified RMA id',
      operationId: 'rmaRmaRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataRmaInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataRmaInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save RMA',
      operationId: 'rmaRmaManagementV1SaveRmaPut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataRmaInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataRmaInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id',
    describeRoute({
      description: 'Delete RMA',
      operationId: 'rmaRmaRepositoryV1DeleteDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/comments',
    describeRoute({
      description: 'Comments list',
      operationId: 'rmaCommentManagementV1CommentsListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataCommentSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataCommentSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/comments',
      tags: ['returns/{id}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Add comment',
      operationId: 'rmaCommentManagementV1AddCommentPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/comments',
      tags: ['returns/{id}/comments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ data: RmaDataCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returns/:id/labels',
    describeRoute({
      description: 'Get shipping label int the PDF format',
      operationId: 'rmaTrackManagementV1GetShippingLabelPdfGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/labels',
      tags: ['returns/{id}/labels'],
    }),
    validator(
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
    describeRoute({
      description: 'Get track list',
      operationId: 'rmaTrackManagementV1GetTracksGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RmaDataTrackSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(RmaDataTrackSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
    }),
    validator(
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
    describeRoute({
      description: 'Add track',
      operationId: 'rmaTrackManagementV1AddTrackPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ track: RmaDataTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    describeRoute({
      description: 'Remove track by id',
      operationId: 'rmaTrackManagementV1RemoveTrackByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers/{trackId}',
      tags: ['returns/{id}/tracking-numbers/{trackId}'],
    }),
    validator(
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
  .get(
    '/V1/returnsAttributeMetadata',
    describeRoute({
      description: 'Get all attribute metadata.',
      operationId: 'rmaRmaAttributesManagementV1GetAllAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata',
      tags: ['returnsAttributeMetadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/custom',
    describeRoute({
      description: "Get custom attribute metadata for the given Data object's attribute set",
      operationId: 'rmaRmaAttributesManagementV1GetCustomAttributesMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(FrameworkMetadataObjectInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(FrameworkMetadataObjectInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/custom',
      tags: ['returnsAttributeMetadata/custom'],
    }),
    validator('query', type({ 'dataObjectClassName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    describeRoute({
      description: 'Retrieve all attributes filtered by form code',
      operationId: 'rmaRmaAttributesManagementV1GetAttributesGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/form/{formCode}',
      tags: ['returnsAttributeMetadata/form/{formCode}'],
    }),
    validator('param', type({ formCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    describeRoute({
      description: 'Retrieve attribute metadata.',
      operationId: 'rmaRmaAttributesManagementV1GetAttributeMetadataGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
            'application/xml': { schema: resolver(CustomerDataAttributeMetadataInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/{attributeCode}',
      tags: ['returnsAttributeMetadata/{attributeCode}'],
    }),
    validator('param', type({ attributeCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/reward/mine/use-reward',
    describeRoute({
      description: 'Set reward points to quote',
      operationId: 'rewardRewardManagementV1SetPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'reward/mine/use-reward',
      tags: ['reward/mine/use-reward'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/salesRules',
    describeRoute({
      description: 'Save sales rule.',
      operationId: 'salesRuleRuleRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules',
      tags: ['salesRules'],
    }),
    validator('json', type({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/salesRules/search',
    describeRoute({
      description:
        'Retrieve sales rules that match te specified criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#RuleRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesRuleRuleRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataRuleSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataRuleSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/search',
      tags: ['salesRules/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Get rule by ID.',
      operationId: 'salesRuleRuleRepositoryV1GetByIdGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Save sales rule.',
      operationId: 'salesRuleRuleRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
            'application/xml': { schema: resolver(SalesRuleDataRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator('param', type({ ruleId: 'string' })),
    validator('json', type({ rule: SalesRuleDataRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/salesRules/:ruleId',
    describeRoute({
      description: 'Delete rule by ID.',
      operationId: 'salesRuleRuleRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Make Full Text Search and return found Documents',
      operationId: 'searchV1SearchGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FrameworkSearchSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(FrameworkSearchSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'search',
      tags: ['search'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update Shared Catalog service.',
      operationId: 'sharedCatalogSharedCatalogRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog',
      tags: ['sharedCatalog'],
    }),
    validator('json', type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/',
    describeRoute({
      description: 'Return the list of shared catalogs and basic properties for each catalog.',
      operationId: 'sharedCatalogSharedCatalogRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SharedCatalogDataSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(SharedCatalogDataSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/',
      tags: ['sharedCatalog/'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update Shared Catalog service.',
      operationId: 'sharedCatalogSharedCatalogRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer')) },
            'application/xml': { schema: resolver(type('number.integer')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}',
      tags: ['sharedCatalog/{id}'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    describeRoute({
      description: 'Add categories into the shared catalog.',
      operationId: 'sharedCatalogCategoryManagementV1AssignCategoriesPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/assignCategories',
      tags: ['sharedCatalog/{id}/assignCategories'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    describeRoute({
      description: 'Add products into the shared catalog.',
      operationId: 'sharedCatalogProductManagementV1AssignProductsPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/assignProducts',
      tags: ['sharedCatalog/{id}/assignProducts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ products: type(CatalogDataProductInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    describeRoute({
      description: 'Return the list of categories in the selected shared catalog.',
      operationId: 'sharedCatalogCategoryManagementV1GetCategoriesGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer[]')) },
            'application/xml': { schema: resolver(type('number.integer[]')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/categories',
      tags: ['sharedCatalog/{id}/categories'],
    }),
    validator(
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
    describeRoute({
      description: 'Return the list of product SKUs in the selected shared catalog.',
      operationId: 'sharedCatalogProductManagementV1GetProductsGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/products',
      tags: ['sharedCatalog/{id}/products'],
    }),
    validator(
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
    describeRoute({
      description: 'Remove the specified categories from the shared catalog.',
      operationId: 'sharedCatalogCategoryManagementV1UnassignCategoriesPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/unassignCategories',
      tags: ['sharedCatalog/{id}/unassignCategories'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    describeRoute({
      description: 'Remove the specified products from the shared catalog.',
      operationId: 'sharedCatalogProductManagementV1UnassignProductsPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/unassignProducts',
      tags: ['sharedCatalog/{id}/unassignProducts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ products: type(CatalogDataProductInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    describeRoute({
      description:
        'Return the following properties for the selected shared catalog: ID, Store Group ID, Name, Type, Description, Customer Group, Tax Class.',
      operationId: 'sharedCatalogSharedCatalogRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SharedCatalogDataSharedCatalogInterfaceSchema) },
            'application/xml': { schema: resolver(SharedCatalogDataSharedCatalogInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}',
      tags: ['sharedCatalog/{sharedCatalogId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete a shared catalog by ID.',
      operationId: 'sharedCatalogSharedCatalogRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean').describe('true on success')) },
            'application/xml': { schema: resolver(type('boolean').describe('true on success')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}',
      tags: ['sharedCatalog/{sharedCatalogId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Assign companies to a shared catalog.',
      operationId: 'sharedCatalogCompanyManagementV1AssignCompaniesPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/assignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/assignCompanies'],
    }),
    validator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    describeRoute({
      description:
        'Return the list of company IDs for the companies assigned to the selected catalog.',
      operationId: 'sharedCatalogCompanyManagementV1GetCompaniesGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/companies',
      tags: ['sharedCatalog/{sharedCatalogId}/companies'],
    }),
    validator(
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
    describeRoute({
      description: 'Unassign companies from a shared catalog.',
      operationId: 'sharedCatalogCompanyManagementV1UnassignCompaniesPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/unassignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/unassignCompanies'],
    }),
    validator(
      'param',
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/',
    describeRoute({
      description: 'Performs persist operations for a specified shipment.',
      operationId: 'salesShipmentRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataShipmentInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataShipmentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/',
      tags: ['shipment/'],
    }),
    validator('json', type({ entity: SalesDataShipmentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/track',
    describeRoute({
      description: 'Performs persist operations for a specified shipment track.',
      operationId: 'salesShipmentTrackRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataShipmentTrackInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataShipmentTrackInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/track',
      tags: ['shipment/track'],
    }),
    validator('json', type({ entity: SalesDataShipmentTrackInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/shipment/track/:id',
    describeRoute({
      description: 'Deletes a specified shipment track by ID.',
      operationId: 'salesShipmentTrackRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/track/{id}',
      tags: ['shipment/track/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Loads a specified shipment.',
      operationId: 'salesShipmentRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataShipmentInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataShipmentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}',
      tags: ['shipment/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Lists comments for a specified shipment.',
      operationId: 'salesShipmentManagementV1GetCommentsListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataShipmentCommentSearchResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesDataShipmentCommentSearchResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
    }),
    validator(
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
    describeRoute({
      description: 'Performs persist operations for a specified shipment comment.',
      operationId: 'salesShipmentCommentRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataShipmentCommentInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataShipmentCommentInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ entity: SalesDataShipmentCommentInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/shipment/:id/emails',
    describeRoute({
      description: 'Emails user a specified shipment.',
      operationId: 'salesShipmentManagementV1NotifyPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/emails',
      tags: ['shipment/{id}/emails'],
    }),
    validator(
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
    describeRoute({
      description: 'Gets a specified shipment label.',
      operationId: 'salesShipmentManagementV1GetLabelGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string').describe('Shipment label.')) },
            'application/xml': { schema: resolver(type('string').describe('Shipment label.')) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/label',
      tags: ['shipment/{id}/label'],
    }),
    validator(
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
    describeRoute({
      description:
        'Lists shipments that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#ShipmentRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesShipmentRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataShipmentSearchResultInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataShipmentSearchResultInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipments',
      tags: ['shipments'],
    }),
    validator(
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
    describeRoute({
      description: "Retrieves a list of SKU's with low inventory qty",
      operationId: 'catalogInventoryStockRegistryV1GetLowStockItemsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogInventoryDataStockItemCollectionInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(CatalogInventoryDataStockItemCollectionInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockItems/lowStock/',
      tags: ['stockItems/lowStock/'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'catalogInventoryStockRegistryV1GetStockItemBySkuGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CatalogInventoryDataStockItemInterfaceSchema) },
            'application/xml': { schema: resolver(CatalogInventoryDataStockItemInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockItems/{productSku}',
      tags: ['stockItems/{productSku}'],
    }),
    validator('param', type({ productSku: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'catalogInventoryStockRegistryV1GetStockStatusBySkuGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CatalogInventoryDataStockStatusInterfaceSchema),
            },
            'application/xml': { schema: resolver(CatalogInventoryDataStockStatusInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockStatuses/{productSku}',
      tags: ['stockStatuses/{productSku}'],
    }),
    validator('param', type({ productSku: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'storeStoreConfigManagerV1GetStoreConfigsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(StoreDataStoreConfigInterfaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(StoreDataStoreConfigInterfaceSchema).array()),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'store/storeConfigs',
      tags: ['store/storeConfigs'],
    }),
    validator(
      'query',
      type({
        'storeCodes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeGroups',
    describeRoute({
      description: 'Retrieve list of all groups',
      operationId: 'storeGroupRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(StoreDataGroupInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(StoreDataGroupInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'store/storeGroups',
      tags: ['store/storeGroups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/storeViews',
    describeRoute({
      description: 'Retrieve list of all stores',
      operationId: 'storeStoreRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(StoreDataStoreInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(StoreDataStoreInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'store/storeViews',
      tags: ['store/storeViews'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/store/websites',
    describeRoute({
      description: 'Retrieve list of all websites',
      operationId: 'storeWebsiteRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(StoreDataWebsiteInterfaceSchema).array()) },
            'application/xml': { schema: resolver(type(StoreDataWebsiteInterfaceSchema).array()) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'store/websites',
      tags: ['store/websites'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxClasses',
    describeRoute({
      description: 'Create a Tax Class',
      operationId: 'taxTaxClassRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('id for the newly created Tax class')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('id for the newly created Tax class')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses',
      tags: ['taxClasses'],
    }),
    validator('json', type({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/search',
    describeRoute({
      description:
        'Retrieve tax classes which match a specific criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxClassRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'taxTaxClassRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxClassSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxClassSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/search',
      tags: ['taxClasses/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Create a Tax Class',
      operationId: 'taxTaxClassRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string').describe('id for the newly created Tax class')),
            },
            'application/xml': {
              schema: resolver(type('string').describe('id for the newly created Tax class')),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{classId}',
      tags: ['taxClasses/{classId}'],
    }),
    validator('param', type({ classId: 'string' })),
    validator('json', type({ taxClass: TaxDataTaxClassInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    describeRoute({
      description: 'Get a tax class with the given tax class id.',
      operationId: 'taxTaxClassRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxClassInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxClassInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete a tax class with the given tax class id.',
      operationId: 'taxTaxClassRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe('True if the tax class was deleted, false otherwise'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('boolean').describe('True if the tax class was deleted, false otherwise'),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update tax rate',
      operationId: 'taxTaxRateRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates',
      tags: ['taxRates'],
    }),
    validator('json', type({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRates',
    describeRoute({
      description: 'Create or update tax rate',
      operationId: 'taxTaxRateRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates',
      tags: ['taxRates'],
    }),
    validator('json', type({ taxRate: TaxDataTaxRateInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRates/search',
    describeRoute({
      description:
        'Search TaxRates This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxRateRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'taxTaxRateRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRateSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRateSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/search',
      tags: ['taxRates/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Get tax rate',
      operationId: 'taxTaxRateRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRateInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete tax rate',
      operationId: 'taxTaxRateRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
    }),
    validator(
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
  .put(
    '/V1/taxRules',
    describeRoute({
      description: 'Save TaxRule',
      operationId: 'taxTaxRuleRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules',
      tags: ['taxRules'],
    }),
    validator('json', type({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/taxRules',
    describeRoute({
      description: 'Save TaxRule',
      operationId: 'taxTaxRuleRepositoryV1SavePost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules',
      tags: ['taxRules'],
    }),
    validator('json', type({ rule: TaxDataTaxRuleInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/taxRules/search',
    describeRoute({
      description:
        'Search TaxRules This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxRuleRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'taxTaxRuleRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRuleSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRuleSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/search',
      tags: ['taxRules/search'],
    }),
    validator(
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
    describeRoute({
      description: 'Get TaxRule',
      operationId: 'taxTaxRuleRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
            'application/xml': { schema: resolver(TaxDataTaxRuleInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Delete TaxRule',
      operationId: 'taxTaxRuleRepositoryV1DeleteByIdDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
    }),
    validator(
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
    describeRoute({
      description:
        'Returns the list of teams for the specified search criteria (team name or description).',
      operationId: 'companyTeamRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataTeamSearchResultsInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataTeamSearchResultsInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/',
      tags: ['team/'],
    }),
    validator(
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
    describeRoute({
      description: 'Create a team in the company structure.',
      operationId: 'companyTeamRepositoryV1CreatePost',
      responses: {
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{companyId}',
      tags: ['team/{companyId}'],
    }),
    validator(
      'param',
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/team/:teamId',
    describeRoute({
      description: 'Returns data for a team in the company, by entity id.',
      operationId: 'companyTeamRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CompanyDataTeamInterfaceSchema) },
            'application/xml': { schema: resolver(CompanyDataTeamInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Update a team in the company structure.',
      operationId: 'companyTeamRepositoryV1SavePut',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator('param', type({ teamId: 'string' })),
    validator('json', type({ team: CompanyDataTeamInterfaceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/team/:teamId',
    describeRoute({
      description: 'Delete a team from the company structure.',
      operationId: 'companyTeamRepositoryV1DeleteByIdDelete',
      responses: {
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator(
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
    describeRoute({
      description: 'Assign platform shipment IDs to a core RMA entity.',
      operationId: 'temandoShippingRmaRmaShipmentManagementV1AssignShipmentIdsPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer').describe('Number of successfully assigned shipment IDs.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer').describe('Number of successfully assigned shipment IDs.'),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'temando/rma/{rmaId}/shipments',
      tags: ['temando/rma/{rmaId}/shipments'],
    }),
    validator(
      'param',
      type({
        rmaId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ returnShipmentIds: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/transactions',
    describeRoute({
      description:
        'Lists transactions that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TransactionRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
      operationId: 'salesTransactionRepositoryV1GetListGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SalesDataTransactionSearchResultInterfaceSchema),
            },
            'application/xml': {
              schema: resolver(SalesDataTransactionSearchResultInterfaceSchema),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'transactions',
      tags: ['transactions'],
    }),
    validator(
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
    describeRoute({
      description: 'Loads a specified transaction.',
      operationId: 'salesTransactionRepositoryV1GetGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SalesDataTransactionInterfaceSchema) },
            'application/xml': { schema: resolver(SalesDataTransactionInterfaceSchema) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'transactions/{id}',
      tags: ['transactions/{id}'],
    }),
    validator(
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
    describeRoute({
      description: 'Proxy handler for guest place order',
      operationId:
        'worldpayGuestPaymentInformationManagementProxyV1SavePaymentInformationAndPlaceOrderPost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('number.integer').describe('Order ID.')) },
            'application/xml': { schema: resolver(type('number.integer').describe('Order ID.')) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorResponseSchema) },
            'application/xml': { schema: resolver(ErrorResponseSchema) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'worldpay-guest-carts/{cartId}/payment-information',
      tags: ['worldpay-guest-carts/{cartId}/payment-information'],
    }),
    validator('param', type({ cartId: 'string' })),
    validator(
      'json',
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
