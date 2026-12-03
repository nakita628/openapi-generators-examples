import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BeezUPCommonChannelColumnIdSchema,
  BeezUPCommonEmailSchema,
  BeezUPCommonErrorResponseMessageSchema,
  BeezUPCommonLink3Schema,
  AccountInfoSchema,
  AccountPublicationsSchema,
  AccountSynchronizationListSchema,
  ActivateSubscriptionRequestSchema,
  AddChannelCatalogRequestSchema,
  AnalyticsIndexSchema,
  AnalyticsStoreIndexSchema,
  ApiCredentialsSchema,
  AutoImportConfigurationSchema,
  AutomaticTransitionInfoListSchema,
  BatchOrderOperationResponseSchema,
  BeezUPColumnConfigurationSchema,
  BillingPeriodListSchema,
  CatalogColumnListSchema,
  CatalogIndexSchema,
  CatalogStoreIndexSchema,
  CategoryListSchema,
  ChangeCustomColumnExpressionRequestSchema,
  ChangeCustomColumnRequestSchema,
  ChangeEmailRequestSchema,
  ChangeOrderListRequestSchema,
  ChangeOrderRequestSchema,
  ChangePasswordRequestSchema,
  ChangeUserColumnNameRequestSchema,
  ChannelCatalogSchema,
  ChannelCatalogCategoryConfigurationListSchema,
  ChannelCatalogColumnMappingListSchema,
  ChannelCatalogExportCacheInfoResponseSchema,
  ChannelCatalogExportationHistorySchema,
  ChannelCatalogListSchema,
  ChannelCatalogMarketplacePropertiesSchema,
  ChannelCatalogMarketplaceSettingsSchema,
  ChannelCatalogProductByChannelCatalogRequestSchema,
  ChannelCatalogProductByChannelCatalogResponseSchema,
  ChannelCatalogProductInfoSchema,
  ChannelCatalogProductInfoListSchema,
  ChannelCatalogProductsCountersSchema,
  ChannelColumnSchema,
  ChannelHeaderSchema,
  ChannelInfoSchema,
  ChannelRootCategorySchema,
  ClearMerchantOrderInfoListRequestSchema,
  CompanyInfoSchema,
  ComputeExpressionRequestSchema,
  ConfigureAutoImportIntervalRequestSchema,
  ConfigureAutomaticTransitionRequestSchema,
  ConfigureCatalogColumnCatalogRequestSchema,
  ConfigureCategoryRequestSchema,
  ContractsSchema,
  CopyOptimisationRequestSchema,
  CopyOptimisationResponseSchema,
  CostSettingsSchema,
  CreateContractSchema,
  CreateContractResponseSchema,
  CreateCustomColumnRequestSchema,
  CreateRuleRequestSchema,
  CreateStoreRequestSchema,
  CreateSubscriptionRequestSchema,
  CreditCardInfoSchema,
  CreditCardInfoResponseSchema,
  CustomColumnListSchema,
  CustomerIndexSchema,
  DetectedCatalogColumnListSchema,
  ErrorResponseMessageSchema,
  ErrorResponseMessagePaymentRequiredSchema,
  ExclusionFiltersSchema,
  ExclusionFiltersResponseSchema,
  ExportOrderListRequestSchema,
  FilterOperatorSchema,
  FriendEmailSchema,
  FunctionalityRightInfoSchema,
  GeneralSettingsSchema,
  GenerateBatchOrderInvoiceRequestSchema,
  GenerateBatchOrderInvoiceResponseSchema,
  GenerateOrderInvoiceRequestSchema,
  GetChannelCatalogProductInfoListRequestSchema,
  GetImportationProductsReportRequestSchema,
  GetImportationProductsReportResponseSchema,
  GetImportationReportResponseSchema,
  GetOrderInvoiceDesignPreviewResponseSchema,
  GetOrderInvoiceGeneralSettingsResponseSchema,
  GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
  GetProductsRequestSchema,
  ImportationCustomColumnListSchema,
  ImportationMonitoringSchema,
  ImportationTechnicalProgressionSchema,
  ImportationsPerStoreResponseSchema,
  ImportationsResponseSchema,
  InvoiceListSchema,
  LastManualImportInputConfigurationSchema,
  LegacyTrackingChannelCatalogSchema,
  LegacyTrackingChannelCatalogListSchema,
  LinksGetChannelCatalogLinkSchema,
  LinksGetStoreLinkSchema,
  LoginRequestSchema,
  MapBeezUPColumnRequestSchema,
  MarketplaceChannelCatalogListSchema,
  OfferSchema,
  OfferRequestSchema,
  OptimiseAllRequestSchema,
  OptimiseRequestSchema,
  OrderSchema,
  OrderExportationsSchema,
  OrderHistorySchema,
  OrderIndexSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListFullSchema,
  OrderListLightSchema,
  OrderListRequestSchema,
  PersonalInfoSchema,
  PreviewOrderInvoiceRequestSchema,
  PreviewOrderInvoiceResponseSchema,
  ProductSchema,
  ProductListSchema,
  ProductOverridesSchema,
  ProductSampleSchema,
  ProfilePictureInfoSchema,
  ProfilePictureInfoResponseSchema,
  PublicChannelIndexSchema,
  PublicChannelInfoListSchema,
  PublicListOfValuesResponseSchema,
  PublicLovIndexSchema,
  PublishCatalogToMarketplaceRequestSchema,
  RandomProductListSchema,
  RegisterRequestSchema,
  ReportByCategoryRequestSchema,
  ReportByCategoryResponseSchema,
  ReportByChannelRequestSchema,
  ReportByChannelResponseSchema,
  ReportByDayPerStoreResponseSchema,
  ReportByDayRequestSchema,
  ReportByDayResponseSchema,
  ReportByProductRequestSchema,
  ReportByProductResponseSchema,
  ReportFilterSchema,
  ReportFilterListSchema,
  RuleSchema,
  RuleExecutionReportingsSchema,
  RuleListSchema,
  SaveReportFilterRequestSchema,
  SaveStoreAlertsRequestSchema,
  ScheduleAutoImportRequestSchema,
  SetChannelCatalogMarketplaceSettingsRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
  StandardOffersSchema,
  StartManualImportRequestSchema,
  StoreSchema,
  StoreAlertsSchema,
  StoreListSchema,
  StoreSharesSchema,
  StoreTrackingStatusSchema,
  SubscriptionIndexSchema,
  SubscriptionPushReportingSchema,
  TerminateContractSchema,
  TrackedClicksSchema,
  TrackedExternalOrdersSchema,
  TrackedOrdersSchema,
  TrackingStatusSchema,
  UpdateRuleRequestSchema,
  UpdateStoreRequestSchema,
  UpgradeOfferRequiredSchema,
  UserFriendInfoSchema,
  UserListOfValuesResponseSchema,
  UserLovIndexSchema,
  ZendeskTokenSchema,
  _304NotModifiedResponse,
  _412PreConditionFailedResponse,
  BadRequestResponseResponse,
  GeneralErrorResponse,
  StoreNotFoundResponseResponse,
  GenerateBatchOrderInvoiceErrorResponseResponse,
  ImportAlreadyInProgressResponse,
  ImportStartedResponse,
  OrderGenerateForbiddenResponseResponse,
  OrderGenerateTooManyRequestsResponseResponse,
  OrderInvoiceConflictResponseResponse,
  OrderInvoiceDesignSettingsNotFoundResponseResponse,
  OrderInvoiceGeneralSettingsNotFoundResponseResponse,
  OrderInvoiceNotFoundResponse,
  OrderNotFoundResponseResponse,
  OrderSubscriptionTargetNotAvailableResponseResponse,
  OwnerIdNotAuthorizedResponseResponse,
  ProcessingResponseResponse,
  RetryRejectedResponseResponse,
  SaveOrderInvoiceDesignSettingsBadRequestResponseResponse,
  SaveOrderInvoiceGeneralSettingsBadRequestResponseResponse,
  SubscriptionAlreadyExistsResponseResponse,
  SubscriptionNotFoundResponseResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/public/channels/',
    describeRoute({
      description:
        'Use this operation to get the correct link to the channels and to the list of values',
      operationId: 'GetChannelsIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelIndexSchema)),
            },
          },
          description: 'Channel list regrouped by country and links to list of values',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get public channel index',
      tags: ['Public - Channels - Public Channels'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    describeRoute({
      operationId: 'GetChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    channels: [
                      {
                        homeUrl: 'http://www.amazon.fr',
                        logoUrl:
                          'http://beezupcdn.blob.core.windows.net/comparators/Amazon%2520Direct%2520FRA.png',
                        name: 'Amazon Direct FRA',
                        types: ['Marketplace'],
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PublicChannelInfoListSchema)),
            },
          },
          description: 'The channel list for one country',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Channel country not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'The channel list for one country',
      tags: ['Public - Channels - Public Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ countryIsoCode: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/',
    describeRoute({
      operationId: 'GetPublicLovIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicLovIndexSchema)),
            },
          },
          description: 'Get the list names',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '304': {
          description:
            'The ETag sent in the http header If-None-Match did not change. So you can keep your version.',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get all list names',
      tags: ['Public - List of Values - LOV'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/:listName',
    describeRoute({
      operationId: 'GetPublicListOfValues',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicListOfValuesResponseSchema)),
            },
          },
          description: 'The list of values',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            'Content-Language': {
              description: 'Indicates the language use in the response',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '304': {
          description:
            'The ETag sent in the http header If-None-Match did not change. So you can keep your version.',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'List not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the list of values related to this list name',
      tags: ['Public - List of Values - LOV'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/login',
    describeRoute({
      description: 'User Login - The login will give your tokens',
      operationId: 'Login',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCredentialsSchema)),
            },
          },
          description: 'Your tokens',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': { description: 'Invalid credentials' },
        '500': GeneralErrorResponse,
      },
      summary: 'Login',
      tags: ['Public - Security - Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/lostpassword',
    describeRoute({
      description: 'Lost password - Your password will be regenerated and sent to your email',
      operationId: 'LostPassword',
      responses: {
        '204': { description: 'New password sent' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': { description: 'Email not found' },
        '500': GeneralErrorResponse,
        '502': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Problem with SMTP service',
        },
      },
      summary: 'Lost password',
      tags: ['Public - Security - Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(BeezUPCommonEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/register',
    describeRoute({
      description: 'User Registration - Create a new user on BeezUP',
      operationId: 'Register',
      responses: {
        '204': { description: 'Customer registered' },
        '400': { description: 'Email or password is invalid. Disposable email are refused.' },
        '409': { description: 'Email already used' },
        '500': GeneralErrorResponse,
      },
      summary: 'User Registration',
      tags: ['Public - Security - Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/',
    describeRoute({
      operationId: 'AnalyticsIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsIndexSchema)),
            },
          },
          description: 'Analytics API operation index',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the Analytics API operation index',
      tags: ['Analytics - Global'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/reports/byday',
    describeRoute({
      description: 'Get the report by day for a StoreId',
      operationId: 'GetStoreReportByDayPerStore',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportByDayPerStoreResponseSchema)),
            },
          },
          description: 'Your reporting by day',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the report by day for a StoreId',
      tags: ['Analytics - Statistics'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportByDayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/tracking/status',
    describeRoute({
      description:
        'Clicks and orders are eventually consistent. \\\nThis operation gets the current global state of projections.\n',
      operationId: 'GetTrackingStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingStatusSchema)),
            },
          },
          description: 'The tracking status informations',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the global synchronization status of clicks and orders',
      tags: ['Analytics - Tracking'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId',
    describeRoute({
      operationId: 'AnalyticsStoreIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsStoreIndexSchema)),
            },
          },
          description: 'Analytics API operation index for one store',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the Analytics API operation index for one store',
      tags: ['Analytics - Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    describeRoute({
      description:
        '/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n',
      operationId: 'OptimiseAll',
      responses: {
        '204': { description: 'Products optimisatized' },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Optimise all products',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OptimiseAllRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    describeRoute({
      description:
        "/!\\ WARNING /!\\ \\\nThis operation will reenable or disable products's category for every channel indicated in the body.\n",
      operationId: 'OptimiseByCategory',
      responses: {
        '204': { description: 'Products optimisatized' },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Optimise products by category',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          catalogCategoryId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        )
          .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
          .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    describeRoute({
      description: '/!\\ WARNING /!\\ \\\nApply the operation on every product on this channel.\n',
      operationId: 'OptimiseByChannel',
      responses: {
        '204': { description: 'Products optimisatized' },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Optimise products by channel',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    describeRoute({
      description:
        '/!\\ WARNING /!\\ \\\nThis operation will reenable or disable this product for every channel indicated in the body.\n',
      operationId: 'OptimiseByProduct',
      responses: {
        '204': { description: 'Product(s) optimisatized' },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Optimise product',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        )
          .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
          .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    describeRoute({
      operationId: 'CopyOptimisation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CopyOptimisationResponseSchema)),
            },
          },
          description: 'Products optimisatisation copied',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Copy product optimisations between 2 channels',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CopyOptimisationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    describeRoute({
      description:
        '/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n',
      operationId: 'Optimise',
      responses: {
        '204': { description: 'Products optimisatized' },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Optimise products by page',
      tags: ['Analytics - Optimisations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OptimiseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    describeRoute({
      description: 'Get the report by category',
      operationId: 'GetStoreReportByCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportByCategoryResponseSchema)),
            },
          },
          description: 'Your reporting by channel',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the report by category',
      tags: ['Analytics - Statistics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportByCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    describeRoute({
      description: 'Get the report by channel',
      operationId: 'GetStoreReportByChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportByChannelResponseSchema)),
            },
          },
          description: 'Your reporting by channel',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the report by channel',
      tags: ['Analytics - Statistics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportByChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    describeRoute({
      description: 'Get the report by day for a StoreId',
      operationId: 'GetStoreReportByDay',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportByDayResponseSchema)),
            },
          },
          description: 'Your reporting by day',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the report by day for a StoreId',
      tags: ['Analytics - Statistics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportByDayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    describeRoute({
      description: 'Get the report by product',
      operationId: 'GetStoreReportByProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportByProductResponseSchema)),
            },
          },
          description: 'Your reporting by product',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the report by product',
      tags: ['Analytics - Statistics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportByProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    describeRoute({
      operationId: 'GetReportFilters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportFilterListSchema)),
            },
          },
          description: 'Report filter list',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get report filter list for the given store',
      tags: ['Analytics - Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    describeRoute({
      operationId: 'GetReportFilter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportFilterSchema)) },
          },
          description: 'Report filter',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Report filter not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the report filter description',
      tags: ['Analytics - Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    describeRoute({
      operationId: 'SaveReportFilter',
      responses: {
        '204': { description: 'Report filter saved' },
        '400': BadRequestResponseResponse,
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'This report filter is used by rule. In the error message you will find the rule identifier.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'This report filter identifier is already used by another store, please check your identifiers.',
        },
        '404': StoreNotFoundResponseResponse,
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Report filter name already exists',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Save the report filter',
      tags: ['Analytics - Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveReportFilterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    describeRoute({
      operationId: 'DeleteReportFilter',
      responses: {
        '204': { description: 'Report filter deleted' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'This report filter is used by rule. In the error message you will find the rule identifier.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Report filter not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete the report filter',
      tags: ['Analytics - Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    describeRoute({
      operationId: 'GetRules',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RuleListSchema)) },
          },
          description: 'Rule list',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Gets the list of rules for a given store',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    describeRoute({
      operationId: 'CreateRule',
      responses: {
        '204': { description: 'Rule created' },
        '400': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Period on filter cannot be custom or filter does not exist',
        },
        '401': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not allowed to use rules. Please upgrade your offer or contact us.',
        },
        '403': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Reached the maximum amount of rules allowed for your offer. Please upgrade your offer or contact us.',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Rule creation',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    describeRoute({
      operationId: 'GetRulesExecutions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RuleExecutionReportingsSchema)),
            },
          },
          description: 'Rules executions list',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the rules execution history',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/run',
    describeRoute({
      operationId: 'RunRules',
      responses: {
        '204': { description: 'All rules executed.' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not allowed to use rules. Please upgrade your offer or contact us.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Run all rules for this store',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    describeRoute({
      operationId: 'GetRule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RuleSchema)) },
          },
          description: 'Get Rule',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Gets the rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    describeRoute({
      operationId: 'DeleteRule',
      responses: {
        '204': { description: 'Rule deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete Rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    describeRoute({
      operationId: 'UpdateRule',
      responses: {
        '204': { description: 'Rule updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Filter does not exist or period on filter cannot be custom',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not allowed to use rules. Please upgrade your offer or contact us.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Update Rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    describeRoute({
      operationId: 'DisableRule',
      responses: {
        '204': { description: 'Rule disabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Disable rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    describeRoute({
      operationId: 'EnableRule',
      responses: {
        '204': { description: 'Rune enabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Enable rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    describeRoute({
      operationId: 'MoveDownRule',
      responses: {
        '204': { description: 'Rule moved down' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Priority can only be changed when more than one rule is defined',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Move the rule down',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    describeRoute({
      operationId: 'MoveUpRule',
      responses: {
        '204': { description: 'Rule moved up' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Priority can only be changed when more than one rule is defined',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Move the rule up',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    describeRoute({
      operationId: 'RunRule',
      responses: {
        '204': { description: 'Rule executed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule is not enabled. Please enable this run before trying to run it.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not allowed to use rules. Please upgrade your offer or contact us.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rule not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Rules for this store are currently running. Please try again later.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Run rule',
      tags: ['Analytics - Rules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    describeRoute({
      operationId: 'GetStoreTrackedClicks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackedClicksSchema)),
            },
          },
          description: 'Click list',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the latest tracked clicks',
      tags: ['Analytics - Tracking'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/externalorders',
    describeRoute({
      operationId: 'GetStoreTrackedExternalOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackedExternalOrdersSchema)),
            },
          },
          description: 'External Order list',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the latest tracked external orders',
      tags: ['Analytics - Tracking'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/orders',
    describeRoute({
      operationId: 'GetStoreTrackedOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackedOrdersSchema)),
            },
          },
          description: 'Order list',
        },
        '400': BadRequestResponseResponse,
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the latest tracked orders',
      tags: ['Analytics - Tracking'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/status',
    describeRoute({
      description:
        'Clicks and orders are eventually consistent. \\\nThis operation gets the current state of projections for a store.\n',
      operationId: 'GetStoreTrackingStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreTrackingStatusSchema)),
            },
          },
          description: 'Store Tracking Status',
        },
        '404': StoreNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the synchronization status of clicks and orders of a store',
      tags: ['Analytics - Tracking'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/',
    describeRoute({
      description:
        'The operation will give you all the operations you will be able to do and all the LOV used in this API.',
      operationId: 'CatalogIndex',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogIndexSchema)) },
          },
          description: 'OK',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the index of the catalog API',
      tags: ['Catalogs - Global'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/beezupColumns',
    describeRoute({
      description:
        'Get the BeezUP columns, this columns are used for mapping during the manual catalog importation process.',
      operationId: 'Catalog_GetBeezUPColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(BeezUPColumnConfigurationSchema)),
              ),
            },
          },
          description: 'The catalog API index',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the BeezUP columns',
      tags: ['Catalogs - Global'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/importations',
    describeRoute({
      operationId: 'Importation_GetReportingsAllStores',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportationsPerStoreResponseSchema)),
            },
          },
          description: 'The last importation reportings',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'UserId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the latest catalog importation reporting for all your stores',
      tags: ['Catalogs - Importation Process'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId',
    describeRoute({
      description:
        'The operation will give you all the operations you will be able to do on this store for this API.',
      operationId: 'CatalogStoreIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogStoreIndexSchema)),
            },
          },
          description: 'The catalog index',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the index of the catalog API for this store',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    describeRoute({
      operationId: 'Auto_GetAutoImportConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutoImportConfigurationSchema)),
            },
          },
          description: 'Auto import configuration',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId or Auto Import configuration not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the auto import configuration',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    describeRoute({
      operationId: 'Auto_DeleteAutoImport',
      responses: {
        '204': { description: 'Auto import deleted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when the catalog auto import is not configured.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete Auto Import',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    describeRoute({
      description:
        'Once you have made your fist manual catalog importation with success, you can call this operation to import it automatically. No parameter required, we know which one it is.',
      operationId: 'Importation_ActivateAutoImport',
      responses: {
        '204': { description: 'Auto import activated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when the user tries to auto import a local file.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'When a catalog importation is already in progress!',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Activate the auto importation of the last successful manual catalog importation.',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    describeRoute({
      operationId: 'Auto_PauseAutoImport',
      responses: {
        '204': { description: 'Auto import paused' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when the catalog auto import is not configured.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Pause Auto Import',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    describeRoute({
      operationId: 'Auto_ResumeAutoImport',
      responses: {
        '204': { description: 'Auto import resumed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when the catalog auto import is not configured.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Resume Auto Import',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    describeRoute({
      operationId: 'Auto_ConfigureAutoImportInterval',
      responses: {
        '204': { description: 'Auto import scheduling interval saved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            '\nWhen the min catalog Auto Import scheduling interval delay has been reached.\nWhen the max catalog Auto Import count has been reached.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure Auto Import Interval',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConfigureAutoImportIntervalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    describeRoute({
      operationId: 'Auto_ScheduleAutoImport',
      responses: {
        '204': { description: 'Auto import scheduling saved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            '\nWhen the max catalog Auto Import count has been reached.\nWhen the min catalog Auto Import scheduling interval delay has been reached.\nWhen the max catalog Auto Import count has been reached.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure Auto Import Schedules',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ScheduleAutoImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    describeRoute({
      operationId: 'Auto_StartAutoImport',
      responses: {
        '202': ImportStartedResponse,
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when the catalog auto import is not configured.\nWhen a user column name is duplicate.\nWhen the catalog column name are duplicate.\nWhen the BeezUP column have duplicate mapping.\nOccurs when the required beezup column is not mapped to any column.\nOccurs when the category hierarchy is not correctly mapped.\nOccurs when the duplicate strategy on {catalogColumnName} is not found.\nWhen the user tries to import to ofen the catalog file to download count max limit has been reached.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'An importation is already in progress',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Start Auto Import Manually',
      tags: ['Catalogs - Auto'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    describeRoute({
      operationId: 'Catalog_GetCatalogColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogColumnListSchema)),
            },
          },
          description: 'Catalog column list',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get catalog column list',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    describeRoute({
      operationId: 'Catalog_ChangeCatalogColumnUserName',
      responses: {
        '204': { description: 'Catalog column user name changed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'When a user column name is duplicate.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when a catalog column is not found.',
        },
        '409': ImportAlreadyInProgressResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Change Catalog Column User Name',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    describeRoute({
      operationId: 'Catalog_GetCategories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryListSchema)) },
          },
          description: 'Categories',
          headers: {
            'Content-Encoding': {
              description: 'Indicates the compression use in the response',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get category list',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    describeRoute({
      operationId: 'Catalog_GetCustomColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomColumnListSchema)),
            },
          },
          description: 'Custom column list',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get custom column list',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    describeRoute({
      operationId: 'Catalog_ComputeExpression',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Compute an expression',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Occurs when the expression cannot be computed',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Compute the expression for this catalog.',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ComputeExpressionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    describeRoute({
      operationId: 'Catalog_SaveCustomColumn',
      responses: {
        '204': { description: 'Custom column saved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a catalog custom column id is already used by a catalog column.\nWhen the catalog custom column count limit has been reached.',
        },
        '404': { description: 'Occurs when a user tries to work on the wrong store.' },
        '409': ImportAlreadyInProgressResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Create or replace a custom column',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateCustomColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    describeRoute({
      operationId: 'Catalog_DeleteCustomColumn',
      responses: {
        '204': { description: 'Custom column deleted' },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when the parent category is not found.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong store.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'When a catalog importation is already in progress!',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete custom column',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    describeRoute({
      operationId: 'Catalog_GetCustomColumnExpression',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'],
                  }),
                ),
              ),
            },
          },
          description: 'Encrypted expression',
        },
        '404': {
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when a catalog custom column is not found.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the encrypted custom column expression',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    describeRoute({
      operationId: 'Catalog_ChangeCustomColumnExpression',
      responses: {
        '204': { description: 'Custom column expression saved' },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when the user try to change a custom column related to a Category. If you want to change this custom column expression you have to make a new manual importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when a catalog custom column is not found.',
        },
        '409': ImportAlreadyInProgressResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Change custom column expression',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeCustomColumnExpressionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    describeRoute({
      operationId: 'Catalog_ChangeCustomColumnUserName',
      responses: {
        '204': { description: 'Custom column renamed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'When a user column name is duplicate.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when a catalog column is not found.',
        },
        '409': ImportAlreadyInProgressResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Change Custom Column User Name',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    describeRoute({
      operationId: 'Importation_GetReportings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportationsResponseSchema)),
            },
          },
          description: 'The last importation reportings',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the latest catalog importation reporting',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    describeRoute({
      operationId: 'Importation_StartManualUpdate',
      responses: {
        '202': ImportStartedResponse,
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Missing Input configuration in the request\nOccurs when there is a duplicate file number in the input configuration\nOccurs when there is a duplicate file Uri in the input configuration',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        '409': ImportAlreadyInProgressResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Start Manual Import',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StartManualImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    describeRoute({
      operationId: 'Importation_GetImportationMonitoring',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportationMonitoringSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'ExecutionId not found or not yet synchronized. If not synchronized within 30 sec after the import has been started, please contact our support',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the importation status',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    describeRoute({
      operationId: 'Importation_Cancel',
      responses: {
        '204': { description: 'Catalog importation canceled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Cancel importation',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    describeRoute({
      operationId: 'Importation_GetDetectedCatalogColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DetectedCatalogColumnListSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'ExecutionId not found or not yet synchronized. If not synchronized within 30 sec, please contact our support',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Catalog preparation read step is not completed. Please refer to the reporting of this execution for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get detected catalog columns during this importation.',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    describeRoute({
      operationId: 'Importation_ConfigureCatalogColumn',
      responses: {
        '204': {
          description:
            'Catalog column configured. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: '\nWhen the catalog column name is not found',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure catalog column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConfigureCatalogColumnCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    describeRoute({
      operationId: 'Importation_IgnoreColumn',
      responses: {
        '204': {
          description:
            'Catalog column ignored. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Ignore Column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    describeRoute({
      operationId: 'Importation_MapCatalogColumn',
      responses: {
        '204': {
          description:
            'Catalog column mapped. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Map catalog column to a BeezUP column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    describeRoute({
      operationId: 'Importation_ReattendColumn',
      responses: {
        '204': {
          description:
            'Catalog column reattended. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Reattend Column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    describeRoute({
      operationId: 'Importation_UnmapCatalogColumn',
      responses: {
        '204': {
          description:
            'Catalog Column unmapped. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Unmap catalog column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    describeRoute({
      operationId: 'Importation_Commit',
      responses: {
        '204': { description: 'Catalog importation committed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Commit Importation',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    describeRoute({
      operationId: 'Importation_CommitColumns',
      responses: {
        '204': {
          description:
            'Columns configuration have been committed. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'When a user column name is duplicate.\nWhen the catalog column name are duplicate.\nWhen the BeezUP column have duplicate mapping.\nOccurs when the required beezup column is not mapped to any column.\nOccurs when the category hierarchy is not correctly mapped.\nWhen the catalog column count limit has been reached.\nWhen the catalog custom column count limit has been reached.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Commit columns',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    describeRoute({
      description:
        'This operation should be used after you have mapped the required BeezUP Columns',
      operationId: 'Importation_ConfigureRemainingCatalogColumns',
      responses: {
        '204': {
          description:
            'Remaining catalog columns have been configured. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'When a user column name is duplicate.\nWhen the catalog column name are duplicate.\nWhen the BeezUP column have duplicate mapping.\nOccurs when the required beezup column is not mapped to any column.\nOccurs when the category hierarchy is not correctly mapped.\nOccurs when the duplicate strategy on {catalogColumnName} is not found.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': { description: 'Occurs when this importation is already finished.' },
        default: GeneralErrorResponse,
      },
      summary: 'Configure remaining catalog columns',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    describeRoute({
      operationId: 'Importation_GetCustomColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportationCustomColumnListSchema)),
            },
          },
          description: 'Custom columns of current Importation successfully retrieved',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'ExecutionId not found or not yet synchronized. If not synchronized within 30 sec, please contact our support',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Catalog preparation read step is not completed. Please refer to the reporting of this execution for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get custom columns currently place in this importation',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    describeRoute({
      operationId: 'Importation_SaveCustomColumn',
      responses: {
        '204': {
          description:
            'Custom column configured. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Create or replace a custom column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeCustomColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    describeRoute({
      operationId: 'Importation_DeleteCustomColumn',
      responses: {
        '204': { description: 'When the custom column for this importation is correctly deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete Custom Column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    describeRoute({
      operationId: 'Importation_GetCustomColumnExpression',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'],
                  }),
                ),
              ),
            },
          },
          description: 'Encrypted expression',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'ExecutionId not found or not yet synchronized. If not synchronized within 30 sec, please contact our support',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Catalog preparation read step is not completed. Please refer to the reporting of this execution for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the encrypted custom column expression in this importation',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    describeRoute({
      operationId: 'Importation_MapCustomColumn',
      responses: {
        '204': {
          description:
            'Custom column mapped. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Map custom column to a BeezUP column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    describeRoute({
      operationId: 'Importation_UnmapCustomColumn',
      responses: {
        '204': {
          description:
            'Custom column unmapped. This operation has no impact on the current catalog until you commit the catalog importation.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.\nOccurs when a catalog column is not found.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Unmap custom column',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    describeRoute({
      operationId: 'Importation_GetProductSample',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductSampleSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          description:
            "ExecutionId not found or not yet synchronized. If not synchronized within 30 sec, please contact our support\n      schema:\n$ref: 'https://api.beezup.com/swaggerhub/domains/BeezUP/api.beezup.com/v2#/definitions/BeezUP.Common.ErrorResponseMessage'",
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Catalog preparation read step is not completed. Please refer to the reporting of this execution for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary:
        'Get the product sample related to this importation with all columns (catalog and custom)',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(99),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    describeRoute({
      description:
        '/!\\ Use this operation only when you just changed the custom column expression and you want to get a precise the property value. Otherwise use the operation Importation_GetProductSample which will give you all property values',
      operationId: 'Importation_GetProductSampleCustomColumnValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['A value computed from a expression'],
                  }),
                ),
              ),
            },
          },
          description: 'Product sample custom column value',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'ExecutionId not found or not yet synchronized. If not synchronized within 30 sec, please contact our support',
          headers: {
            'Retry-After': {
              description: 'The duration in second to wait before polling this resource',
              schema: { default: '5', minimum: 5, type: 'integer' },
              'x-example': '5',
            },
          },
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Catalog preparation read step is not completed. Please refer to the reporting of this execution for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get product sample custom column value related to this importation.',
      tags: ['Catalogs - Importation Catalog Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(99),
            ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    describeRoute({
      operationId: 'Importation_GetProductsReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetImportationProductsReportResponseSchema),
              ),
            },
          },
          description: 'Get Products Report Response',
        },
        '404': {
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': { description: 'Report Not ready Yet. Please retry in a few minutes.' },
      },
      summary: 'Importation Get Products Report',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetImportationProductsReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    describeRoute({
      operationId: 'Importation_GetReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetImportationReportResponseSchema)),
            },
          },
          description: 'Get Report Response',
        },
        '404': {
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': { description: 'Report Not ready Yet. Please retry in a few minutes.' },
      },
      summary: 'Importation Get Report',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    describeRoute({
      operationId: 'Importation_TechnicalProgression',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImportationTechnicalProgressionSchema)),
            },
          },
          description: 'When the technical progression is correctly retrived',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Occurs when a user tries to work on the wrong store.\nOccurs when the message concerns the wrong execution.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when this importation is already finished.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get technical progression',
      tags: ['Catalogs - Importation Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    describeRoute({
      operationId: 'Importation_GetManualUpdateLastInputConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LastManualImportInputConfigurationSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId or Manual Update last configuration not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the last input configuration',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    describeRoute({
      operationId: 'Catalog_GetProductBySku',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductSchema)) },
          },
          description: 'Product',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId or Product not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get product by Sku',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    describeRoute({
      operationId: 'Catalog_GetProducts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductListSchema)) },
          },
          description: 'Product list',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get product list',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetProductsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    describeRoute({
      description: 'We will return 10 products randomly selected with all product values',
      operationId: 'Catalog_GetRandomProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RandomProductListSchema)),
            },
          },
          description: 'Random product list',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get random product list',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    describeRoute({
      operationId: 'Catalog_GetProductByProductId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductSchema)) },
          },
          description: 'Product',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get product by ProductId',
      tags: ['Catalogs - Catalog'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/',
    describeRoute({
      operationId: 'GetChannelCatalogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogListSchema)),
            },
          },
          description: 'OK',
        },
        default: GeneralErrorResponse,
      },
      summary: 'List all your current channel catalogs',
      tags: ['Channel Catalogs - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/',
    describeRoute({
      operationId: 'AddChannelCatalog',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinksGetChannelCatalogLinkSchema)),
            },
          },
          description: 'When the channel has been successfully added for this store',
          headers: {
            Location: {
              description: 'The new location',
              schema: { type: 'string' },
              'x-example': '/v2/user/channelCatalogs/6d6b04de-406b-4539-8e7e-bf3e8da5dfb0',
            },
            'Retry-After': {
              description: 'The duration in second to wait before polling this resource',
              schema: { default: '5', minimum: 5, type: 'integer' },
              'x-example': '5',
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'StoreId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Add a new channel catalog',
      tags: ['Channel Catalogs - Global'],
    }),
    validator('json', Schema.toStandardSchemaV1(AddChannelCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/filterOperators',
    describeRoute({
      operationId: 'GetChannelCatalogFilterOperators',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FilterOperatorSchema))),
            },
          },
          description: 'Channel catalog  filter operator list',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog filter operators',
      tags: ['Channel Catalogs - Global'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/products',
    describeRoute({
      operationId: 'GetChannelCatalogProductByChannelCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogResponseSchema),
              ),
            },
          },
          description: 'The channel catalog product by channel catalog',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog products related to these channel catalogs',
      tags: ['Channel Catalogs - Products'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId',
    describeRoute({
      operationId: 'GetChannelCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogSchema)),
            },
          },
          description: 'Channel catalog',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the channel catalog information',
      tags: ['Channel Catalogs - Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    describeRoute({
      operationId: 'DeleteChannelCatalog',
      responses: {
        '204': { description: 'Channel catalog deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete the channel catalog',
      tags: ['Channel Catalogs - Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    describeRoute({
      operationId: 'GetChannelCatalogCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChannelCatalogCategoryConfigurationListSchema),
              ),
            },
          },
          description: 'Channel catalog category mappings',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog categories',
      tags: ['Channel Catalogs - Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    describeRoute({
      operationId: 'ConfigureChannelCatalogCategory',
      responses: {
        '204': { description: 'Channel catalog category configured' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest. See Error Response for more details',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure channel catalog category',
      tags: ['Channel Catalogs - Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConfigureCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    describeRoute({
      operationId: 'DisableChannelCatalogCategoryMapping',
      responses: {
        '204': { description: 'Channel catalog category mapping disabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Disable a channel catalog category mapping',
      tags: ['Channel Catalogs - Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    describeRoute({
      operationId: 'ReenableChannelCatalogCategoryMapping',
      responses: {
        '204': { description: 'Channel catalog category mapping reenabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Reenable a channel catalog category mapping',
      tags: ['Channel Catalogs - Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    describeRoute({
      operationId: 'ConfigureChannelCatalogColumnMappings',
      responses: {
        '204': { description: 'Channel catalog column mappings configured' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure channel catalog column mappings',
      tags: ['Channel Catalogs - Column Mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelCatalogColumnMappingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    describeRoute({
      operationId: 'DisableChannelCatalog',
      responses: {
        '204': { description: 'Channel catalog disabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong ChanelCatalogId.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Disable a channel catalog',
      tags: ['Channel Catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    describeRoute({
      operationId: 'EnableChannelCatalog',
      responses: {
        '204': { description: 'Channel catalog enabled' },
        '402': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpgradeOfferRequiredSchema)),
            },
          },
          description: 'You have to upgrade your offer to activate this channel catalog',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong ChanelCatalogId.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Enable a channel catalog',
      tags: ['Channel Catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    describeRoute({
      operationId: 'GetChannelCatalogExclusionFilters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExclusionFiltersResponseSchema)),
            },
          },
          description: 'Channel catalog exclusion filter list',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog exclusion filters',
      tags: ['Channel Catalogs - Exclusion Filters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    describeRoute({
      operationId: 'ConfigureChannelCatalogExclusionFilters',
      responses: {
        '204': { description: 'Channel catalog exclusion filter list configured' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest. See Error Response for more details',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure channel catalog exclusion filters',
      tags: ['Channel Catalogs - Exclusion Filters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExclusionFiltersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    describeRoute({
      operationId: 'GetChannelCatalogExportationCacheInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChannelCatalogExportCacheInfoResponseSchema),
              ),
            },
          },
          description: 'Channel catalog exportation cache information',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the exportation cache information',
      tags: ['Channel Catalogs - Exportations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    describeRoute({
      operationId: 'ClearChannelCatalogExportationCache',
      responses: {
        '204': { description: 'Channel catalog exportation cache cleared' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Clear the exportation cache',
      tags: ['Channel Catalogs - Exportations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    describeRoute({
      operationId: 'GetChannelCatalogExportationHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogExportationHistorySchema)),
            },
          },
          description: 'Channel catalog exportation history',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the exportation history',
      tags: ['Channel Catalogs - Exportations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(25),
              Schema.isLessThanOrEqualTo(100),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    describeRoute({
      operationId: 'GetChannelCatalogProductInfoList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogProductInfoListSchema)),
            },
          },
          description: 'Channel catalog product information',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog product information list',
      tags: ['Channel Catalogs - Products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    describeRoute({
      operationId: 'GetChannelCatalogProductsCounters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogProductsCountersSchema)),
            },
          },
          description: "Channel catalog products' counters",
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get channel catalog products' counters",
      tags: ['Channel Catalogs - Products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    describeRoute({
      operationId: 'ExportChannelCatalogProductInfoList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    href: 'https://beezupchannel.blob.core.windows.net/reports/exports/Excel_Products.xslx',
                    method: 'GET',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonLink3Schema)),
            },
          },
          description: 'Channel catalog product information list exported',
          headers: {
            Location: {
              description:
                'To indicate the url of the export file\nExample: https://beezupchannel.blob.core.windows.net/reports/exports/Excel_Products.xslx\n',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Export channel catalog product information list',
      tags: ['Channel Catalogs - Products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['xlsx', 'csv']) })),
    ),
    validator('json', Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    describeRoute({
      operationId: 'GetChannelCatalogProductInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogProductInfoSchema)),
            },
          },
          description: 'Channel catalog product information',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalog or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog product information',
      tags: ['Channel Catalogs - Products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    describeRoute({
      description:
        'By default a all your catalog products are exposed to the channel.\nYou can disable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n',
      operationId: 'DisableChannelCatalogProduct',
      responses: {
        '204': { description: 'Channel catalog product disabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId Or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Disable channel catalog product',
      tags: ['Channel Catalogs - Products Optimisation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    describeRoute({
      operationId: 'OverrideChannelCatalogProductValues',
      responses: {
        '204': { description: 'Channel catalog product overriden' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest. See Error Response for more details',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Override channel catalog product values',
      tags: ['Channel Catalogs - Products Overrides'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductOverridesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    describeRoute({
      operationId: 'GetChannelCatalogProductValueOverrideCopy',
      responses: {
        '204': { description: 'placeholder. will be completed soon.' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalog or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get channel catalog product value override compatibilities status',
      tags: ['Channel Catalogs - Products Overrides'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    describeRoute({
      operationId: 'ConfigureChannelCatalogProductValueOverrideCopy',
      responses: {
        '204': { description: 'Channel catalog product value override deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Copy channel catalog product value override',
      tags: ['Channel Catalogs - Products Overrides'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    describeRoute({
      operationId: 'DeleteChannelCatalogProductValueOverride',
      responses: {
        '204': { description: 'Channel catalog product value override deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete a specific channel catalog product value override',
      tags: ['Channel Catalogs - Products Overrides'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelColumnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    describeRoute({
      description:
        'By default a all your catalog products are exposed to the channel.\nYou can reenable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n',
      operationId: 'ReenableChannelCatalogProduct',
      responses: {
        '204': { description: 'Channel catalog product reenabled' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'ChannelCatalogId or ProductId not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Reenable channel catalog product',
      tags: ['Channel Catalogs - Products Optimisation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    describeRoute({
      operationId: 'ConfigureChannelCatalogCostSettings',
      responses: {
        '204': { description: 'Channel catalog cost settings configured' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong ChanelCatalogId.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure channel catalog cost settings',
      tags: ['Channel Catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CostSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    describeRoute({
      operationId: 'ConfigureChannelCatalogGeneralSettings',
      responses: {
        '204': { description: 'Channel catalog general settings configured' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Occurs when a user tries to work on the wrong ChanelCatalogId.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure channel catalog general settings',
      tags: ['Channel Catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GeneralSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/',
    describeRoute({
      operationId: 'GetAvailableChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelHeaderSchema))),
            },
          },
          description: 'Available channel list for this store',
        },
      },
      summary: 'List all available channel for this store',
      tags: ['Channels - Channels Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId',
    describeRoute({
      operationId: 'GetChannelInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelInfoSchema)) },
          },
          description: 'Channel information',
        },
      },
      summary: 'Get channel information',
      tags: ['Channels - Channels Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    describeRoute({
      operationId: 'GetChannelCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelRootCategorySchema)),
            },
          },
          description: 'Channel categories',
          headers: {
            'Content-Encoding': {
              description: 'Indicates the compression use in the response',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
          },
        },
      },
      summary: 'Get channel categories',
      tags: ['Channels - Channels Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    describeRoute({
      operationId: 'GetChannelColumns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelColumnSchema))),
            },
          },
          description: 'Channel columns',
          headers: {
            'Content-Encoding': {
              description: 'Indicates the compression use in the response',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
          },
        },
      },
      summary: 'Get channel columns',
      tags: ['Channels - Channels Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(BeezUPCommonChannelColumnIdSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/',
    describeRoute({
      operationId: 'GetCustomerIndex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerIndexSchema)),
            },
          },
          description: 'OK',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'The index of all operations and LOV',
      tags: ['Customer - Global'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account',
    describeRoute({
      operationId: 'GetUserAccountInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountInfoSchema)) },
          },
          description: 'User account information',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get user account information',
      tags: ['Customer - Account'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/activate',
    describeRoute({
      operationId: 'ActivateUserAccount',
      responses: {
        '204': { description: 'User account activated.' },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Invalid email activation id',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'User account already activated.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Activate the user account',
      tags: ['Customer - Account'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changeEmail',
    describeRoute({
      operationId: 'ChangeEmail',
      responses: {
        '204': { description: 'Email updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: "New email does not respect the emails's constraints",
        },
        default: GeneralErrorResponse,
      },
      summary: 'Change user email',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChangeEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changePassword',
    describeRoute({
      operationId: 'ChangePassword',
      responses: {
        '204': { description: 'Password updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            "Old password is invalid or the new password does not respect the password's constraints",
        },
        default: GeneralErrorResponse,
      },
      summary: 'Change user password',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/companyInfo',
    describeRoute({
      operationId: 'SaveCompanyInfo',
      responses: {
        '204': { description: 'Company information saved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Bad request or invalid VATNumber.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'User not found or unauthorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Change company information',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(CompanyInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account/creditCardInfo',
    describeRoute({
      operationId: 'GetCreditCardInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditCardInfoResponseSchema)),
            },
          },
          description: 'User credit card information',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Credit Card not found',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'We are unable to get your credit card info. This is a temporary state. Please retry later',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get credit card information',
      tags: ['Customer - Account'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/creditCardInfo',
    describeRoute({
      operationId: 'SaveCreditCardInfo',
      responses: {
        '202': {
          description:
            'The credit card information has been accepted for processing, the authorization will be processed shortly.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest',
        },
        '502': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Communication problem with our payment service',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Save user credit card info',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreditCardInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/personalInfo',
    describeRoute({
      operationId: 'SavePersonalInfo',
      responses: {
        '204': { description: 'User account information updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Save user personal information',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(PersonalInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account/profilePictureInfo',
    describeRoute({
      operationId: 'GetProfilePictureInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProfilePictureInfoResponseSchema)),
            },
          },
          description: 'Profile picture information',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get profile picture information',
      tags: ['Customer - Account'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/profilePictureInfo',
    describeRoute({
      operationId: 'SaveProfilePictureInfo',
      responses: {
        '204': { description: 'User profile picture information saved.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest (Url invalid)',
        },
        '413': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'The picture size is too large',
        },
        '415': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'The content type of the image must be an image',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Change user picture information',
      tags: ['Customer - Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(ProfilePictureInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/resendEmailActivation',
    describeRoute({
      operationId: 'ResendEmailActivation',
      responses: {
        '204': { description: 'Email activation resent' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Email activation not sent because of email problem. Ensure that your email is the correct one.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Email activation not available because user account already activated.',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Email activation sent recently, must retry later. (One per hour)',
          headers: {
            'Retry-After': {
              description: 'The duration in second to wait before making another request',
              schema: { default: '60', type: 'integer' },
              'x-example': '60',
            },
          },
        },
        '502': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Email activate send failed because of our email service. Ensure that your email is the correct one otherwise please contact our support if the problem persists.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Resend email activation',
      tags: ['Customer - Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/billingPeriods',
    describeRoute({
      operationId: 'GetBillingPeriods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillingPeriodListSchema)),
            },
          },
          description: 'Get the billing periods conditions',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get billing periods conditions',
      tags: ['Customer - Contracts'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/contracts',
    describeRoute({
      operationId: 'GetContracts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContractsSchema)) },
          },
          description: 'Contract list',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get contract list',
      tags: ['Customer - Contracts'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/contracts',
    describeRoute({
      description:
        'Now you are ready to create your contract. Before that, please ensure that you check the offer with the same request parameterts. /offers\n',
      operationId: 'CreateContract',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateContractResponseSchema)),
            },
          },
          description: 'New contract has been created. Some warnings can be present in response.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Bad request. (Invalid billing period, invalid offer, etc.)',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'The contract is not modifiable or the coupon offer has been already used',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Create a new contract',
      tags: ['Customer - Contracts'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateContractSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/contracts/current/disableAutoRenewal',
    describeRoute({
      description:
        'By default your contract are automatically renew. By calling this operation you can disable the auto renewal.',
      operationId: 'TerminateCurrentContract',
      responses: {
        '204': { description: 'Your current contract termination has been scheduled' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Invalid reason type',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'No current contract',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Schedule termination of your current contract at the end of the commitment.',
      tags: ['Customer - Contracts'],
    }),
    validator('json', Schema.toStandardSchemaV1(TerminateContractSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/contracts/current/reenableAutoRenewal',
    describeRoute({
      description: 'By calling this operation you can re-enable the auto renewal.',
      operationId: 'ReactivateCurrentContract',
      responses: {
        '204': { description: 'Your current contract has been resumed' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'No current contract',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Reactivate your terminated contract.',
      tags: ['Customer - Contracts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/contracts/next',
    describeRoute({
      operationId: 'DeleteNextContract',
      responses: {
        '204': { description: 'Next contract has been deleted' },
        default: GeneralErrorResponse,
      },
      summary: 'Delete your next contract',
      tags: ['Customer - Contracts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/friends/:userId',
    describeRoute({
      operationId: 'GetFriendInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserFriendInfoSchema)),
            },
          },
          description: 'Get friend info',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'User not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get friend information',
      tags: ['Customer - Friends'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/invoices',
    describeRoute({
      operationId: 'GetInvoices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvoiceListSchema)) },
          },
          description: 'Get all invoices of a customer',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get all your invoices',
      tags: ['Customer - Invoices'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/offers',
    describeRoute({
      operationId: 'GetStandardOffers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StandardOffersSchema)),
            },
          },
          description: 'Get all standard offers',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get all standard offers',
      tags: ['Customer - Contracts'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/offers',
    describeRoute({
      description:
        'Get the offer pricing then you can create your contract with the same request parameters. /v2/user/customer/contracts\n',
      operationId: 'GetOffer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OfferSchema)) },
          },
          description: 'Get the offer proposal considering your current contract',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Bad request. (Invalid billing period, invalid offer, etc.). You cannot get a pricing for a free offer.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'You current contract is not modifiable. Please choose another offer.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get offer pricing',
      tags: ['Customer - Contracts'],
    }),
    validator('json', Schema.toStandardSchemaV1(OfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/security/logout',
    describeRoute({
      description: 'Log out the current user from go2',
      operationId: 'Logout',
      responses: { '204': { description: 'User logout' }, default: GeneralErrorResponse },
      summary: 'Log out the current user from go2',
      tags: ['Customer - Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores',
    describeRoute({
      operationId: 'GetStores',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StoreListSchema)) },
          },
          description: 'Store list',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get store list',
      tags: ['Customer - Stores'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores',
    describeRoute({
      operationId: 'CreateStore',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinksGetStoreLinkSchema)),
            },
          },
          description:
            'The store has been created successfully. The http header Location contains the new resource url. The body contains the link to the new resource.',
        },
        '402': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErrorResponseMessagePaymentRequiredSchema),
              ),
            },
          },
          description:
            'The maximum amount of store has been reached. Please upgrade your contract.',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'The customer has a store with the same name',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Create a new store',
      tags: ['Customer - Stores'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId',
    describeRoute({
      operationId: 'GetStore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StoreSchema)) },
          },
          description: 'The store information',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get store's information",
      tags: ['Customer - Stores'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    describeRoute({
      operationId: 'DeleteStore',
      responses: {
        '204': { description: 'Store deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or customer not the owner',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete a store',
      tags: ['Customer - Stores'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    describeRoute({
      description: "Update some store's information. FYI, you cannot change the country.\n",
      operationId: 'UpdateStore',
      responses: {
        '204': { description: 'Store updated' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or customer not the owner',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'The store name already used',
        },
        default: GeneralErrorResponse,
      },
      summary: "Update some store's information.",
      tags: ['Customer - Stores'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    describeRoute({
      operationId: 'GetStoreAlerts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StoreAlertsSchema)) },
          },
          description: 'User account alerts information',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get store's alerts",
      tags: ['Customer - Alerts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    describeRoute({
      description:
        'You just have to send the alert you want to update, does not need all alerts. (PARTIAL UPDATE ACCEPTED)',
      operationId: 'SaveStoreAlerts',
      responses: {
        '204': { description: 'Store alerts saved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'BadRequest',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Save store alerts',
      tags: ['Customer - Alerts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveStoreAlertsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    describeRoute({
      operationId: 'GetRights',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(FunctionalityRightInfoSchema)),
              ),
            },
          },
          description: "The store's rights",
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get store's rights",
      tags: ['Customer - Rights'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    describeRoute({
      operationId: 'GetStoreShares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StoreSharesSchema)) },
          },
          description: 'The sharing list of the store',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or customer not the owner',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get shares related to this store',
      tags: ['Customer - Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    describeRoute({
      operationId: 'ShareStore',
      responses: {
        '204': { description: 'Store shared' },
        '402': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ErrorResponseMessagePaymentRequiredSchema),
              ),
            },
          },
          description: 'Free offer is not allowed to share store.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Only the owner of the store can make this operation or user not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Share a store to another user',
      tags: ['Customer - Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FriendEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    describeRoute({
      operationId: 'DeleteStoreShare',
      responses: {
        '204': { description: 'Share deleted' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Store not found or customer not the owner',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Delete a share of a store to another user',
      tags: ['Customer - Shares'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          userId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/zendeskToken',
    describeRoute({
      description:
        'Zendesk token - Generates a JWT token to access BeezUP restricted Help Center in SSO as described here: https://support.zendesk.com/hc/en-us/articles/222874768-Using-restricted-Help-Center-content-with-the-Web-Widget',
      operationId: 'ZendeskToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ZendeskTokenSchema)) },
          },
          description: 'A JWT token to connect the Zendesk Web Widget',
        },
        '500': GeneralErrorResponse,
      },
      summary: 'Zendesk token',
      tags: ['Customer - Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    describeRoute({
      operationId: 'GetLegacyTrackingChannelCatalogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogListSchema)),
            },
          },
          description: 'OK',
        },
        default: GeneralErrorResponse,
      },
      summary: 'List all your current channel catalogs configured to use legacy tracking format',
      tags: ['Channel Catalogs - Legacy Tracking - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    describeRoute({
      operationId: 'GetLegacyTrackingChannelCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogSchema)),
            },
          },
          description: 'Channel catalog configured to use legacy tracking format',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Channel catalog not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the channel catalog configured to use legacy tracking format information',
      tags: ['Channel Catalogs - Legacy Tracking - Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    describeRoute({
      operationId: 'MigrateLegacyTrackingChannelCatalog',
      responses: {
        '204': { description: 'Channel catalog migrated' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Channel catalog not found or not authorized',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Migrate a channel catalog to current tracking format',
      tags: ['Channel Catalogs - Legacy Tracking - Global'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/lov/',
    describeRoute({
      operationId: 'GetUserLovIndex',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserLovIndexSchema)) },
          },
          description: 'Get the list names',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '304': {
          description:
            'The ETag sent in the http header If-None-Match did not change. So you can keep your version.',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get all list names',
      tags: ['User - List of Values - LOV'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/lov/:listName',
    describeRoute({
      operationId: 'GetUserListOfValues',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserListOfValuesResponseSchema)),
            },
          },
          description: 'The list of values',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            'Content-Language': {
              description: 'Indicates the language use in the response',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '304': {
          description:
            'The ETag sent in the http header If-None-Match did not change. So you can keep your version.',
          headers: {
            'Cache-Control': {
              description:
                'Indicates the directive around the caching mechanisms.\\\nFor more information, please go to this link: https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.9\n',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
              'x-s2o-warning': 'Nested collectionFormats are not supported',
            },
            ETag: {
              description: 'The ETag corresponding to the LOV Index',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'List not found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the list of values related to this list name',
      tags: ['User - List of Values - LOV'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    describeRoute({
      operationId: 'GetMarketplaceChannelCatalogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MarketplaceChannelCatalogListSchema)),
            },
          },
          description: 'Marketplace channel catalog list',
        },
        '404': { description: 'Store not found' },
      },
      summary: 'Get your marketplace channel catalog list',
      tags: ['Marketplaces - Channel catalogs - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    describeRoute({
      deprecated: false,
      operationId: 'GetPublications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountPublicationsSchema)),
            },
          },
          description: 'Successfully fetched channel catalog settings',
        },
        '400': {
          description: 'Feature only available for Amazon, Ebay, CDiscount and Mirakl marketplaces',
        },
        '404': {
          description: 'Requested account, marketplace or authorization for current user not found',
        },
        '503': ProcessingResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Fetch the publication history for an account, sorted by descending start date',
      tags: ['Marketplaces - Channel catalogs - Publications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          publicationTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'PublishProducts',
                  'PublishOffers',
                  'Unpublish',
                  'PublishRelationshipsEnum',
                  'PublishProductImagesEnum',
                  'PublishInventoryEnum',
                  'PublishPricingEnum',
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    describeRoute({
      deprecated: false,
      operationId: 'PublishCatalogToMarketplace',
      responses: {
        '202': { description: 'Publication request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'One or more channel catalog marketplace property keys or values are invalid for requested marketplace channel catalog. See response for details.',
        },
        '404': {
          description: 'Requested account, marketplace or authorization for current user not found',
        },
        '503': ProcessingResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: '[PREVIEW] Launch a publication of the catalog to the marketplace',
      tags: ['Marketplaces - Channel catalogs - Publications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublishCatalogToMarketplaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    describeRoute({
      operationId: 'GetChannelCatalogMarketplaceProperties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChannelCatalogMarketplacePropertiesSchema),
              ),
            },
          },
          description: 'Successfully fetched channel catalog properties',
        },
        '404': { description: 'Marketplace channel Catalog not found' },
        '503': ProcessingResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the marketplace properties for a channel catalog',
      tags: ['Marketplaces - Channel catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectionPageUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    describeRoute({
      operationId: 'GetChannelCatalogMarketplaceSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelCatalogMarketplaceSettingsSchema)),
            },
          },
          description: 'Successfully fetched channel catalog settings',
        },
        '404': { description: 'Marketplace channel catalog not found' },
        '503': ProcessingResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the marketplace settings for a channel catalog',
      tags: ['Marketplaces - Channel catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    describeRoute({
      description: 'Allow you to configure your marketplace settings.\nPartial update accepted.\n',
      operationId: 'SetChannelCatalogMarketplaceSettings',
      responses: {
        '204': { description: 'Successfully saved channel catalog marketplace settings' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'One or more channel catalog marketplace property keys or values are invalid for requested marketplace channel catalog. See response for details.',
        },
        '404': { description: 'Marketplace channel catalog not found' },
        '503': ProcessingResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Save new marketplace settings for a channel catalog',
      tags: ['Marketplaces - Channel catalogs - Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetChannelCatalogMarketplaceSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/',
    describeRoute({
      deprecated: true,
      operationId: 'GetOrderIndex',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderIndexSchema)) },
          },
          description: 'Order index',
        },
        '304': _304NotModifiedResponse,
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] Get all actions you can do on the order API',
      tags: ['Marketplaces - Orders - Global'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    describeRoute({
      deprecated: false,
      operationId: 'GetAutomaticTransitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticTransitionInfoListSchema)),
            },
          },
          description: 'Successfully fetched list of configured automatic Order status transitions',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Store could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get list of configured automatic Order status transitions',
      tags: ['Marketplaces - Orders - AutoTransitions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    describeRoute({
      deprecated: false,
      operationId: 'ConfigureAutomaticTransitions',
      responses: {
        '204': {
          description: 'Successfully confirugred new or existing automatic Order status transition',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested automatic Order status transition could not be configured',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Configure new or existing automatic Order status transition',
      tags: ['Marketplaces - Orders - AutoTransitions'],
    }),
    validator('json', Schema.toStandardSchemaV1(ConfigureAutomaticTransitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    describeRoute({
      deprecated: true,
      description:
        'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
      operationId: 'ChangeOrderList',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        '[DEPRECATED] Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      tags: ['Marketplaces - Orders - Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changeOrderType: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    describeRoute({
      deprecated: true,
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      operationId: 'ClearMerchantOrderInfoList',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        "[DEPRECATED] Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
      tags: ['Marketplaces - Orders - Batches'],
    }),
    validator('json', Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    describeRoute({
      deprecated: true,
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      operationId: 'SetMerchantOrderInfoList',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        "[DEPRECATED] Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
      tags: ['Marketplaces - Orders - Batches'],
    }),
    validator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/exportations',
    describeRoute({
      deprecated: false,
      operationId: 'GetOrderExportations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExportationsSchema)),
            },
          },
          description: 'Successfully fetched the list of Order report exportations',
        },
        '304': _304NotModifiedResponse,
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get a paginated list of Order report exportations',
      tags: ['Marketplaces - Orders - Exports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(25),
              Schema.isLessThanOrEqualTo(100),
            ),
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    describeRoute({
      deprecated: false,
      description:
        'A new file will be generated containing a summary of all the Orders matching the requested filter settings.',
      operationId: 'ExportOrders',
      responses: {
        '202': { description: 'Successfully requested new Order report exportation generation' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'No orders have been found for this request.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Request a new Order report exportation to be generated',
      tags: ['Marketplaces - Orders - Exports'],
    }),
    validator('json', Schema.toStandardSchemaV1(ExportOrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    describeRoute({
      deprecated: true,
      operationId: 'HarvestAll',
      responses: {
        '202': {
          description: 'Successfully sent harvest request to all marketplaces',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Store could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Failed to send harvest request because allowed rate limits have been exceeded',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] Send harvest request to all your marketplaces',
      tags: ['Marketplaces - Orders - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    describeRoute({
      operationId: 'GenerateBatchOrderInvoice',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceResponseSchema)),
            },
          },
          description:
            'The locations of the generated invoice. Might take a few seconds to be available',
        },
        '400': GenerateBatchOrderInvoiceErrorResponseResponse,
        '403': OrderGenerateForbiddenResponseResponse,
        '404': OrderNotFoundResponseResponse,
        '409': OrderInvoiceConflictResponseResponse,
        '429': OrderGenerateTooManyRequestsResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Generate an Order Invoice batch',
      tags: ['OM Invoice - API - Generation'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    describeRoute({
      operationId: 'GetOrderInvoicePdf',
      responses: {
        '200': {
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'The PDF version of the HTML invoice URL in the request',
        },
        '403': OwnerIdNotAuthorizedResponseResponse,
        '404': OrderInvoiceNotFoundResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Returns the PDF version of the invoice',
      tags: ['OM Invoice - API - Generation'],
    }),
    validator('json', Schema.toStandardSchemaV1(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    describeRoute({
      operationId: 'GetOrderInvoiceDesignSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)),
            },
          },
          description: 'Design successfully retrieved',
        },
        '403': OwnerIdNotAuthorizedResponseResponse,
        '404': OrderInvoiceDesignSettingsNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get Order Invoice design settings',
      tags: ['OM Invoice - API - Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    describeRoute({
      operationId: 'SaveOrderInvoiceDesignSettings',
      responses: {
        '204': { description: 'Design successfully saved' },
        '400': SaveOrderInvoiceDesignSettingsBadRequestResponseResponse,
        '403': OwnerIdNotAuthorizedResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Save Order Invoice design settings',
      tags: ['OM Invoice - API - Settings'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    describeRoute({
      operationId: 'GetOrderInvoiceDesignSettingsPreview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetOrderInvoiceDesignPreviewResponseSchema),
              ),
            },
          },
          description: 'Design Preview successfully retrieved',
        },
        '403': OwnerIdNotAuthorizedResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'View a preview an Order Invoice using custom design settings',
      tags: ['OM Invoice - API - Settings'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    describeRoute({
      operationId: 'GetOrderInvoiceGeneralSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetOrderInvoiceGeneralSettingsResponseSchema),
              ),
            },
          },
          description: 'Settings successfully retrieved',
        },
        '403': OwnerIdNotAuthorizedResponseResponse,
        '404': OrderInvoiceGeneralSettingsNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get Order Invoice general settings',
      tags: ['OM Invoice - API - Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    describeRoute({
      operationId: 'SaveOrderInvoiceGeneralSettings',
      responses: {
        '204': { description: 'General Settings successfully saved' },
        '400': SaveOrderInvoiceGeneralSettingsBadRequestResponseResponse,
        '403': OwnerIdNotAuthorizedResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Save Order Invoice general settings',
      tags: ['OM Invoice - API - Settings'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrderInvoiceGeneralSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/generate',
    describeRoute({
      operationId: 'GenerateOrderInvoice',
      responses: {
        '202': {
          description: 'Request Accepted.',
          headers: {
            Location: {
              description:
                'The location of the generated invoice. Might take a few seconds to be available',
              schema: { type: 'string' },
              'x-example': 'http://blob.com/generated.html',
            },
          },
        },
        '403': OrderGenerateForbiddenResponseResponse,
        '404': OrderNotFoundResponseResponse,
        '409': OrderInvoiceConflictResponseResponse,
        '429': OrderGenerateTooManyRequestsResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Generate an Order Invoice',
      tags: ['OM Invoice - API - Generation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String,
          beezUPOrderUUID: Schema.String,
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GenerateOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    describeRoute({
      operationId: 'GetOrderInvoicePreview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewOrderInvoiceResponseSchema)),
            },
          },
          description: 'Order Invoice preview successfully returned.',
        },
        '403': OrderGenerateForbiddenResponseResponse,
        '404': OrderNotFoundResponseResponse,
        '409': OrderInvoiceConflictResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'View a preview an Order Invoice',
      tags: ['OM Invoice - API - Generation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String,
          beezUPOrderUUID: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PreviewOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED - Use /orders/v3 instead\nThe purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n',
      operationId: 'GetOrderListFull',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListFullSchema)),
            },
          },
          description: 'Successfully fetched the full list of Orders',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary:
        '[DEPRECATED] Get a paginated list of all Orders with all Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders - List'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/light',
    describeRoute({
      deprecated: true,
      description: 'Use /orders/v3 instead',
      operationId: 'GetOrderListLight',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListLightSchema)),
            },
          },
          description: 'Successfully fetched the list of Orders',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] Get a paginated list of all Orders without details',
      tags: ['Marketplaces - Orders - List'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/status',
    describeRoute({
      deprecated: true,
      description: 'Use /orders/v3',
      operationId: 'GetMarketplaceAccountsSynchronization',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSynchronizationListSchema)),
            },
          },
          description: 'Successfully fetched current synchronization status',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Store could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary:
        '[DEPRECATED] Get current synchronization status between your marketplaces and BeezUP accounts',
      tags: ['Marketplaces - Orders - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/',
    describeRoute({
      deprecated: false,
      operationId: 'GetSubscriptionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionIndexSchema))),
            },
          },
          description: 'The subscription list',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the subscription list',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    describeRoute({
      operationId: 'GetSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionIndexSchema)),
            },
          },
          description: 'Subscription info',
        },
        '404': SubscriptionNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get a subscription to the orders',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    describeRoute({
      description:
        'Please take a look at this sequence diagram to understand the subscription process to follow [here](https://www.websequencediagrams.com/files/render?link=SBYbeIc8NGshk6ooCbmjoBLIMl4fIGO1xjJbPBQAglBo0n6BwEReh7NXQiPSjOTX)',
      operationId: 'CreateSubscription',
      responses: {
        '202': { description: 'Subscription creation accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Invalid subscription request.',
        },
        '404': SubscriptionNotFoundResponseResponse,
        '409': SubscriptionAlreadyExistsResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Creates a subscription to the orders',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteSubscription',
      responses: {
        '202': { description: 'Subscription deletion accepted' },
        '404': SubscriptionNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Delete a subscription to the orders',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    describeRoute({
      description:
        'At this moment, BeezUP will ensure that your callback url is respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/Verification\n\nAfter that we will send you the orders related to your subscription, respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/PushOrders\n',
      operationId: 'ActivateSubscription',
      responses: {
        '202': { description: 'Subscription activation accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Activation subscription request is invalid',
        },
        '404': SubscriptionNotFoundResponseResponse,
        '503': OrderSubscriptionTargetNotAvailableResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Activate a subscription to the orders',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ActivateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    describeRoute({
      operationId: 'DeactivateSubscription',
      responses: {
        '202': { description: 'Subscription deactivation accepted' },
        '404': SubscriptionNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Deactivate a subscription to the orders',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    describeRoute({
      operationId: 'GetSubscriptionPushReporting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionPushReportingSchema)),
              ),
            },
          },
          description: 'Subscription push reporting info',
          headers: {
            Link: {
              description:
                'Based on the RFC 5988 - Web Linking, the page navigation will be indicated here with the rel=next, rel=previous, rel=first, rel=last, the pageNumber and the pageSize will be indicated in the link param',
              schema: { items: { type: 'string' }, type: 'array' },
              style: 'simple',
            },
            'X-Total-Count': {
              description: 'The total item count related to this query',
              schema: { type: 'integer' },
            },
          },
        },
        '404': SubscriptionNotFoundResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Get the push reporting related to this subscription',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    describeRoute({
      description:
        'In case your subscription consumption is unavailable and your subscription is still active you can ask to retry immediatly to push orders instead of waiting the next scheduled retry date',
      operationId: 'RetryPushOrders',
      responses: {
        '202': { description: 'Retry push orders request accepted' },
        '404': SubscriptionNotFoundResponseResponse,
        '409': RetryRejectedResponseResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Force retry push orders immediatly',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    describeRoute({
      deprecated: true,
      description: 'DEPRECATED - Use /orders/v3 instead',
      operationId: 'GetOrder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'Successfully fetched Order and Order Item(s) properties',
          headers: {
            ETag: {
              description:
                'ETag value to identify the current version of requested Order\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
              schema: { type: 'string' },
            },
            'Last-Modified': {
              description:
                'Last modification UTC date of the order\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
              schema: { format: 'date-time', type: 'string' },
            },
          },
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] DEPRECATED - Get full Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED - Use /orders/v3 instead\nThe purpose of this operation is to reduce the bandwith usage by getting just the meta information about the order (ETag, Last-Modified) with the body.\nThis could be useful\n',
      operationId: 'HeadOrder',
      responses: {
        '200': {
          description: 'Successfully fetched Order and Order Item(s) properties',
          headers: {
            ETag: {
              description:
                'ETag value to identify the current version of requested Order\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
              schema: { type: 'string' },
            },
            'Last-Modified': {
              description:
                'Last modification UTC date of the order\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
              schema: { format: 'date-time', type: 'string' },
            },
          },
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary:
        '[DEPRECATED] DEPRECATED - Get the meta information about the order (ETag, Last-Modified)',
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    describeRoute({
      deprecated: true,
      operationId: 'ClearMerchantOrderInfo',
      responses: {
        '204': { description: 'Successfully cleared Order merchant order info set' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "[DEPRECATED] Clear an Order's merchant information",
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    describeRoute({
      deprecated: true,
      operationId: 'HarvestOrder',
      responses: {
        '202': {
          description: 'Successfully sent Order harvest request',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Failed to send harvest request because allowed rate limits have been exceeded',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] Send harvest request for a single Order',
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    describeRoute({
      deprecated: true,
      operationId: 'GetOrderHistory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderHistorySchema)) },
          },
          description: 'Successfully fetched Order history',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "[DEPRECATED] Get an Order's harvest and change history",
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    describeRoute({
      deprecated: true,
      operationId: 'SetMerchantOrderInfo',
      responses: {
        '204': { description: 'Successfully set Order merchant order info set' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "[DEPRECATED] Set an Order's merchant information",
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    describeRoute({
      deprecated: true,
      operationId: 'ChangeOrder',
      responses: {
        '202': { description: 'Order change request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Invalid order change request, could not be send to the marketplace. Please check the body of this request.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BeezUPCommonErrorResponseMessageSchema)),
            },
          },
          description:
            'Already processing a change request for this Order.\\\nPlease refresh your clients Order information and retry later.\n',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '412': _412PreConditionFailedResponse,
        default: GeneralErrorResponse,
      },
      summary: '[DEPRECATED] Change your marketplace Order Information (accept, ship, etc.)',
      tags: ['Marketplaces - Orders - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          changeOrderType: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
