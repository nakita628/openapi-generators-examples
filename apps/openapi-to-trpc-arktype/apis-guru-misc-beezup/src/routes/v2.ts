import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountInfoSchema,
  AccountPublicationsSchema,
  AccountSynchronizationListSchema,
  AddChannelCatalogRequestSchema,
  AnalyticsIndexSchema,
  AnalyticsStoreIndexSchema,
  ApiCredentialsSchema,
  AutoImportConfigurationSchema,
  AutomaticTransitionInfoListSchema,
  BatchOrderOperationResponseSchema,
  BeezUPColumnConfigurationSchema,
  BeezUPCommonBeezUPColumnNameSchema,
  BeezUPCommonCatalogCategoryFilterSchema,
  BeezUPCommonCatalogCategoryIdSchema,
  BeezUPCommonCatalogCategoryPathSchema,
  BeezUPCommonCatalogColumnIdSchema,
  BeezUPCommonChannelCategoryFilterSchema,
  BeezUPCommonChannelColumnIdSchema,
  BeezUPCommonChannelIdSchema,
  BeezUPCommonEmailSchema,
  BeezUPCommonLink3Schema,
  BeezUPCommonPageNumberSchema,
  BeezUPCommonPageSizeSchema,
  BeezUPCommonProductIdSchema,
  BillingPeriodListSchema,
  CatalogColumnListSchema,
  CatalogColumnSchema,
  CatalogIndexSchema,
  CatalogStoreIndexSchema,
  CategoryListSchema,
  ChangeEmailRequestSchema,
  ChangeOrderListRequestItemSchema,
  ChangeOrderRequestSchema,
  ChangePasswordRequestSchema,
  ChannelCatalogCategoryConfigurationListSchema,
  ChannelCatalogCategoryConfigurationSchema,
  ChannelCatalogColumnMappingListSchema,
  ChannelCatalogExportCacheInfoResponseSchema,
  ChannelCatalogExportationHistorySchema,
  ChannelCatalogListSchema,
  ChannelCatalogMarketplacePropertiesSchema,
  ChannelCatalogMarketplaceSettingArraySchema,
  ChannelCatalogMarketplaceSettingsSchema,
  ChannelCatalogProductByChannelCatalogRequestSchema,
  ChannelCatalogProductByChannelCatalogResponseSchema,
  ChannelCatalogProductFiltersSchema,
  ChannelCatalogProductInfoListSchema,
  ChannelCatalogProductInfoSchema,
  ChannelCatalogProductsCountersSchema,
  ChannelCatalogSchema,
  ChannelColumnSchema,
  ChannelHeaderSchema,
  ChannelInfoSchema,
  ChannelRootCategorySchema,
  ClearMerchantOrderInfoListRequestSchema,
  CompanyInfoSchema,
  ConfigureAutomaticTransitionRequestSchema,
  ContractsSchema,
  CopyOptimisationResponseSchema,
  CostTypeSchema,
  CreateContractResponseSchema,
  CreateContractSchema,
  CreateStoreRequestSchema,
  CreditCardInfoResponseSchema,
  CreditCardInfoSchema,
  CustomColumnListSchema,
  CustomerIndexSchema,
  DetectedCatalogColumnListSchema,
  DisplayGroupNameSchema,
  DuplicateProductValueConfigurationSchema,
  EmailSchema,
  EncryptedBlocklyExpressionSchema,
  EncryptedExpressionSchema,
  ExclusionFiltersResponseSchema,
  ExclusionFiltersSchema,
  ExportOrderListRequestSchema,
  FeedTypeSchema,
  FilterOperatorSchema,
  FriendEmailSchema,
  FunctionalityRightInfoSchema,
  GenerateBatchOrderInvoiceRequestSchema,
  GenerateBatchOrderInvoiceResponseSchema,
  GetImportationProductsReportRequestErrorCodesSchema,
  GetImportationProductsReportResponseSchema,
  GetImportationReportResponseSchema,
  GetOrderInvoiceDesignPreviewResponseSchema,
  GetOrderInvoiceGeneralSettingsResponseSchema,
  GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
  HttpUrlSchema,
  ImportationCustomColumnListSchema,
  ImportationMonitoringSchema,
  ImportationTechnicalProgressionSchema,
  ImportationsPerStoreResponseSchema,
  ImportationsResponseSchema,
  InputConfigurationSchema,
  InvoiceListSchema,
  InvoiceSequenceNumberSchema,
  LastManualImportInputConfigurationSchema,
  LegacyTrackingChannelCatalogListSchema,
  LegacyTrackingChannelCatalogSchema,
  LinksGetChannelCatalogLinkSchema,
  LinksGetStoreLinkSchema,
  LinksImportationGetImportationMonitoringLinkSchema,
  LoginRequestSchema,
  MarketplaceChannelCatalogListSchema,
  OfferRequestSchema,
  OfferSchema,
  OptimisationActionNameSchema,
  OptimiseAllRequestSchema,
  OptimiseRequestSchema,
  OrderExportationsSchema,
  OrderHistorySchema,
  OrderIndexSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListFullSchema,
  OrderListLightSchema,
  OrderListRequestSchema,
  OrderMerchantECommerceSoftwareNameSchema,
  OrderMerchantECommerceSoftwareVersionSchema,
  OrderMerchantOrderIdSchema,
  OrderSchema,
  PersonalInfoSchema,
  PreviewOrderInvoiceResponseSchema,
  ProductListSchema,
  ProductOverridesSchema,
  ProductSampleSchema,
  ProductSchema,
  ProductSetVisibilityCriteriaSchema,
  ProductValuesSchema,
  ProfilePictureInfoResponseSchema,
  ProfilePictureInfoSchema,
  PublicChannelIndexSchema,
  PublicChannelInfoListSchema,
  PublicListOfValuesResponseSchema,
  PublicLovIndexSchema,
  PublicationStrategyKindSchema,
  RandomProductListSchema,
  RegisterRequestSchema,
  ReportAdvancedFiltersSchema,
  ReportByCategoryRequestSchema,
  ReportByCategoryResponseSchema,
  ReportByChannelRequestSchema,
  ReportByChannelResponseSchema,
  ReportByDayPerStoreResponseSchema,
  ReportByDayRequestSchema,
  ReportByDayResponseSchema,
  ReportByProductRequestSchema,
  ReportByProductResponseSchema,
  ReportFilterListSchema,
  ReportFilterParametersSchema,
  ReportFilterSchema,
  RuleExecutionReportingsSchema,
  RuleListSchema,
  RuleSchema,
  SaveStoreAlertsRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  StandardOffersSchema,
  StoreAlertsSchema,
  StoreListSchema,
  StoreNameSchema,
  StoreSchema,
  StoreSectorsSchema,
  StoreSharesSchema,
  StoreTrackingStatusSchema,
  StoreUrlSchema,
  SubscriptionIndexSchema,
  SubscriptionMerchantApplicationNameSchema,
  SubscriptionMerchantApplicationVersionSchema,
  SubscriptionNameSchema,
  SubscriptionPushReportingSchema,
  TerminateContractSchema,
  TrackedClicksSchema,
  TrackedExternalOrdersSchema,
  TrackedOrdersSchema,
  TrackingStatusSchema,
  UserColumNameSchema,
  UserFriendInfoSchema,
  UserListOfValuesResponseSchema,
  UserLovIndexSchema,
  ZendeskTokenSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2PublicChannels: t.procedure.output(PublicChannelIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PublicChannelsCountryIsoCode: t.procedure
    .input(type({ countryIsoCode: 'string' }))
    .output(PublicChannelInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PublicLov: t.procedure.output(PublicLovIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PublicLovListName: t.procedure
    .input(type({ listName: 'string' }))
    .output(PublicListOfValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLogin: t.procedure
    .input(LoginRequestSchema)
    .output(ApiCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLostpassword: t.procedure.input(BeezUPCommonEmailSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2PublicSecurityRegister: t.procedure.input(RegisterRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAnalytics: t.procedure.output(AnalyticsIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserAnalyticsReportsByday: t.procedure
    .input(ReportByDayRequestSchema)
    .output(ReportByDayPerStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsTrackingStatus: t.procedure.output(TrackingStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAnalyticsStoreId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(AnalyticsStoreIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsAllActionName: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
        body: OptimiseAllRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        catalogCategoryId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
        body: type(
          type(
            type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
          ).array(),
        )
          .and(type('unknown[] == 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
        body: type(
          type(
            type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
          ).array(),
        )
          .and(type('unknown[] == 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsCopy: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelIdSource: BeezUPCommonChannelIdSchema,
        channelIdTarget: BeezUPCommonChannelIdSchema,
        keepExistingOptimisation: type('boolean').describe(
          'If true the existing optimisation will be kept',
        ),
      }),
    )
    .output(CopyOptimisationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsActionName: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        actionName: "'reenable' | 'disable'",
        body: OptimiseRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBycategory: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ReportByCategoryRequestSchema,
      }),
    )
    .output(ReportByCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBychannel: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ReportByChannelRequestSchema,
      }),
    )
    .output(ReportByChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByday: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'advancedFilters?': ReportAdvancedFiltersSchema,
        beginPeriodUtcDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The begin date of the period for the report'),
        'catalogCategoryId?': BeezUPCommonCatalogCategoryIdSchema,
        'channelIds?': type(BeezUPCommonChannelIdSchema)
          .array()
          .describe('Indicate the channel identifier list'),
        endPeriodUtcDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The end date of the period for the report'),
        'productId?': BeezUPCommonProductIdSchema,
      }),
    )
    .output(ReportByDayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByproduct: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ReportByProductRequestSchema,
      }),
    )
    .output(ReportByProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFilters: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ReportFilterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ReportFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        parameters: ReportFilterParametersSchema,
        reportFilterName: type('string').describe('Report filter name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRules: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(RuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRules: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'endUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end validity utc date of the rule'),
        optimisationActionName: OptimisationActionNameSchema,
        reportFilterId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ).describe('The report filter to use for the rule'),
        ruleName: type('string').describe('The name of the rule'),
        'startUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start validity utc date of the rule'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesExecutions: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        pageNumber: 'number.integer >= 1',
        pageSize: 'number.integer >= 10 & number.integer <= 100',
      }),
    )
    .output(RuleExecutionReportingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRun: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'endUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Not required. The end validity utc date of the rule'),
        ruleName: type('string').describe('The name of the rule'),
        'startUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Not required. The start validity utc date of the rule.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdDisable: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdEnable: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMovedown: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMoveup: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdRun: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        ruleId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingClicks: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'count?': 'number.integer >= 5 & number.integer <= 100',
      }),
    )
    .output(TrackedClicksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingExternalorders: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'count?': 'number.integer >= 5 & number.integer <= 100',
      }),
    )
    .output(TrackedExternalOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingOrders: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'count?': 'number.integer >= 5 & number.integer <= 100',
      }),
    )
    .output(TrackedOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingStatus: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(StoreTrackingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogs: t.procedure.output(CatalogIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCatalogsBeezupColumns: t.procedure
    .output(type(BeezUPColumnConfigurationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsImportations: t.procedure
    .output(ImportationsPerStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(CatalogStoreIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(AutoImportConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportActivate: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportPause: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportResume: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingInterval: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        interval: type('string')
          .and(
            /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
          )
          .describe('Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingSchedules: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'localTimeZoneName?': type('string').describe(
          'If null the local time zone name will be "Romance Standard Time"',
        ),
        schedules: type(
          type(
            type('string').and(
              /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportStart: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LinksImportationGetImportationMonitoringLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCatalogColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(CatalogColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCatalogColumnsColumnIdRename: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        userColumName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCategories: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(CategoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(CustomColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsComputeExpression: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        encryptedExpression: EncryptedExpressionSchema,
        productValues: ProductValuesSchema,
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        displayGroupName: DisplayGroupNameSchema,
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumnName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsColumnIdRename: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        userColumName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportations: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ImportationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsStart: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'duplicateProductSkuConfiguration?': DuplicateProductValueConfigurationSchema,
        input: InputConfigurationSchema,
      }),
    )
    .output(LinksImportationGetImportationMonitoringLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ImportationMonitoringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCancel: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(DetectedCatalogColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        catalogColumn: CatalogColumnSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommit: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ImportationCustomColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        columnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productSampleIndex:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99',
      }),
    )
    .output(ProductSampleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId:
    t.procedure
      .input(
        type({
          storeId: type(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
          executionId: type(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
          productSampleIndex:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 99',
          columnId: type(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        }),
      )
      .output(type('string'))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserCatalogsStoreIdImportationsExecutionIdProductsList: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'ean?': type('string').describe('Filter by EAN (equals)'),
        'errorCodes?': GetImportationProductsReportRequestErrorCodesSchema,
        'mpn?': type('string').describe('Filter by MPN (equals)'),
        pageNumber: BeezUPCommonPageNumberSchema,
        pageSize: BeezUPCommonPageSizeSchema,
        'sku?': type('string').describe('Filter by Sku (equals)'),
        'title?': type('string').describe('Filter by Title (StartsWith)'),
      }),
    )
    .output(GetImportationProductsReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdReport: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(GetImportationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        executionId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ImportationTechnicalProgressionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdInputConfiguration: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LastManualImportInputConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProducts: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        sku: 'string',
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdProductsList: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'categoryPath?': BeezUPCommonCatalogCategoryPathSchema,
        'columnIdList?': type(type(BeezUPCommonCatalogColumnIdSchema).array()).and(
          type('1 <= unknown[] <= 5'),
        ),
        'ean?': type('string').describe('Search for product by ean'),
        'exists?': type('boolean').describe(
          'Search for existing products or not. If null you will received both.',
        ),
        'mpn?': type('string').describe('Search for product by mpn'),
        'orderByCatalogColumnId?': BeezUPCommonCatalogColumnIdSchema,
        pageNumber: BeezUPCommonPageNumberSchema,
        pageSize: BeezUPCommonPageSizeSchema,
        'productIdList?': type(BeezUPCommonProductIdSchema)
          .array()
          .describe('Filter with a list of product identifier'),
        'sku?': type('string').describe('Search for product by sku'),
        'title?': type('string').describe('Search for products containing this title'),
        'withoutSubCategories?': type('boolean').describe(
          'Do not retrieve sub categories. By default, this value is set to false',
        ),
      }),
    )
    .output(ProductListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsRandom: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(RandomProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsProductId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogs: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogs: t.procedure
    .input(AddChannelCatalogRequestSchema)
    .output(LinksGetChannelCatalogLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsFilterOperators: t.procedure
    .output(type(FilterOperatorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsProducts: t.procedure
    .input(ChannelCatalogProductByChannelCatalogRequestSchema)
    .output(ChannelCatalogProductByChannelCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdCategories: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogCategoryConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelCatalogCategories: type(ChannelCatalogCategoryConfigurationSchema).array(),
        overrideSubCategoryMappings: type('boolean').describe(
          'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdColumnMappings: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ChannelCatalogColumnMappingListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdDisable: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdEnable: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ExclusionFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ExclusionFiltersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsCache: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogExportCacheInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsHistory: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        pageNumber:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        pageSize:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
      }),
    )
    .output(ChannelCatalogExportationHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProducts: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        'catalogCategoryFilter?': BeezUPCommonCatalogCategoryFilterSchema,
        'channelCategoryFilter?': BeezUPCommonChannelCategoryFilterSchema,
        criteria: ProductSetVisibilityCriteriaSchema,
        'overridden?': type('boolean').describe(
          'Search overridden products. If null the filter will not be taken in account.',
        ),
        pageNumber:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        pageSize:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
        'productFilters?': ChannelCatalogProductFiltersSchema,
      }),
    )
    .output(ChannelCatalogProductInfoListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsCounters: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogProductsCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsExport: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        format: "'xlsx' | 'csv'",
        'catalogCategoryFilter?': BeezUPCommonCatalogCategoryFilterSchema,
        'channelCategoryFilter?': BeezUPCommonChannelCategoryFilterSchema,
        criteria: ProductSetVisibilityCriteriaSchema,
        'overridden?': type('boolean').describe(
          'Search overridden products. If null the filter will not be taken in account.',
        ),
        pageNumber:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        pageSize:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 100',
        'productFilters?': ChannelCatalogProductFiltersSchema,
      }),
    )
    .output(BeezUPCommonLink3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductId: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogProductInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: ProductOverridesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        channelColumnId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        productId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsCost: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        costType: CostTypeSchema,
        'globalCostValue?': type('number').describe(
          'In case of global cost type, you have to indicate the cost value.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsGeneral: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        acceptToPublishInfo: type('boolean').describe(
          'If true then you authorize disclosure of my statistics generated from clicks and sales',
        ),
        activeBeezUPTracking: type('boolean').describe(
          'Activate BeezUP tracking for my statistics (checked by default)',
        ),
        doNotExportOutOfStockProducts: type('boolean').describe(
          'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannels: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(ChannelHeaderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelId: t.procedure
    .input(
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelIdCategories: t.procedure
    .input(
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelRootCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelsChannelIdColumns: t.procedure
    .input(
      type({
        channelId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: type(BeezUPCommonChannelColumnIdSchema).array(),
      }),
    )
    .output(type(ChannelColumnSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomer: t.procedure.output(CustomerIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccount: t.procedure.output(AccountInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerAccountActivate: t.procedure
    .input(type(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountChangeEmail: t.procedure.input(ChangeEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerAccountChangePassword: t.procedure
    .input(ChangePasswordRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCompanyInfo: t.procedure.input(CompanyInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccountCreditCardInfo: t.procedure
    .output(CreditCardInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCreditCardInfo: t.procedure.input(CreditCardInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2UserCustomerAccountPersonalInfo: t.procedure.input(PersonalInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccountProfilePictureInfo: t.procedure
    .output(ProfilePictureInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountProfilePictureInfo: t.procedure
    .input(ProfilePictureInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountResendEmailActivation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerBillingPeriods: t.procedure.output(BillingPeriodListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerContracts: t.procedure.output(ContractsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerContracts: t.procedure
    .input(CreateContractSchema)
    .output(CreateContractResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContractsCurrentDisableAutoRenewal: t.procedure
    .input(TerminateContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContractsCurrentReenableAutoRenewal: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2UserCustomerContractsNext: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerFriendsUserId: t.procedure
    .input(
      type({
        userId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(UserFriendInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerInvoices: t.procedure.output(InvoiceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerOffers: t.procedure.output(StandardOffersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerOffers: t.procedure
    .input(OfferRequestSchema)
    .output(OfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerSecurityLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerStores: t.procedure.output(StoreListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerStores: t.procedure
    .input(CreateStoreRequestSchema)
    .output(LinksGetStoreLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserCustomerStoresStoreId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        name: StoreNameSchema,
        sectors: StoreSectorsSchema,
        url: StoreUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(StoreAlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: SaveStoreAlertsRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdRights: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(FunctionalityRightInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdShares: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(StoreSharesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdShares: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        body: FriendEmailSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreIdSharesUserId: t.procedure
    .input(
      type({
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        userId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerZendeskToken: t.procedure.output(ZendeskTokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserLegacyTrackingChannelCatalogs: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LegacyTrackingChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLegacyTrackingChannelCatalogsChannelCatalogId: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(LegacyTrackingChannelCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLov: t.procedure.output(UserLovIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserLovListName: t.procedure
    .input(type({ listName: 'string' }))
    .output(UserListOfValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogs: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(MarketplaceChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'channelCatalogId?': type(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
          'count?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          publicationTypes: type(
            "'PublishProducts' | 'PublishOffers' | 'Unpublish' | 'PublishRelationshipsEnum' | 'PublishProductImagesEnum' | 'PublishInventoryEnum' | 'PublishPricingEnum'",
          ).array(),
        }),
      )
      .output(AccountPublicationsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          feedType: FeedTypeSchema,
          publicationStrategyKind: PublicationStrategyKindSchema,
          withUnpublish: type('boolean').describe(
            'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        redirectionPageUrl: 'string.url',
      }),
    )
    .output(ChannelCatalogMarketplacePropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(ChannelCatalogMarketplaceSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(
      type({
        channelCatalogId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
        settings: ChannelCatalogMarketplaceSettingArraySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrders: t.procedure.output(OrderIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(AutomaticTransitionInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(ConfigureAutomaticTransitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      type({
        changeOrderType: 'string',
        userName: 'string',
        'testMode?': 'boolean',
        changeOrders: type(ChangeOrderListRequestItemSchema)
          .array()
          .describe('The change order operations'),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos: t.procedure
    .input(ClearMerchantOrderInfoListRequestSchema)
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos: t.procedure
    .input(SetMerchantOrderInfoListRequestSchema)
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersExportations: t.procedure
    .input(
      type({
        pageNumber:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        pageSize:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
        storeId: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(OrderExportationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersExportations: t.procedure
    .input(ExportOrderListRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersHarvest: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGenerate: t.procedure
    .input(type({ userName: 'string', body: GenerateBatchOrderInvoiceRequestSchema }))
    .output(GenerateBatchOrderInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGetPdfInvoice: t.procedure
    .input(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .output(OrderInvoiceDesignSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .input(OrderInvoiceDesignSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesSettingsDesignPreview: t.procedure
    .input(OrderInvoiceDesignSettingsSchema)
    .output(GetOrderInvoiceDesignPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .output(GetOrderInvoiceGeneralSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .input(OrderInvoiceGeneralSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'string',
          beezUPOrderUUID: 'string',
          userName: 'string',
          'invoiceSequenceNumber?': InvoiceSequenceNumberSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'string',
          beezUPOrderUUID: 'string',
          'invoiceSequenceNumber?': InvoiceSequenceNumberSchema,
        }),
      )
      .output(PreviewOrderInvoiceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersListFull: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersListLight: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListLightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersStatus: t.procedure
    .input(
      type({
        'storeId?': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(AccountSynchronizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptions: t.procedure
    .output(type(SubscriptionIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SubscriptionIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
        merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
        'merchantEmailAlert?': EmailSchema,
        name: SubscriptionNameSchema,
        targetUrl: HttpUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdActivate: t.procedure
    .input(
      type({
        id: 'string',
        'recoverBeginPeriodOrderLastModificationUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
        ),
        'recoverEndPeriodOrderLastModificationUtcDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdDeactivate: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsIdReporting: t.procedure
    .input(
      type({
        id: 'string',
        'pageNumber?': 'number.integer >= 1',
        'pageSize?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(SubscriptionPushReportingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdRetry: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          beezUPOrderId: 'string.uuid',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .output(OrderHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          beezUPOrderId: 'string.uuid',
          order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
          order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
          order_MerchantOrderId: OrderMerchantOrderIdSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          beezUPOrderId: 'string.uuid',
          changeOrderType: 'string',
          userName: 'string',
          'testMode?': 'boolean',
          body: ChangeOrderRequestSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
