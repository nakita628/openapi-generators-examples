import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'addresses/{addressId}',
      tags: ['addresses/{addressId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'amazon-billing-address/{amazonOrderReferenceId}',
      tags: ['amazon-billing-address/{amazonOrderReferenceId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ amazonOrderReferenceId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ addressConsentToken: Schema.String })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'amazon-shipping-address/{amazonOrderReferenceId}',
      tags: ['amazon-shipping-address/{amazonOrderReferenceId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ amazonOrderReferenceId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ addressConsentToken: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsDataLinkInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsDataLinkInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/attribute/{attributeCode}',
      tags: ['attributeMetadata/customer/attribute/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/custom',
      tags: ['attributeMetadata/customer/custom'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataInterfaceName: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customer/form/{formCode}',
      tags: ['attributeMetadata/customer/form/{formCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/attribute/{attributeCode}',
      tags: ['attributeMetadata/customerAddress/attribute/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/custom',
      tags: ['attributeMetadata/customerAddress/custom'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataInterfaceName: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'attributeMetadata/customerAddress/form/{formCode}',
      tags: ['attributeMetadata/customerAddress/form/{formCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/detailed-status',
      tags: ['bulk/{bulkUuid}/detailed-status'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bulkUuid: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/operation-status/{status}',
      tags: ['bulk/{bulkUuid}/operation-status/{status}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bulkUuid: Schema.String,
          status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bulk/{bulkUuid}/status',
      tags: ['bulk/{bulkUuid}/status'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bulkUuid: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/options/add',
      tags: ['bundle-products/options/add'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ option: BundleDataOptionInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionTypeInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionTypeInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/options/{optionId}',
      tags: ['bundle-products/options/{optionId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ option: BundleDataOptionInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataLinkInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataLinkInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{productSku}/children',
      tags: ['bundle-products/{productSku}/children'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productSku: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/links/{id}',
      tags: ['bundle-products/{sku}/links/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ linkedProduct: BundleDataLinkInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/links/{optionId}',
      tags: ['bundle-products/{sku}/links/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ linkedProduct: BundleDataLinkInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/all',
      tags: ['bundle-products/{sku}/options/all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BundleDataOptionInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BundleDataOptionInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'bundle-products/{sku}/options/{optionId}/children/{childSku}',
      tags: ['bundle-products/{sku}/options/{optionId}/children/{childSku}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          childSku: Schema.String,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Cart ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Cart ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, giftCardCode: Schema.String }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/giftCards',
      tags: ['carts/guest-carts/{cartId}/giftCards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, giftCardCode: Schema.String }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CheckoutAgreementsDataAgreementInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CheckoutAgreementsDataAgreementInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine',
      tags: ['carts/mine'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ quote: QuoteDataCartInterfaceSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/billing-address',
      tags: ['carts/mine/billing-address'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/checkGiftCard/{giftCardCode}',
      tags: ['carts/mine/checkGiftCard/{giftCardCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ giftCardCode: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/checkout-fields',
      tags: ['carts/mine/checkout-fields'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collect-totals',
      tags: ['carts/mine/collect-totals'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The carrier code.' }),
          ),
          shippingMethodCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The shipping method code.' }),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/search-request',
      tags: ['carts/mine/collection-point/search-request'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryId: Schema.String, postcode: Schema.String }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
                  ),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/collection-point/select',
      tags: ['carts/mine/collection-point/select'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.Number.check(Schema.isInt()) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/coupons/{couponCode}',
      tags: ['carts/mine/coupons/{couponCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ couponCode: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/delivery-option',
      tags: ['carts/mine/delivery-option'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ selectedOption: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/estimate-shipping-methods',
      tags: ['carts/mine/estimate-shipping-methods'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/estimate-shipping-methods-by-address-id',
      tags: ['carts/mine/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message',
      tags: ['carts/mine/gift-message'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/giftCards',
      tags: ['carts/mine/giftCards'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/giftCards/{giftCardCode}',
      tags: ['carts/mine/giftCards/{giftCardCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ giftCardCode: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items',
      tags: ['carts/mine/items'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/order',
      tags: ['carts/mine/order'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/payment-information',
      tags: ['carts/mine/payment-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'redirect url or error message.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'redirect url or error message.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/selected-payment-method',
      tags: ['carts/mine/selected-payment-method'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/set-payment-information',
      tags: ['carts/mine/set-payment-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/shipping-information',
      tags: ['carts/mine/shipping-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/mine/totals-information',
      tags: ['carts/mine/totals-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(QuoteDataCartSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(QuoteDataCartSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/search',
      tags: ['carts/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}',
      tags: ['carts/{cartId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}',
      tags: ['carts/{cartId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The customer ID.',
          }),
          storeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/coupons/{couponCode}',
      tags: ['carts/{cartId}/coupons/{couponCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          couponCode: Schema.String,
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/estimate-shipping-methods',
      tags: ['carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['carts/{cartId}/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    describeRoute({
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/giftCards',
      tags: ['carts/{cartId}/giftCards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          giftCardCode: Schema.String,
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items',
      tags: ['carts/{cartId}/items'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String, itemId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    describeRoute({
      description: 'Removes the specified item from the specified cart.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/order',
      tags: ['carts/{cartId}/order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/payment-methods',
      tags: ['carts/{cartId}/payment-methods'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'redirect url or error message.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'redirect url or error message.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/shipping-information',
      tags: ['carts/{cartId}/shipping-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/shipping-methods',
      tags: ['carts/{cartId}/shipping-methods'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/totals',
      tags: ['carts/{cartId}/totals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{cartId}/totals-information',
      tags: ['carts/{cartId}/totals-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GiftCardAccountDataGiftCardAccountInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GiftCardAccountDataGiftCardAccountInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{quoteId}/giftCards',
      tags: ['carts/{quoteId}/giftCards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'carts/{quoteId}/items',
      tags: ['carts/{quoteId}/items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryTreeInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryTreeInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories',
      tags: ['categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rootCategoryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories',
      tags: ['categories'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ category: CatalogDataCategoryInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategoryAttributeSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategoryAttributeSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes',
      tags: ['categories/attributes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategoryAttributeInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategoryAttributeInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes/{attributeCode}',
      tags: ['categories/attributes/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/attributes/{attributeCode}/options',
      tags: ['categories/attributes/{attributeCode}/options'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategorySearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataCategorySearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/list',
      tags: ['categories/list'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}',
      tags: ['categories/{categoryId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}',
      tags: ['categories/{categoryId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/move',
      tags: ['categories/{categoryId}/move'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          afterId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parentId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataCategoryProductLinkInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataCategoryProductLinkInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if products successfully deleted',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if products successfully deleted',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{categoryId}/products/{sku}',
      tags: ['categories/{categoryId}/products/{sku}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.String, sku: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'categories/{id}',
      tags: ['categories/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ category: CatalogDataCategoryInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock',
      tags: ['cmsBlock'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ block: CmsDataBlockInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockSearchResultsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockSearchResultsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/search',
      tags: ['cmsBlock/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsBlock/{id}',
      tags: ['cmsBlock/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ block: CmsDataBlockInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage',
      tags: ['cmsPage'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ page: CmsDataPageInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageSearchResultsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageSearchResultsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/search',
      tags: ['cmsPage/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{id}',
      tags: ['cmsPage/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ page: CmsDataPageInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataCompanySearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataCompanySearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/',
      tags: ['company/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/',
      tags: ['company/'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ company: CompanyDataCompanyInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/assignRoles',
      tags: ['company/assignRoles'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.Array(CompanyDataRoleInterfaceSchema),
          userId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataRoleSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataRoleSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/',
      tags: ['company/role/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/',
      tags: ['company/role/'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ role: CompanyDataRoleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{id}',
      tags: ['company/role/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ role: CompanyDataRoleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}',
      tags: ['company/role/{roleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}',
      tags: ['company/role/{roleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CustomerDataCustomerInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CustomerDataCustomerInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/role/{roleId}/users',
      tags: ['company/role/{roleId}/users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ company: CompanyDataCompanyInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'company/{companyId}',
      tags: ['company/{companyId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/',
      tags: ['companyCredits/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/company/{companyId}',
      tags: ['companyCredits/company/{companyId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataHistorySearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataHistorySearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/history',
      tags: ['companyCredits/history'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/history/{historyId}',
      tags: ['companyCredits/history/{historyId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          historyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          purchaseOrder: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}',
      tags: ['companyCredits/{creditId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reload: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}/decreaseBalance',
      tags: ['companyCredits/{creditId}/decreaseBalance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          currency: Schema.String,
          operationType: Schema.Number.check(Schema.isInt()),
          options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: Schema.Number,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{creditId}/increaseBalance',
      tags: ['companyCredits/{creditId}/increaseBalance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          currency: Schema.String,
          operationType: Schema.Number.check(Schema.isInt()),
          options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: Schema.Number,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'companyCredits/{id}',
      tags: ['companyCredits/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/variation',
      tags: ['configurable-products/variation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          options: Schema.Array(ConfigurableProductDataOptionInterfaceSchema),
          product: CatalogDataProductInterfaceSchema,
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/child',
      tags: ['configurable-products/{sku}/child'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ childSku: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/children',
      tags: ['configurable-products/{sku}/children'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/children/{childSku}',
      tags: ['configurable-products/{sku}/children/{childSku}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, childSku: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options',
      tags: ['configurable-products/{sku}/options'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ option: ConfigurableProductDataOptionInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ConfigurableProductDataOptionInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(ConfigurableProductDataOptionInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/all',
      tags: ['configurable-products/{sku}/options/all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurableProductDataOptionInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurableProductDataOptionInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ option: ConfigurableProductDataOptionInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons',
      tags: ['coupons'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ coupon: SalesRuleDataCouponInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/deleteByCodes',
      tags: ['coupons/deleteByCodes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          codes: Schema.Array(Schema.String),
          ignoreInvalidCoupons: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/deleteByIds',
      tags: ['coupons/deleteByIds'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          ignoreInvalidCoupons: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/generate',
      tags: ['coupons/generate'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataCouponSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/search',
      tags: ['coupons/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          couponId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ couponId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ coupon: SalesRuleDataCouponInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'coupons/{couponId}',
      tags: ['coupons/{couponId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          couponId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo',
      tags: ['creditmemo'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataCreditmemoInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/refund',
      tags: ['creditmemo/refund'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditmemo: SalesDataCreditmemoInterfaceSchema,
          offlineRequested: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}',
      tags: ['creditmemo/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}',
      tags: ['creditmemo/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoCommentSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoCommentSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoCommentInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoCommentInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entity: SalesDataCreditmemoCommentInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemo/{id}/emails',
      tags: ['creditmemo/{id}/emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataCreditmemoSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'creditmemos',
      tags: ['creditmemos'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups',
      tags: ['customerGroups'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ group: CustomerDataGroupInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default',
      tags: ['customerGroups/default'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default/{id}',
      tags: ['customerGroups/default/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/default/{storeId}',
      tags: ['customerGroups/default/{storeId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataGroupSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataGroupSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/search',
      tags: ['customerGroups/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ group: CustomerDataGroupInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}',
      tags: ['customerGroups/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customerGroups/{id}/permissions',
      tags: ['customerGroups/{id}/permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers',
      tags: ['customers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: CustomerDataCustomerInterfaceSchema,
          password: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/addresses/{addressId}',
      tags: ['customers/addresses/{addressId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/confirm',
      tags: ['customers/confirm'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          redirectUrl: Schema.optionalKey(Schema.String),
          websiteId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/isEmailAvailable',
      tags: ['customers/isEmailAvailable'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerEmail: Schema.String,
          websiteId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'If not set, will use the current websiteId',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me',
      tags: ['customers/me'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/activate',
      tags: ['customers/me/activate'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ confirmationKey: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/me/password',
      tags: ['customers/me/password'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ currentPassword: Schema.String, newPassword: Schema.String }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/password',
      tags: ['customers/password'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          template: Schema.String,
          websiteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/resetPassword',
      tags: ['customers/resetPassword'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'If empty value given then the customer will be matched by the RP token.',
          }),
          newPassword: Schema.String,
          resetToken: Schema.String,
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataCustomerSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataCustomerSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/search',
      tags: ['customers/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataValidationResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataValidationResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/validate',
      tags: ['customers/validate'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ customer: CustomerDataCustomerInterfaceSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/V1/customers/:customerId',
    describeRoute({
      description: 'Get customer by Customer ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}',
      tags: ['customers/{customerId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/billingAddress',
      tags: ['customers/{customerId}/billingAddress'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/carts',
      tags: ['customers/{customerId}/carts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/confirm',
      tags: ['customers/{customerId}/confirm'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'True if the token is valid' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'True if the token is valid' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
      tags: ['customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          resetPasswordLinkToken: Schema.String,
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/permissions/readonly',
      tags: ['customers/{customerId}/permissions/readonly'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{customerId}/shippingAddress',
      tags: ['customers/{customerId}/shippingAddress'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'customers/{email}/activate',
      tags: ['customers/{email}/activate'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ confirmationKey: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(DirectoryDataCountryInformationInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(DirectoryDataCountryInformationInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(DirectoryDataCountryInformationInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DirectoryDataCountryInformationInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'directory/countries/{countryId}',
      tags: ['directory/countries/{countryId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ countryId: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DirectoryDataCurrencyInformationInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DirectoryDataCurrencyInformationInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets',
      tags: ['eav/attribute-sets'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSet: EavDataAttributeSetInterfaceSchema,
          entityTypeCode: Schema.String,
          skeletonId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/list',
      tags: ['eav/attribute-sets/list'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeSetId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSet: EavDataAttributeSetInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GiftWrappingDataWrappingSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GiftWrappingDataWrappingSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings',
      tags: ['gift-wrappings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings',
      tags: ['gift-wrappings'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'gift-wrappings/{wrappingId}',
      tags: ['gift-wrappings/{wrappingId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ wrappingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'giftregistry/mine/estimate-shipping-methods',
      tags: ['giftregistry/mine/estimate-shipping-methods'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate registry id',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Cart ID.' })),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Cart ID.' })),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The customer ID.',
          }),
          storeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/checkout-fields',
      tags: ['guest-carts/{cartId}/checkout-fields'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collect-totals',
      tags: ['guest-carts/{cartId}/collect-totals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The carrier code.' }),
          ),
          shippingMethodCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The shipping method code.' }),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryId: Schema.String, postcode: Schema.String }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
                  ),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/search-result',
      tags: ['guest-carts/{cartId}/collection-point/search-result'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/collection-point/select',
      tags: ['guest-carts/{cartId}/collection-point/select'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.Number.check(Schema.isInt()) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'The coupon code data.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/coupons/{couponCode}',
      tags: ['guest-carts/{cartId}/coupons/{couponCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, couponCode: Schema.String }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/delivery-option',
      tags: ['guest-carts/{cartId}/delivery-option'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ selectedOption: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/estimate-shipping-methods',
      tags: ['guest-carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
                    description: 'Array of items.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String, itemId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/order',
      tags: ['guest-carts/{cartId}/order'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
                    description: 'Array of payment methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/payment-methods',
      tags: ['guest-carts/{cartId}/payment-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Payment method ID.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Payment method ID.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/set-payment-information',
      tags: ['guest-carts/{cartId}/set-payment-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/shipping-information',
      tags: ['guest-carts/{cartId}/shipping-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/shipping-methods',
      tags: ['guest-carts/{cartId}/shipping-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/totals',
      tags: ['guest-carts/{cartId}/totals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-carts/{cartId}/totals-information',
      tags: ['guest-carts/{cartId}/totals-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'guest-giftregistry/{cartId}/estimate-shipping-methods',
      tags: ['guest-giftregistry/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate registry id',
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'hierarchy/move/{id}',
      tags: ['hierarchy/move/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ newParentId: Schema.Number.check(Schema.isInt()) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CompanyDataHierarchyInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CompanyDataHierarchyInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'hierarchy/{id}',
      tags: ['hierarchy/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'integration/admin/token',
      tags: ['integration/admin/token'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ password: Schema.String, username: Schema.String }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'integration/customer/token',
      tags: ['integration/customer/token'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ password: Schema.String, username: Schema.String }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoice/{invoiceId}/refund',
      tags: ['invoice/{invoiceId}/refund'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataCreditmemoCommentCreationInterfaceSchema),
          isOnline: Schema.optionalKey(Schema.Boolean),
          items: Schema.optionalKey(Schema.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataInvoiceSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataInvoiceSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices',
      tags: ['invoices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/',
      tags: ['invoices/'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataInvoiceInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceCommentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceCommentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/comments',
      tags: ['invoices/comments'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}',
      tags: ['invoices/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/capture',
      tags: ['invoices/{id}/capture'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataInvoiceCommentSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataInvoiceCommentSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/comments',
      tags: ['invoices/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/emails',
      tags: ['invoices/{id}/emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'invoices/{id}/void',
      tags: ['invoices/{id}/void'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/coupons',
      tags: ['negotiable-carts/{cartId}/coupons'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/coupons/{couponCode}',
      tags: ['negotiable-carts/{cartId}/coupons/{couponCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          couponCode: Schema.String,
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
                    description: 'An array of shipping methods.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/giftCards',
      tags: ['negotiable-carts/{cartId}/giftCards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['negotiable-carts/{cartId}/giftCards/{giftCardCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          giftCardCode: Schema.String,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/set-payment-information',
      tags: ['negotiable-carts/{cartId}/set-payment-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/shipping-information',
      tags: ['negotiable-carts/{cartId}/shipping-information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiable-carts/{cartId}/totals',
      tags: ['negotiable-carts/{cartId}/totals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/attachmentContent',
      tags: ['negotiableQuote/attachmentContent'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            ),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/decline',
      tags: ['negotiableQuote/decline'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.Number.check(Schema.isInt()), reason: Schema.String }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/pricesUpdated',
      tags: ['negotiableQuote/pricesUpdated'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteIds: Schema.Array(Schema.Number.check(Schema.isInt())) }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/request',
      tags: ['negotiableQuote/request'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
          ),
          quoteId: Schema.Number.check(Schema.isInt()),
          quoteName: Schema.String,
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/submitToCustomer',
      tags: ['negotiableQuote/submitToCustomer'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
          ),
          quoteId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}',
      tags: ['negotiableQuote/{quoteId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ quote: QuoteDataCartInterfaceSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(NegotiableQuoteDataCommentInterfaceSchema).annotate({
                    description: 'An array of quote comments.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(NegotiableQuoteDataCommentInterfaceSchema).annotate({
                    description: 'An array of quote comments.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}/comments',
      tags: ['negotiableQuote/{quoteId}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'negotiableQuote/{quoteId}/shippingMethod',
      tags: ['negotiableQuote/{quoteId}/shippingMethod'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shippingMethod: Schema.String.annotate({ description: 'The shipping method code.' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/invoice',
      tags: ['order/{orderId}/invoice'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataInvoiceCreationArgumentsInterfaceSchema),
          capture: Schema.optionalKey(Schema.Boolean),
          comment: Schema.optionalKey(SalesDataInvoiceCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataInvoiceItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/refund',
      tags: ['order/{orderId}/refund'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataCreditmemoCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Id of created Shipment.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Id of created Shipment.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'order/{orderId}/ship',
      tags: ['order/{orderId}/ship'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataShipmentCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataShipmentCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataShipmentItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
          packages: Schema.optionalKey(
            Schema.Array(SalesDataShipmentPackageCreationInterfaceSchema),
          ),
          tracks: Schema.optionalKey(Schema.Array(SalesDataShipmentTrackCreationInterfaceSchema)),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders',
      tags: ['orders'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/',
      tags: ['orders/'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/create',
      tags: ['orders/create'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderItemSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderItemSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/items',
      tags: ['orders/items'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderItemInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderItemInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/items/{id}',
      tags: ['orders/items/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}',
      tags: ['orders/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/cancel',
      tags: ['orders/{id}/cancel'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderStatusHistorySearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataOrderStatusHistorySearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/comments',
      tags: ['orders/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/comments',
      tags: ['orders/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/emails',
      tags: ['orders/{id}/emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/hold',
      tags: ['orders/{id}/hold'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Order status.' })),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Order status.' })),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/statuses',
      tags: ['orders/{id}/statuses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{id}/unhold',
      tags: ['orders/{id}/unhold'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderAddressInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataOrderAddressInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'orders/{parent_id}',
      tags: ['orders/{parent_id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderAddressInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products',
      tags: ['products'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products',
      tags: ['products'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product: CatalogDataProductInterfaceSchema,
          saveOptions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductRenderSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductRenderSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products-render-info',
      tags: ['products-render-info'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          storeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          currencyCode: Schema.String,
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets',
      tags: ['products/attribute-sets'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSet: EavDataAttributeSetInterfaceSchema,
          skeletonId: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/attributes',
      tags: ['products/attribute-sets/attributes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCode: Schema.String,
          attributeGroupId: Schema.Number.check(Schema.isInt()),
          attributeSetId: Schema.Number.check(Schema.isInt()),
          sortOrder: Schema.Number.check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups',
      tags: ['products/attribute-sets/groups'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ group: EavDataAttributeGroupInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeGroupSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeGroupSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups/list',
      tags: ['products/attribute-sets/groups/list'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/groups/{groupId}',
      tags: ['products/attribute-sets/groups/{groupId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/sets/list',
      tags: ['products/attribute-sets/sets/list'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeSetId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSet: EavDataAttributeSetInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductAttributeInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductAttributeInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/attributes',
      tags: ['products/attribute-sets/{attributeSetId}/attributes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeSetId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
      tags: ['products/attribute-sets/{attributeSetId}/attributes/{attributeCode}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.String, attributeCode: Schema.String }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attribute-sets/{attributeSetId}/groups',
      tags: ['products/attribute-sets/{attributeSetId}/groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeSetId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ group: EavDataAttributeGroupInterfaceSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes',
      tags: ['products/attributes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes',
      tags: ['products/attributes'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeTypeInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeTypeInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ option: EavDataAttributeOptionInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/attributes/{attributeCode}/options/{optionId}',
      tags: ['products/attributes/{attributeCode}/options/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeCode: Schema.String, optionId: Schema.String }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/base-prices',
      tags: ['products/base-prices'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataBasePriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataBasePriceInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataBasePriceInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/base-prices-information',
      tags: ['products/base-prices-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost',
      tags: ['products/cost'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataCostInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will return True if deleted.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will return True if deleted.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost-delete',
      tags: ['products/cost-delete'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataCostInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataCostInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/cost-information',
      tags: ['products/cost-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/downloadable-links/samples/{id}',
      tags: ['products/downloadable-links/samples/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/downloadable-links/{id}',
      tags: ['products/downloadable-links/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkTypeInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkTypeInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductLinkAttributeInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductLinkAttributeInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/links/{type}/attributes',
      tags: ['products/links/{type}/attributes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeInterfaceSchema).annotate({
                    description: 'list of media attributes',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeInterfaceSchema).annotate({
                    description: 'list of media attributes',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/media/types/{attributeSetName}',
      tags: ['products/media/types/{attributeSetName}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ attributeSetName: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/options',
      tags: ['products/options'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductCustomOptionTypeInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductCustomOptionTypeInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/options/{optionId}',
      tags: ['products/options/{optionId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ optionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price',
      tags: ['products/special-price'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price-delete',
      tags: ['products/special-price-delete'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataSpecialPriceInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataSpecialPriceInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/special-price-information',
      tags: ['products/special-price-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices',
      tags: ['products/tier-prices'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices',
      tags: ['products/tier-prices'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices-delete',
      tags: ['products/tier-prices-delete'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataTierPriceInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataTierPriceInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/tier-prices-information',
      tags: ['products/tier-prices-information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTypeInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTypeInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{productSku}/stockItems/{itemId}',
      tags: ['products/{productSku}/stockItems/{itemId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productSku: Schema.String, itemId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stockItem: CatalogInventoryDataStockItemInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editMode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          storeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          forceReload: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product: CatalogDataProductInterfaceSchema,
          saveOptions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}',
      tags: ['products/{sku}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DownloadableDataLinkInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DownloadableDataLinkInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links',
      tags: ['products/{sku}/downloadable-links'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links',
      tags: ['products/{sku}/downloadable-links'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DownloadableDataSampleInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DownloadableDataSampleInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/samples/{id}',
      tags: ['products/{sku}/downloadable-links/samples/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/downloadable-links/{id}',
      tags: ['products/{sku}/downloadable-links/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTierPriceInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTierPriceInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, customerGroupId: Schema.String }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          customerGroupId: Schema.String,
          qty: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          customerGroupId: Schema.String,
          price: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          qty: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links',
      tags: ['products/{sku}/links'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: CatalogDataProductLinkInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links',
      tags: ['products/{sku}/links'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(CatalogDataProductLinkInterfaceSchema) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links/{type}',
      tags: ['products/{sku}/links/{type}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, type: Schema.String })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/links/{type}/{linkedProductSku}',
      tags: ['products/{sku}/links/{type}/{linkedProductSku}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, type: Schema.String, linkedProductSku: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media',
      tags: ['products/{sku}/media'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'gallery entry ID' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'gallery entry ID' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media',
      tags: ['products/{sku}/media'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          entryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, entryId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          entryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductCustomOptionInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CatalogDataProductCustomOptionInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options',
      tags: ['products/{sku}/options'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if website successfully assigned to product',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if website successfully assigned to product',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites',
      tags: ['products/{sku}/websites'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if website successfully assigned to product',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'will returned True if website successfully assigned to product',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites',
      tags: ['products/{sku}/websites'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description:
                      'will returned True if website successfully unassigned from product',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description:
                      'will returned True if website successfully unassigned from product',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'products/{sku}/websites/{websiteId}',
      tags: ['products/{sku}/websites/{websiteId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          websiteId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(RequisitionListDataRequisitionListInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RequisitionListDataRequisitionListInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'requisition_lists',
      tags: ['requisition_lists'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaSearchResultInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaSearchResultInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns',
      tags: ['returns'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns',
      tags: ['returns'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}',
      tags: ['returns/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RmaDataCommentSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RmaDataCommentSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/comments',
      tags: ['returns/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/comments',
      tags: ['returns/{id}/comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: RmaDataCommentInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/labels',
      tags: ['returns/{id}/labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataTrackSearchResultInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RmaDataTrackSearchResultInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ track: RmaDataTrackInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returns/{id}/tracking-numbers/{trackId}',
      tags: ['returns/{id}/tracking-numbers/{trackId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          trackId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(FrameworkMetadataObjectInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(FrameworkMetadataObjectInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/custom',
      tags: ['returnsAttributeMetadata/custom'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataObjectClassName: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(CustomerDataAttributeMetadataInterfaceSchema),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/form/{formCode}',
      tags: ['returnsAttributeMetadata/form/{formCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'returnsAttributeMetadata/{attributeCode}',
      tags: ['returnsAttributeMetadata/{attributeCode}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules',
      tags: ['salesRules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rule: SalesRuleDataRuleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataRuleSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesRuleDataRuleSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/search',
      tags: ['salesRules/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rule: SalesRuleDataRuleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(FrameworkSearchSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(FrameworkSearchSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'search',
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[requestName]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog',
      tags: ['sharedCatalog'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SharedCatalogDataSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SharedCatalogDataSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/',
      tags: ['sharedCatalog/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}',
      tags: ['sharedCatalog/{id}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/assignCategories',
      tags: ['sharedCatalog/{id}/assignCategories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(CatalogDataCategoryInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/assignProducts',
      tags: ['sharedCatalog/{id}/assignProducts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ products: Schema.Array(CatalogDataProductInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/categories',
      tags: ['sharedCatalog/{id}/categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/products',
      tags: ['sharedCatalog/{id}/products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/unassignCategories',
      tags: ['sharedCatalog/{id}/unassignCategories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(CatalogDataCategoryInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{id}/unassignProducts',
      tags: ['sharedCatalog/{id}/unassignProducts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ products: Schema.Array(CatalogDataProductInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SharedCatalogDataSharedCatalogInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SharedCatalogDataSharedCatalogInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}',
      tags: ['sharedCatalog/{sharedCatalogId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({ description: 'true on success' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}',
      tags: ['sharedCatalog/{sharedCatalogId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/assignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/assignCompanies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companies: Schema.Array(CompanyDataCompanyInterfaceSchema) }),
      ),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/companies',
      tags: ['sharedCatalog/{sharedCatalogId}/companies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'sharedCatalog/{sharedCatalogId}/unassignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/unassignCompanies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companies: Schema.Array(CompanyDataCompanyInterfaceSchema) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/',
      tags: ['shipment/'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataShipmentInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentTrackInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentTrackInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/track',
      tags: ['shipment/track'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataShipmentTrackInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/track/{id}',
      tags: ['shipment/track/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}',
      tags: ['shipment/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataShipmentCommentSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataShipmentCommentSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentCommentInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataShipmentCommentInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataShipmentCommentInterfaceSchema })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/emails',
      tags: ['shipment/{id}/emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'Shipment label.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'Shipment label.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipment/{id}/label',
      tags: ['shipment/{id}/label'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataShipmentSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataShipmentSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'shipments',
      tags: ['shipments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockItemCollectionInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockItemCollectionInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockItems/lowStock/',
      tags: ['stockItems/lowStock/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          qty: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          currentPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockItemInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockItemInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockItems/{productSku}',
      tags: ['stockItems/{productSku}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productSku: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockStatusInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CatalogInventoryDataStockStatusInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'stockStatuses/{productSku}',
      tags: ['stockStatuses/{productSku}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productSku: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreConfigInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreConfigInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'store/storeConfigs',
      tags: ['store/storeConfigs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeCodes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataGroupInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataGroupInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataWebsiteInterfaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(StoreDataWebsiteInterfaceSchema)),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'id for the newly created Tax class' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'id for the newly created Tax class' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses',
      tags: ['taxClasses'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ taxClass: TaxDataTaxClassInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxClassSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxClassSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/search',
      tags: ['taxClasses/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'id for the newly created Tax class' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'id for the newly created Tax class' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{classId}',
      tags: ['taxClasses/{classId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ classId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ taxClass: TaxDataTaxClassInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxClassInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxClassInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxClassId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'True if the tax class was deleted, false otherwise',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'True if the tax class was deleted, false otherwise',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxClassId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates',
      tags: ['taxRates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates',
      tags: ['taxRates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxRateSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxRateSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/search',
      tags: ['taxRates/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules',
      tags: ['taxRules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules',
      tags: ['taxRules'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxRuleSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TaxDataTaxRuleSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/search',
      tags: ['taxRules/search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataTeamSearchResultsInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CompanyDataTeamSearchResultsInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/',
      tags: ['team/'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{companyId}',
      tags: ['team/{companyId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ team: CompanyDataTeamInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataTeamInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyDataTeamInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ team: CompanyDataTeamInterfaceSchema })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'team/{teamId}',
      tags: ['team/{teamId}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of successfully assigned shipment IDs.',
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of successfully assigned shipment IDs.',
                  }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server error',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'temando/rma/{rmaId}/shipments',
      tags: ['temando/rma/{rmaId}/shipments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rmaId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ returnShipmentIds: Schema.Array(Schema.String) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataTransactionSearchResultInterfaceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SalesDataTransactionSearchResultInterfaceSchema),
              ),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'transactions',
      tags: ['transactions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'searchCriteria[currentPage]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataTransactionInterfaceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SalesDataTransactionInterfaceSchema)),
            },
          },
          description: '200 Success.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '401 Unauthorized',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'transactions/{id}',
      tags: ['transactions/{id}'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
                ),
              ),
            },
          },
          description: '200 Success.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: '400 Bad Request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'worldpay-guest-carts/{cartId}/payment-information',
      tags: ['worldpay-guest-carts/{cartId}/payment-information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
