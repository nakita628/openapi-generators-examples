import { t } from 'elysia'
import {
  AdGroupIdTypeSchema,
  AdsAnalyticsAccountTargetingTypeSchema,
  AdsAnalyticsAdGroupTargetingTypeSchema,
  AdsAnalyticsAdTargetingTypeSchema,
  AdsAnalyticsCampaignTargetingTypeSchema,
  AgeTrendsBucketSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AudienceAccountTypeSchema,
  AudienceInsightTypeSchema,
  AudienceOwnershipTypeSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BoardPrivacyFilterSchema,
  BusinessPartnerTypeSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsLocaleSchema,
  CatalogsReportStatsParametersSchema,
  CatalogsSupplementalFeedTypeSchema,
  CatalogsTranslationItemStatusSchema,
  ConversionAttributionWindowDaysSchema,
  ConversionReportAttributionTypeSchema,
  ConversionReportTimeTypeSchema,
  CountrySchema,
  CreativeTypeSchema,
  EntityIdSchema,
  EntityStatusSchema,
  GenderBucketSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  InterestsEnumSchema,
  InviteFilterStatusSchema,
  InviteTypeSchema,
  KeywordListSchema,
  LocalStoreIdSchema,
  LookbackPeriodOptionsSchema,
  MatchTypeSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibrarySortOrderSchema,
  MemberBusinessRoleSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  NonDraftEntityStatusSchema,
  OrderSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinFilterSchema,
  PinTypeSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryDetailLookbackWindowSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  ProductGroupIdTypeSchema,
  PublicTargetingTypeSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  QuerymetrictypesItemsSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  ReportTypeSchema,
  ReportingColumnSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  ScheduleStatusSchema,
  ScheduleTypeSchema,
  SourcePlatformOptionsSchema,
  TopPinsSortBySchema,
  TopVideoPinsSortBySchema,
  TrendTypeSchema,
  TrendsAgeBucketSchema,
  TrendsGenderFilterSchema,
  TrendsL1InterestSchema,
  TrendsSupportedRegionSchema,
  UserFollowingFeedTypeSchema,
  VerticalProductCategorySchema,
} from './schemas'

export const AbTestKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const AdAccountDiscountKeyParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AdAccountDiscountWithEnumTypeKeyParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AdAccountKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const AdAccountsAudienceKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const AdAccountsGetAdditionalParamsIncludeSharedAccountsParamsSchema = t.Boolean({
  default: true,
})

export const AdGroupKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const AdGroupPublisherBlocklistKeyAdGroupIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const AdGroupPublisherBlocklistKeyIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const AdKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const AdvertiserDefinedEventsDeleteQueryParamsSchema = t.Array(t.String())

export const AggregateReportRowsParamsSchema = t.Boolean({ default: false })

export const AudienceInsightsQueryParamsParamsSchema = AudienceInsightTypeSchema

export const AudienceGetAdditionalParamsExcludeNcaParamsSchema = t.Boolean({ default: false })

export const AudienceGetAdditionalParamsOwnershipTypeParamsSchema = AudienceOwnershipTypeSchema

export const BoardKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const BoardWithUpdatePrivacyKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const BrandAccountKeyParamsSchema = t.String()

export const BulkRequestStatusParametersBulkRequestIdParamsSchema = t.String()

export const BulkRequestStatusParametersIncludeDetailsParamsSchema = t.Boolean({ default: false })

export const CampaignKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const CampaignOrderLineMigrationScheduleKeyParamsSchema = PinterestLibIntegerFormatTypeSchema

export const CatalogIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 19 })

export const CatalogKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const CatalogsFieldsKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 19 })

export const CatalogsSupplementalFeedKeyParamsSchema = PinterestLibIntegerFormatTypeSchema

export const ChangeHistoryParametersAdAccountIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const ChangeHistoryParametersAdvertiserIdParamsSchema = t.String()

export const ChangeHistoryParametersEndTimeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ChangeHistoryParametersEntityIdParamsSchema = t.String()

export const ChangeHistoryParametersEntityIdsParamsSchema = t.Array(t.String())

export const ChangeHistoryParametersFieldFiltersParamsSchema = t.Array(t.String())

export const ChangeHistoryParametersOrderParamsSchema = OrderSchema

export const ChangeHistoryParametersStartTimeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ChangeHistoryParametersUserIdFilterParamsSchema = t.Integer({
  maximum: 9007199254740991,
})

export const ConversionDeletionRequestKeyParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const CustomerSegmentsIncludeSizingParamsSchema = t.Boolean({ default: false })

export const CustomerSegmentsSearchQueryParamsSchema = t.String()

export const CustomerListKeyCustomerListIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const CustomerListKeyIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const CustomerListParentKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const CustomerListUploadKeyCustomerListIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const CustomerListUploadKeyCustomerListUploadIdParamsSchema =
  PinterestLibIntegerFormatTypeSchema

export const CustomerListUploadKeyIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const CustomerListUploadParentKeyCustomerListIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const CustomerListUploadParentKeyIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const DealDiscountKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const EventQualityScoreListParamsIngestionSourceParamsSchema = IngestionSourceOptionsSchema

export const EventQualityScoreListParamsLookbackPeriodParamsSchema = LookbackPeriodOptionsSchema

export const EventQualityScoreListParamsSourcePlatformParamsSchema = SourcePlatformOptionsSchema

export const EventsCreateQueryParamsParamsSchema = t.Boolean()

export const GoalUpsertKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const GoogleAnalyticsLinkPropertyKeyIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const GoogleAnalyticsLinkPropertyKeyLinkIdParamsSchema = t.String()

export const GoogleAnalyticsLinkPropertyParentKeyParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const IntegrationRecordKeyParamsSchema = PinterestLibIntegerFormatTypeSchema

export const ItemsBatchIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const LabeledEntitiesKeyIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const LabeledEntitiesKeyLabelIdParamsSchema = t.String()

export const LeadFormKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const LeadFormTestKeyIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const LeadFormTestKeyLeadFormIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const LeadZapierWebhookKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const MarketingOfferRedemptionKeyIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const MediaKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const MediaLatentDisclosurePathParamParamsSchema = t.String({ pattern: '^\\d+$' })

export const MMMReportKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const MobileAppKeyParamsSchema = PinterestLibIntegerFormatTypeSchema

export const OffsiteAdsSettingsKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const OrderLineKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const OverlayAssignmentRuleKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const OverlayKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathAdGroupIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PathAdIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PathAggregatedPinDataParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathAoaaRequestIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const PathAssetIdParamsSchema = t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 })

export const PathBillIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PathBillingInvoiceIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PathBoardIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathBoardSectionIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathBusinessHierarchyIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathBusinessIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathBusinessMemberUserParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathBusinessOwnerBusinessIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const PathBusinessRelationshipInviteIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const PathBusinessUserParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathCatalogsAutoLocalizationConfigIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathCatalogsFeedIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathCatalogsItemsBatchIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const PathCatalogsProcessingResultIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathContractIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathConversionSegmentIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const PathConversionTagIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PathExternalBusinessIdParamsSchema = t.String()

export const PathInterestIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PathLeadsExportIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathMediaLibraryAssetAssetIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathMediaLibraryBusinessIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathMerchantIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathNonSystemBusinessUserParamsSchema = t.String({ pattern: '^\\d+$', minLength: 1 })

export const PathNonSystemPartnerParamsSchema = t.String({ pattern: '^\\d+$', minLength: 1 })

export const PathPartnerParamsSchema = t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 })

export const PathPinIdParamsSchema = t.String()

export const PathPinOrderIdParamsSchema = t.String()

export const PathProductGroupIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PathProductGroupPromotionIdParamsSchema = t.String({
  pattern: '^\\d+$',
  maxLength: 18,
})

export const PathSystemUserIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const PathTargetingTypeParamsSchema = PublicTargetingTypeSchema

export const PathTrendRegionParamsSchema = TrendsSupportedRegionSchema

export const PathTrendTypeParamsSchema = TrendTypeSchema

export const PathUsernameParamsSchema = t.String({ pattern: '(?!^\\d+$)^.+$' })

export const PinKeyParamsSchema = t.String({ pattern: '^\\d+$' })

export const PinterestLibAdAccountIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PinterestLibBookmarkParamsBookmarkParamsSchema = t.String()

export const PinterestLibBookmarkParamsPageSizeParamsSchema = t.Integer({
  minimum: 1,
  maximum: 250,
  default: 25,
})

export const PinterestLibOrderingParamsParamsSchema = PinterestLibPaginationOrderSchema

export const PlanKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const ProductGroupPromotionsListQueryEntityStatusesParamsSchema = t.Array(
  EntityStatusSchema,
  { default: ['ACTIVE', 'PAUSED'] },
)

export const ProductGroupPromotionsListQueryProductGroupPromotionIdsParamsSchema = t.Array(
  PinterestLibIntegerFormatTypeSchema,
  { minItems: 1, maxItems: 250 },
)

export const ProductCategoryIdsParamsSchema = t.Array(ProductCategoryEnumSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ProductTagsHeroPinIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const PromotionKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const PublisherBlocklistKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryAccountTypeParamsSchema = AudienceAccountTypeSchema

export const QueryActingBusinessIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const QueryActiveBookmarkParamsBookmarkParamsSchema = t.String()

export const QueryActiveBookmarkParamsPageSizeParamsSchema = t.Integer({
  minimum: 1,
  maximum: 250,
  default: 25,
})

export const QueryAdAccountIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryAdAccountStatusesFilterParamsSchema = t.Array(NonDraftEntityStatusSchema)

export const QueryAdAccountTargetingTypesParamsSchema = t.Array(
  AdsAnalyticsAccountTargetingTypeSchema,
  { minItems: 1, maxItems: 15 },
)

export const QueryAdGroupIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryAdGroupIdsParamsSchema = t.Array(PinterestLibIntegerFormatTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryAdGroupIdsRequiredParamsSchema = t.Array(AdGroupIdTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryAdGroupTargetingTypesParamsSchema = t.Array(
  AdsAnalyticsAdGroupTargetingTypeSchema,
  { minItems: 1, maxItems: 14 },
)

export const QueryAdIdsParamsSchema = t.Array(PinterestLibIntegerFormatTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryAdIdsRequiredParamsSchema = t.Array(PinterestLibIntegerFormatTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryAdTargetingTypesParamsSchema = t.Array(AdsAnalyticsAdTargetingTypeSchema, {
  minItems: 1,
  maxItems: 14,
})

export const QueryAgeBucketListParamsSchema = t.Array(TrendsAgeBucketSchema)

export const QueryAgeTrendsBucketsParamsSchema = t.Array(AgeTrendsBucketSchema)

export const QueryAoaaRequestStatusesParamsSchema = t.Array(AgencyOwnedAdAccountRequestStatusSchema)

export const QueryAppTypesParamsSchema = t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], {
  default: 'ALL',
})

export const QueryAssetGroupIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const QueryAssetPermissionTypeParamsSchema = AssetPermissionTypeSchema

export const QueryAssetSearchByParamsSchema = AssetSearchBySchema

export const QueryAssetSearchValueParamsSchema = t.String()

export const QueryAssetSortAscendingParamsSchema = t.Boolean({ default: true })

export const QueryAssetSortByParamsSchema = AssetSortBySchema

export const QueryAssetsSummaryParamsSchema = t.Boolean({ default: false })

export const QueryAssetsSummaryDefaultTrueParamsSchema = t.Boolean({ default: true })

export const QueryAttributionTypesParamsSchema = t.Array(ConversionReportAttributionTypeSchema, {
  maxItems: 2,
})

export const QueryAudienceIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryBillingDocumentTypeParamsSchema = BillingInvoiceDocumentTypeSchema

export const QueryBillingEndDueDateParamsSchema = t.Date()

export const QueryBillingInvoiceStatusParamsSchema = BillingInvoiceStatusSchema

export const QueryBillingProfilesIsActiveParamsSchema = t.Boolean()

export const QueryBillingStartDueDateParamsSchema = t.Date()

export const QueryBoardPrivacyParamsSchema = BoardPrivacyFilterSchema

export const QueryBusinessAccessStartIndexParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const QueryBusinessAnalyticsAdvertiserActiveFilterParamsSchema = t.Boolean()

export const QueryBusinessAnalyticsAdvertisersExcludeFilterParamsSchema = t.Array(
  PinterestLibIntegerFormatTypeSchema,
)

export const QueryBusinessAnalyticsBreakDownTypeParamsSchema = t.UnionEnum(
  ['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT'],
  { default: 'AD_ACCOUNT' },
)

export const QueryBusinessAnalyticsCountriesFilterParamsSchema = t.Array(CountrySchema)

export const QueryBusinessAnalyticsMetricsParamsSchema = t.Array(ReportingColumnSchema, {
  minItems: 1,
})

export const QueryBusinessAnalyticsPartnerIdsParamsSchema = t.String()

export const QueryBusinessAnalyticsSearchValueParamsSchema = t.String()

export const QueryBusinessAnalyticsAggregatedTimelineBreakDownTypeParamsSchema = t.UnionEnum(
  ['PARTNER', 'AD_ACCOUNT'],
  { default: 'PARTNER' },
)

export const QueryBusinessAnalyticsAggregatedTimelineGranularityParamsSchema = GranularitySchema

export const QueryBusinessAnalyticsAggregatedTimelineMetricsParamsSchema = t.Array(
  ReportingColumnSchema,
  { minItems: 1, maxItems: 2 },
)

export const QueryBusinessAnalyticsBaseCampaignSummaryStatusesParamsSchema = t.Array(
  MetricsCampaignSummaryStatusSchema,
  { minItems: 1 },
)

export const QueryBusinessAnalyticsBaseClickWindowDaysParamsSchema = t.UnionEnum(
  ['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'],
  { default: 'DAYS_30' },
)

export const QueryBusinessAnalyticsBaseConversionReportTimeParamsSchema = t.UnionEnum(
  ['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'],
  { default: 'TIME_OF_AD_ACTION' },
)

export const QueryBusinessAnalyticsBaseEndDateParamsSchema = PinterestLibISO8601DateFormatSchema

export const QueryBusinessAnalyticsBaseEngagementWindowDaysParamsSchema = t.UnionEnum(
  ['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'],
  { default: 'DAYS_30' },
)

export const QueryBusinessAnalyticsBaseMetricScopeParamsSchema = t.UnionEnum(
  ['RMN_DEDICATED', 'ALL_BUSINESS'],
  { default: 'RMN_DEDICATED' },
)

export const QueryBusinessAnalyticsBaseObjectiveTypesParamsSchema = t.Array(
  MetricsObjectiveTypeSchema,
  { minItems: 1 },
)

export const QueryBusinessAnalyticsBaseRmnAccountScopeParamsSchema = AssetSourceSchema

export const QueryBusinessAnalyticsBaseStartDateParamsSchema = PinterestLibISO8601DateFormatSchema

export const QueryBusinessAnalyticsBaseViewWindowDaysParamsSchema = t.UnionEnum(
  ['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'],
  { default: 'DAYS_1' },
)

export const QueryBusinessPartnerTypeParamsSchema = BusinessPartnerTypeSchema

export const QueryBusinessPartnerTypeDefaultParamsSchema = t.UnionEnum(['INTERNAL', 'EXTERNAL'], {
  default: 'INTERNAL',
})

export const QueryCampaignIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryCampaignIdRequiredParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryCampaignIdsParamsSchema = t.Array(CampaignIdTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryCampaignIdsRequiredParamsSchema = t.Array(CampaignIdRequiredTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryCampaignTargetingTypesParamsSchema = t.Array(
  AdsAnalyticsCampaignTargetingTypeSchema,
  { minItems: 1, maxItems: 14 },
)

export const QueryCatalogsCatalogIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const QueryCatalogsCatalogIdRequiredParamsSchema = t.String({ pattern: '^\\d+$' })

export const QueryCatalogsCountryParamsSchema = CountrySchema

export const QueryCatalogsFeedIdParamsSchema = t.String({ pattern: '^\\d+$' })

export const QueryCatalogsItemNumbersParamsSchema = t.Array(
  t.Integer({ maximum: 9007199254740991 }),
)

export const QueryCatalogsItemValidationIssueParamsSchema = CatalogsItemValidationIssueSchema

export const QueryCatalogsLanguageParamsSchema = CatalogsLocaleSchema

export const QueryCatalogsProductGroupIdsParamsSchema = t.Array(
  t.Integer({ maximum: 9007199254740991 }),
  { minItems: 1, maxItems: 1000 },
)

export const QueryCatalogsProductGroupIdsRequiredParamsSchema = t.Array(
  t.Integer({ maximum: 9007199254740991 }),
  { minItems: 1, maxItems: 1000 },
)

export const QueryCatalogsReportStatsParametersParamsSchema = CatalogsReportStatsParametersSchema

export const QueryCatalogsSupplementalFeedTypeParamsSchema = CatalogsSupplementalFeedTypeSchema

export const QueryCatalogsTranslationMerchantItemIdParamsSchema = t.String()

export const QueryCatalogsTranslationStatusParamsSchema = CatalogsTranslationItemStatusSchema

export const QueryCatalogsTranslationTargetLocalesParamsSchema = t.Array(CatalogsLocaleSchema)

export const QueryChildAssetIdParamsSchema = t.String({
  pattern: '^\\d+$',
  minLength: 1,
  maxLength: 20,
})

export const QueryClientBusinessIdParamsSchema = t.String({ pattern: '^\\d+$', minLength: 1 })

export const QueryClientIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const QueryColumnsParamsSchema = t.Array(ReportingColumnSyncSchema)

export const QueryCommentFeedTypeParamsSchema = t.UnionEnum(['ranked', 'recent'], {
  default: 'recent',
})

export const QueryContentTypeParamsSchema = t.UnionEnum(['ALL', 'PAID', 'ORGANIC'], {
  default: 'ALL',
})

export const QueryConversionAttributionClickWindowDaysParamsSchema = t.UnionEnum(
  [0, 1, 7, 14, 30, 60],
  { default: 30 },
)

export const QueryConversionAttributionClickWindowDaysOptimalParamsSchema =
  ConversionAttributionWindowDaysSchema

export const QueryConversionAttributionConversionReportTimeParamsSchema = t.UnionEnum(
  ['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'],
  { default: 'TIME_OF_AD_ACTION' },
)

export const QueryConversionAttributionEngagementWindowDaysParamsSchema = t.UnionEnum(
  [0, 1, 7, 14, 30, 60],
  { default: 30 },
)

export const QueryConversionAttributionEngagementWindowDaysOptimalParamsSchema =
  ConversionAttributionWindowDaysSchema

export const QueryConversionAttributionViewWindowDaysParamsSchema = t.UnionEnum(
  [0, 1, 7, 14, 30, 60],
  { default: 1 },
)

export const QueryConversionAttributionViewWindowDaysOptimalParamsSchema =
  ConversionAttributionWindowDaysSchema

export const QueryConversionReportTimeParamsSchema = ConversionReportTimeTypeSchema

export const QueryCountryCodeParamsSchema = t.String()

export const QueryCreatedInLastNDaysParamsSchema = t.Literal(30)

export const QueryCreativeTypesParamsSchema = t.Array(CreativeTypeSchema)

export const QueryDomainParamsSchema = t.String()

export const QueryDomainsParamsSchema = t.Array(t.String(), { minItems: 1, maxItems: 100 })

export const QueryEndDateParamsSchema = t.Date()

export const QueryEndDateAsyncParamsSchema = t.Date()

export const QueryEntityStatusesParamsSchema = t.Array(EntityStatusSchema, {
  default: ['ACTIVE', 'PAUSED'],
})

export const QueryExcludeNcaParamsSchema = t.Boolean({ default: false })

export const QueryExplicitFollowingParamsSchema = t.Boolean({ default: false })

export const QueryFetchSystemUsersParamsSchema = t.Boolean({ default: false })

export const QueryFilterDeletedParamsSchema = t.Boolean({ default: false })

export const QueryFromClaimedContentParamsSchema = t.UnionEnum(['OTHER', 'CLAIMED', 'BOTH'], {
  default: 'BOTH',
})

export const QueryGenderBucketsParamsSchema = t.Array(GenderBucketSchema)

export const QueryGenderListParamsSchema = t.Array(TrendsGenderFilterSchema)

export const QueryGranularityParamsSchema = GranularitySchema

export const QueryGranularityAsyncParamsSchema = GranularitySchema

export const QueryIncludeDemographicsParamsSchema = t.Boolean({ default: false })

export const QueryIncludeProductTagObjParamsSchema = t.Boolean()

export const QueryIncludeProtectedPinsParamsSchema = t.Boolean({ default: false })

export const QueryInputTermParamsSchema = t.String()

export const QueryInterestParamsSchema = InterestsEnumSchema

export const QueryInterestListParamsSchema = t.Array(TrendsL1InterestSchema)

export const QueryInviteStatusParamsSchema = t.Array(InviteFilterStatusSchema, { minItems: 1 })

export const QueryInviteTypeParamsSchema = InviteTypeSchema

export const QueryInvitesAssetsSummaryParamsSchema = t.Boolean({ default: false })

export const QueryIsMemberParamsSchema = t.Boolean({ default: true })

export const QueryKeywordIncludeListParamsSchema = KeywordListSchema

export const QueryKeywordsParamsSchema = t.Array(t.String(), { minItems: 1, maxItems: 2000 })

export const QueryLabelEntityStatusesParamsSchema = t.Array(QueryLabelEntityStatusesItemsSchema, {
  default: ['ACTIVE'],
})

export const QueryLabelIdsParamsSchema = t.Array(QueryLabelIdsItemsSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryLabelTypesParamsSchema = t.Array(QueryLabelTypesItemsSchema, {
  default: ['BRAND', 'CUSTOM'],
})

export const QueryListInputTermsParamsSchema = t.Array(t.String())

export const QueryLocalStoreIdsParamsSchema = t.Array(LocalStoreIdSchema)

export const QueryLocalStoreIdsRequiredParamsSchema = t.Array(LocalStoreIdSchema)

export const QueryLocaleParamsSchema = t.String()

export const QueryMatchTypesParamsSchema = t.Array(MatchTypeSchema, { minItems: 1, maxItems: 5 })

export const QueryMediaLibraryAssetsFiltersAssetIdsParamsSchema = t.Array(
  PinterestLibIntegerFormatTypeSchema,
)

export const QueryMediaLibraryAssetsFiltersAssetTypesParamsSchema = t.Array(
  MediaLibraryAssetTypeSchema,
)

export const QueryMediaLibraryAssetsFiltersFromDateParamsSchema =
  PinterestLibISO8601DateFormatSchema

export const QueryMediaLibraryAssetsFiltersHasBeenPromotedParamsSchema = t.Boolean()

export const QueryMediaLibraryAssetsFiltersNamesParamsSchema = t.Array(t.String())

export const QueryMediaLibraryAssetsFiltersSortOrderParamsSchema = MediaLibrarySortOrderSchema

export const QueryMediaLibraryAssetsFiltersTagsParamsSchema = t.Array(t.String())

export const QueryMediaLibraryAssetsFiltersToDateParamsSchema = PinterestLibISO8601DateFormatSchema

export const QueryMediaLibraryDeleteAssetIdsParamsSchema = t.Array(
  PinterestLibIntegerFormatTypeSchema,
  { minItems: 1, maxItems: 100 },
)

export const QueryMediaLibraryPaginationPageSizeParamsSchema = t.Integer({
  minimum: 1,
  maximum: 250,
  default: 25,
})

export const QueryMediaLibraryPaginationPaginationTokenParamsSchema = t.String()

export const QueryMemberBusinessRolesParamsSchema = t.Array(MemberBusinessRoleSchema)

export const QueryMemberIdsParamsSchema = t.String({ maxLength: 500 })

export const QueryMetricTypesParamsSchema = t.Array(QuerymetrictypesItemsSchema)

export const QueryMetricsReadyStateDateParamsSchema = t.String({
  pattern: '^\\d{4}-\\d{2}-\\d{2}$',
})

export const QueryMultiPinsAnalyticsMetricTypesParamsSchema = t.Array(
  MultiPinsAnalyticsMetricTypesItemSchema,
)

export const QueryNormalizeAgainstGroupParamsSchema = t.Boolean({ default: false })

export const QueryNumOfPinsParamsSchema = t.Integer({ minimum: 1, maximum: 50, default: 10 })

export const QueryOauthSignatureParamsSchema = t.String()

export const QueryOrderParamsSchema = OrderSchema

export const QueryPartnerIdParamsSchema = PinterestLibIntegerFormatTypeSchema

export const QueryPartnerIdsParamsSchema = t.String({ maxLength: 500 })

export const QueryPartnerTypeParamsSchema = PartnerTypeSchema

export const QueryPartnerTypeRequiredParamsSchema = PartnerTypeSchema

export const QueryPermissionsWithOwnerParamsSchema = t.Array(PermissionsWithOwnerSchema)

export const QueryPinAnalyticsMetricTypesParamsSchema = t.Array(
  QuerypinanalyticsmetrictypesItemsSchema,
)

export const QueryPinFilterParamsSchema = PinFilterSchema

export const QueryPinFormatParamsSchema = t.UnionEnum(
  [
    'ALL',
    'ORGANIC_IMAGE',
    'ORGANIC_PRODUCT',
    'ORGANIC_VIDEO',
    'ADS_STANDARD',
    'ADS_PRODUCT',
    'ADS_VIDEO',
    'ADS_IDEA',
  ],
  { default: 'ALL' },
)

export const QueryPinMetricsParamsSchema = t.Boolean({ default: false })

export const QueryPinOrderIdParamsSchema = t.String()

export const QueryPinTypeParamsSchema = PinTypeSchema

export const QueryProductCategoryDetailRegionParamsSchema = ProductCategoryRegionSchema

export const QueryProductCategoryEngagementTypeParamsSchema = ProductCategoriesEngagementTypeSchema

export const QueryProductCategoryLookbackWindowParamsSchema =
  ProductCategoryDetailLookbackWindowSchema

export const QueryProductGroupIdsRequiredParamsSchema = t.Array(ProductGroupIdTypeSchema, {
  minItems: 1,
  maxItems: 250,
})

export const QueryPromotionIdsParamsSchema = t.Array(t.String(), { minItems: 1, maxItems: 50 })

export const QueryQueryParamsSchema = t.String()

export const QueryReportTokenRequiredParamsSchema = t.String()

export const QueryReportTypeParamsSchema = ReportTypeSchema

export const QueryReportingTimezoneParamsSchema = ReportingTimeZoneSchema

export const QueryRequestDirectionParamsSchema = AgencyOwnedAdAccountRequestDirectionSchema

export const QueryRequestIdsParamsSchema = t.Array(PinterestLibIntegerFormatTypeSchema)

export const QueryRequiredPinIdsParamsSchema = t.Array(PinterestLibIntegerFormatTypeSchema, {
  minItems: 1,
  maxItems: 100,
})

export const QueryRequiredSearchQueryParamsSchema = t.String()

export const QueryResourceTypeInternalParamsSchema = t.UnionEnum(
  [
    'AD_ACCOUNT',
    'PROFILE',
    'ASSET_GROUP',
    'PINNER_LIST',
    'CONVERSION_TAG',
    'CATALOG',
    'CONSUMER',
    'CONVERSION_SEGMENT',
  ],
  { default: 'AD_ACCOUNT' },
)

export const QueryResourceTypeWithConversionTagParamsSchema = t.UnionEnum(
  ['AD_ACCOUNT', 'PROFILE', 'ASSET_GROUP', 'CATALOG', 'CONSUMER', 'CONVERSION_TAG'],
  { default: 'AD_ACCOUNT' },
)

export const QueryResultLimitParamsSchema = t.Integer({ minimum: 1, maximum: 50, default: 10 })

export const QuerySortAscendingParamsSchema = t.Boolean()

export const QuerySortBillingInvoiceParamsSchema = BillingInvoiceSortFieldSchema

export const QuerySortByParamsSchema = TopPinsSortBySchema

export const QuerySortColumnsParamsSchema = t.Array(t.String(), { minItems: 1, maxItems: 2 })

export const QuerySourceParamsSchema = t.UnionEnum(['ALL', 'YOUR_PINS', 'OTHER_PINS'], {
  default: 'ALL',
})

export const QuerySplitFieldPinsParamsSchema = t.UnionEnum(['NO_SPLIT', 'APP_TYPE'], {
  default: 'NO_SPLIT',
})

export const QuerySplitFieldUserAccountParamsSchema = t.UnionEnum(
  ['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'],
  { default: 'NO_SPLIT' },
)

export const QueryStartDateParamsSchema = t.Date()

export const QueryStartDateAsyncParamsSchema = t.Date()

export const QueryStringPinIdsParamsSchema = t.Array(t.String(), { minItems: 1, maxItems: 100 })

export const QueryTermParamsSchema = t.String()

export const QueryTermLimitParamsSchema = t.Integer({ minimum: 1, maximum: 10, default: 4 })

export const QueryTimestampParamsSchema = t.String({ pattern: '\\d+' })

export const QueryTokenRequiredParamsSchema = t.String()

export const QueryTranslateInterestsToNamesParamsSchema = t.Boolean({ default: false })

export const QueryTrendingKeywordLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 50,
  default: 50,
})

export const QueryUserFollowingFeedTypeParamsSchema = UserFollowingFeedTypeSchema

export const QueryVerticalProductCategoryParamsSchema = t.Array(VerticalProductCategorySchema)

export const QueryVideoPinMetricTypesParamsSchema = t.Array(QueryvideopinmetrictypesItemsSchema)

export const QueryVideoPinSortByParamsSchema = TopVideoPinsSortBySchema

export const QueryWebsiteParamsSchema = t.String()

export const RmnBillingContractKeyParamsSchema = PinterestLibIntegerFormatTypeSchema

export const ScheduleParentKeyParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const SchedulesFiltersEntityIdsParamsSchema = t.Array(EntityIdSchema, { minItems: 1 })

export const SchedulesFiltersScheduleStatusesParamsSchema = t.Array(ScheduleStatusSchema)

export const SchedulesFiltersScheduleTypeParamsSchema = ScheduleTypeSchema

export const SubscriptionIdPathParamParamsSchema = t.String({ pattern: '^\\d+$' })

export const TargetingTemplatesListParamsIncludeSizingParamsSchema = t.Boolean({ default: false })

export const TargetingTemplatesListParamsSearchQueryParamsSchema = t.String()

export const TemplateBasedReportKeyIdParamsSchema = t.String({ pattern: '^\\d+$', maxLength: 18 })

export const TemplateBasedReportKeyTemplateIdParamsSchema = t.String({ maxLength: 18 })

export const TermsOfServiceQueryParamsIncludeHtmlParamsSchema = t.Boolean({ default: false })

export const TermsOfServiceQueryParamsTosTypeParamsSchema = t.String()
