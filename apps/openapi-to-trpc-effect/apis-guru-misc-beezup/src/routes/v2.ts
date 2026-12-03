import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getV2PublicChannels: t.procedure
    .output(Schema.toStandardSchemaV1(PublicChannelIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PublicChannelsCountryIsoCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ countryIsoCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicChannelInfoListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PublicLov: t.procedure.output(Schema.toStandardSchemaV1(PublicLovIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PublicLovListName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicListOfValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLostpassword: t.procedure
    .input(Schema.toStandardSchemaV1(BeezUPCommonEmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityRegister: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalytics: t.procedure
    .output(Schema.toStandardSchemaV1(AnalyticsIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsReportsByday: t.procedure
    .input(Schema.toStandardSchemaV1(ReportByDayRequestSchema))
    .output(Schema.toStandardSchemaV1(ReportByDayPerStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsTrackingStatus: t.procedure
    .output(Schema.toStandardSchemaV1(TrackingStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsStoreIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsAllActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
          body: OptimiseAllRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName: t.procedure
    .input(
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
          body: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          )
            .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
            .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName: t.procedure
    .input(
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
          body: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          )
            .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
            .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelIdSource: BeezUPCommonChannelIdSchema,
          channelIdTarget: BeezUPCommonChannelIdSchema,
          keepExistingOptimisation: Schema.Boolean.annotate({
            description: 'If true the existing optimisation will be kept',
            jsonSchemaExamples: ['false'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CopyOptimisationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsActionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
          body: OptimiseRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBycategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: ReportByCategoryRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportByCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBychannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: ReportByChannelRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportByChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByday: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          advancedFilters: Schema.optionalKey(ReportAdvancedFiltersSchema),
          beginPeriodUtcDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'The begin date of the period for the report',
            jsonSchemaExamples: ['2006-11-20T00:00:00Z'],
          }),
          catalogCategoryId: Schema.optionalKey(BeezUPCommonCatalogCategoryIdSchema),
          channelIds: Schema.optionalKey(
            Schema.Array(BeezUPCommonChannelIdSchema).annotate({
              description: 'Indicate the channel identifier list',
              jsonSchemaExamples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']],
            }),
          ),
          endPeriodUtcDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'The end date of the period for the report',
            jsonSchemaExamples: ['2006-12-20T00:00:00Z'],
          }),
          productId: Schema.optionalKey(BeezUPCommonProductIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportByDayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByproduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: ReportByProductRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportByProductResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportFilterListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ReportFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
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
          parameters: ReportFilterParametersSchema,
          reportFilterName: Schema.String.annotate({
            description: 'Report filter name',
            jsonSchemaExamples: ['My report filter'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          endUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end validity utc date of the rule',
              jsonSchemaExamples: ['2017-09-30T10:42:40.001Z'],
            }),
          ),
          optimisationActionName: OptimisationActionNameSchema,
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ).annotate({
            description: 'The report filter to use for the rule',
            jsonSchemaExamples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
          }),
          ruleName: Schema.String.annotate({
            description: 'The name of the rule',
            jsonSchemaExamples: ['My rule'],
          }),
          startUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start validity utc date of the rule',
              jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleExecutionReportingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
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
          endUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Not required. The end validity utc date of the rule',
              jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
            }),
          ),
          ruleName: Schema.String.annotate({
            description: 'The name of the rule',
            jsonSchemaExamples: ['My Rule Renamed'],
          }),
          startUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Not required. The start validity utc date of the rule.',
              jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdDisable: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdEnable: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMovedown: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMoveup: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdRun: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingClicks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackedClicksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingExternalorders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackedExternalOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackedOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreTrackingStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogs: t.procedure.output(Schema.toStandardSchemaV1(CatalogIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCatalogsBeezupColumns: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BeezUPColumnConfigurationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsImportations: t.procedure
    .output(Schema.toStandardSchemaV1(ImportationsPerStoreResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogStoreIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoImportConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          interval: Schema.String.check(
            Schema.isPattern(
              /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
            ),
          ).annotate({
            description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
            jsonSchemaExamples: ['04:00:00'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          localTimeZoneName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Romance Standard Time')),
          ).annotate({
            description: 'If null the local time zone name will be "Romance Standard Time"',
            jsonSchemaExamples: ['Romance Standard Time'],
          }),
          schedules: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({
              description:
                'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
              jsonSchemaExamples: [['21:00:00', '23:00:00', '08:30:00']],
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinksImportationGetImportationMonitoringLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCatalogColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogColumnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCatalogColumnsColumnIdRename: t.procedure
    .input(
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
          userColumName: UserColumNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomColumnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsComputeExpression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          encryptedExpression: EncryptedExpressionSchema,
          productValues: ProductValuesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(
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
          displayGroupName: DisplayGroupNameSchema,
          encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
          encryptedExpression: EncryptedExpressionSchema,
          userColumnName: UserColumNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(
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
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(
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
          encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
          encryptedExpression: EncryptedExpressionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsColumnIdRename: t.procedure
    .input(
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
          userColumName: UserColumNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          duplicateProductSkuConfiguration: Schema.optionalKey(
            DuplicateProductValueConfigurationSchema,
          ),
          input: InputConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinksImportationGetImportationMonitoringLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionId: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ImportationMonitoringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCancel: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(DetectedCatalogColumnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId: t.procedure
    .input(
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
          catalogColumn: CatalogColumnSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap: t.procedure
    .input(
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
          beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommit: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ImportationCustomColumnListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(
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
          encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
          encryptedExpression: EncryptedExpressionSchema,
          userColumName: UserColumNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression: t.procedure
    .input(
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
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap: t.procedure
    .input(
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
          beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex: t.procedure
    .input(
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
          productSampleIndex: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(99),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSampleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId:
    t.procedure
      .input(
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
            productSampleIndex: Schema.Number.check(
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
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.String.annotate({ jsonSchemaExamples: ['A value computed from a expression'] }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserCatalogsStoreIdImportationsExecutionIdProductsList: t.procedure
    .input(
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
          ean: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by EAN (equals)' }),
          ),
          errorCodes: Schema.optionalKey(GetImportationProductsReportRequestErrorCodesSchema),
          mpn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by MPN (equals)' }),
          ),
          pageNumber: BeezUPCommonPageNumberSchema,
          pageSize: BeezUPCommonPageSizeSchema,
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by Sku (equals)' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by Title (StartsWith)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImportationProductsReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdReport: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(GetImportationReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ImportationTechnicalProgressionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdInputConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LastManualImportInputConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          sku: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdProductsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          categoryPath: Schema.optionalKey(BeezUPCommonCatalogCategoryPathSchema),
          columnIdList: Schema.optionalKey(
            Schema.Array(BeezUPCommonCatalogColumnIdSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(5),
            ),
          ),
          ean: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search for product by ean',
              jsonSchemaExamples: ['MySku123'],
            }),
          ),
          exists: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Search for existing products or not. If null you will received both.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          mpn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search for product by mpn',
              jsonSchemaExamples: ['MySku123'],
            }),
          ),
          orderByCatalogColumnId: Schema.optionalKey(BeezUPCommonCatalogColumnIdSchema),
          pageNumber: BeezUPCommonPageNumberSchema,
          pageSize: BeezUPCommonPageSizeSchema,
          productIdList: Schema.optionalKey(
            Schema.Array(BeezUPCommonProductIdSchema).annotate({
              description: 'Filter with a list of product identifier',
            }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search for product by sku',
              jsonSchemaExamples: ['MySku123'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search for products containing this title',
              jsonSchemaExamples: ['Frigo'],
            }),
          ),
          withoutSubCategories: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Do not retrieve sub categories. By default, this value is set to false',
              jsonSchemaExamples: ['false'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RandomProductListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsProductId: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogs: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogs: t.procedure
    .input(Schema.toStandardSchemaV1(AddChannelCatalogRequestSchema))
    .output(Schema.toStandardSchemaV1(LinksGetChannelCatalogLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsFilterOperators: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FilterOperatorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsProducts: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogRequestSchema))
    .output(Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogCategoryConfigurationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelCatalogCategories: Schema.Array(ChannelCatalogCategoryConfigurationSchema),
          overrideSubCategoryMappings: Schema.Boolean.annotate({
            description:
              'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
            jsonSchemaExamples: ['true'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdColumnMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: ChannelCatalogColumnMappingListSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExclusionFiltersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: ExclusionFiltersSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogExportCacheInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(25),
            Schema.isLessThanOrEqualTo(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogExportationHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          catalogCategoryFilter: Schema.optionalKey(BeezUPCommonCatalogCategoryFilterSchema),
          channelCategoryFilter: Schema.optionalKey(BeezUPCommonChannelCategoryFilterSchema),
          criteria: ProductSetVisibilityCriteriaSchema,
          overridden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Search overridden products. If null the filter will not be taken in account.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          pageNumber: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ jsonSchemaExamples: ['1'] }),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(100),
          ).annotate({ jsonSchemaExamples: ['100'] }),
          productFilters: Schema.optionalKey(ChannelCatalogProductFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogProductInfoListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsCounters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogProductsCountersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          format: Schema.Literals(['xlsx', 'csv']),
          catalogCategoryFilter: Schema.optionalKey(BeezUPCommonCatalogCategoryFilterSchema),
          channelCategoryFilter: Schema.optionalKey(BeezUPCommonChannelCategoryFilterSchema),
          criteria: ProductSetVisibilityCriteriaSchema,
          overridden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Search overridden products. If null the filter will not be taken in account.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          pageNumber: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ jsonSchemaExamples: ['1'] }),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(100),
          ).annotate({ jsonSchemaExamples: ['100'] }),
          productFilters: Schema.optionalKey(ChannelCatalogProductFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BeezUPCommonLink3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductId: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogProductInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides: t.procedure
    .input(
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
          body: ProductOverridesSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          costType: CostTypeSchema,
          globalCostValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'In case of global cost type, you have to indicate the cost value.',
              jsonSchemaExamples: ['10.21'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsGeneral: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          acceptToPublishInfo: Schema.Boolean.annotate({
            description:
              'If true then you authorize disclosure of my statistics generated from clicks and sales',
            jsonSchemaExamples: ['true'],
          }),
          activeBeezUPTracking: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Activate BeezUP tracking for my statistics (checked by default)',
            jsonSchemaExamples: ['true'],
          }),
          doNotExportOutOfStockProducts: Schema.Boolean.annotate({
            description:
              'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
            jsonSchemaExamples: ['true'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelHeaderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelRootCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelsChannelIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: Schema.Array(BeezUPCommonChannelColumnIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelColumnSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomer: t.procedure
    .output(Schema.toStandardSchemaV1(CustomerIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerAccount: t.procedure
    .output(Schema.toStandardSchemaV1(AccountInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountChangeEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeEmailRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCompanyInfo: t.procedure
    .input(Schema.toStandardSchemaV1(CompanyInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerAccountCreditCardInfo: t.procedure
    .output(Schema.toStandardSchemaV1(CreditCardInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCreditCardInfo: t.procedure
    .input(Schema.toStandardSchemaV1(CreditCardInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountPersonalInfo: t.procedure
    .input(Schema.toStandardSchemaV1(PersonalInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerAccountProfilePictureInfo: t.procedure
    .output(Schema.toStandardSchemaV1(ProfilePictureInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountProfilePictureInfo: t.procedure
    .input(Schema.toStandardSchemaV1(ProfilePictureInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountResendEmailActivation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerBillingPeriods: t.procedure
    .output(Schema.toStandardSchemaV1(BillingPeriodListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerContracts: t.procedure
    .output(Schema.toStandardSchemaV1(ContractsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContracts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContractSchema))
    .output(Schema.toStandardSchemaV1(CreateContractResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContractsCurrentDisableAutoRenewal: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateContractSchema))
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFriendInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerInvoices: t.procedure
    .output(Schema.toStandardSchemaV1(InvoiceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerOffers: t.procedure
    .output(Schema.toStandardSchemaV1(StandardOffersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerOffers: t.procedure
    .input(Schema.toStandardSchemaV1(OfferRequestSchema))
    .output(Schema.toStandardSchemaV1(OfferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerSecurityLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerStores: t.procedure
    .output(Schema.toStandardSchemaV1(StoreListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStores: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(LinksGetStoreLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserCustomerStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          name: StoreNameSchema,
          sectors: StoreSectorsSchema,
          url: StoreUrlSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreAlertsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: SaveStoreAlertsRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdRights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FunctionalityRightInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreSharesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          body: FriendEmailSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreIdSharesUserId: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerZendeskToken: t.procedure
    .output(Schema.toStandardSchemaV1(ZendeskTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLegacyTrackingChannelCatalogs: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLegacyTrackingChannelCatalogsChannelCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegacyTrackingChannelCatalogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLov: t.procedure.output(Schema.toStandardSchemaV1(UserLovIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserLovListName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserListOfValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogs: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(MarketplaceChannelCatalogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            channelCatalogId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            count: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
            publicationTypes: Schema.Array(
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
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(AccountPublicationsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            feedType: FeedTypeSchema,
            publicationStrategyKind: PublicationStrategyKindSchema,
            withUnpublish: Schema.Boolean.annotate({
              description:
                'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
            }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          redirectionPageUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogMarketplacePropertiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelCatalogMarketplaceSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          settings: ChannelCatalogMarketplaceSettingArraySchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrders: t.procedure
    .output(Schema.toStandardSchemaV1(OrderIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(AutomaticTransitionInfoListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(Schema.toStandardSchemaV1(ConfigureAutomaticTransitionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeOrderType: Schema.String,
          userName: Schema.String,
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          changeOrders: Schema.Array(ChangeOrderListRequestItemSchema).annotate({
            description: 'The change order operations',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos: t.procedure
    .input(Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos: t.procedure
    .input(Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersExportations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          pageSize: Schema.Number.check(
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
    )
    .output(Schema.toStandardSchemaV1(OrderExportationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersExportations: t.procedure
    .input(Schema.toStandardSchemaV1(ExportOrderListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersHarvest: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userName: Schema.String, body: GenerateBatchOrderInvoiceRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGetPdfInvoice: t.procedure
    .input(Schema.toStandardSchemaV1(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .output(Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .input(Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesSettingsDesignPreview: t.procedure
    .input(Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema))
    .output(Schema.toStandardSchemaV1(GetOrderInvoiceDesignPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .output(Schema.toStandardSchemaV1(GetOrderInvoiceGeneralSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .input(Schema.toStandardSchemaV1(OrderInvoiceGeneralSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.String,
            beezUPOrderUUID: Schema.String,
            userName: Schema.String,
            invoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.String,
            beezUPOrderUUID: Schema.String,
            invoiceSequenceNumber: Schema.optionalKey(InvoiceSequenceNumberSchema),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PreviewOrderInvoiceResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersListFull: t.procedure
    .input(Schema.toStandardSchemaV1(OrderListRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderListFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersListLight: t.procedure
    .input(Schema.toStandardSchemaV1(OrderListRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderListLightSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersStatus: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(AccountSynchronizationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
          merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
          merchantEmailAlert: Schema.optionalKey(EmailSchema),
          name: SubscriptionNameSchema,
          targetUrl: HttpUrlSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          recoverBeginPeriodOrderLastModificationUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
            }),
          ),
          recoverEndPeriodOrderLastModificationUtcDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsIdReporting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          pageNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionPushReportingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            beezUPOrderId: Schema.String.check(Schema.isUUID()),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            beezUPOrderId: Schema.String.check(Schema.isUUID()),
            order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
            order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
            order_MerchantOrderId: OrderMerchantOrderIdSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            beezUPOrderId: Schema.String.check(Schema.isUUID()),
            changeOrderType: Schema.String,
            userName: Schema.String,
            testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            body: ChangeOrderRequestSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
