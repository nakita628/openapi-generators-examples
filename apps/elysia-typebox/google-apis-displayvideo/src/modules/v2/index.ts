import { Elysia } from 'elysia'
import {
  ActiveViewVideoViewabilityMetricConfigSchema,
  AdUrlSchema,
  AdlooxSchema,
  AdvertiserSchema,
  AdvertiserAdServerConfigSchema,
  AdvertiserBillingConfigSchema,
  AdvertiserCreativeConfigSchema,
  AdvertiserDataAccessConfigSchema,
  AdvertiserGeneralConfigSchema,
  AdvertiserSdfConfigSchema,
  AdvertiserTargetingConfigSchema,
  AgeRangeAssignedTargetingOptionDetailsSchema,
  AgeRangeTargetingOptionDetailsSchema,
  AppAssignedTargetingOptionDetailsSchema,
  AppCategoryAssignedTargetingOptionDetailsSchema,
  AppCategoryTargetingOptionDetailsSchema,
  AssetSchema,
  AssetAssociationSchema,
  AssignedInventorySourceSchema,
  AssignedLocationSchema,
  AssignedTargetingOptionSchema,
  AssignedUserRoleSchema,
  AudienceGroupAssignedTargetingOptionDetailsSchema,
  AudioAdSchema,
  AudioContentTypeAssignedTargetingOptionDetailsSchema,
  AudioContentTypeTargetingOptionDetailsSchema,
  AudioVideoOffsetSchema,
  AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
  AuthorizedSellerStatusTargetingOptionDetailsSchema,
  BiddingStrategySchema,
  BrowserAssignedTargetingOptionDetailsSchema,
  BrowserTargetingOptionDetailsSchema,
  BudgetSummarySchema,
  BulkEditAssignedInventorySourcesRequestSchema,
  BulkEditAssignedInventorySourcesResponseSchema,
  BulkEditAssignedLocationsRequestSchema,
  BulkEditAssignedLocationsResponseSchema,
  BulkEditAssignedTargetingOptionsRequestSchema,
  BulkEditAssignedTargetingOptionsResponseSchema,
  BulkEditNegativeKeywordsRequestSchema,
  BulkEditNegativeKeywordsResponseSchema,
  BulkEditSitesRequestSchema,
  BulkEditSitesResponseSchema,
  BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  BulkListAssignedTargetingOptionsResponseSchema,
  BulkUpdateLineItemsRequestSchema,
  BulkUpdateLineItemsResponseSchema,
  BumperAdSchema,
  BusinessChainAssignedTargetingOptionDetailsSchema,
  BusinessChainSearchTermsSchema,
  BusinessChainTargetingOptionDetailsSchema,
  CampaignSchema,
  CampaignBudgetSchema,
  CampaignFlightSchema,
  CampaignGoalSchema,
  CarrierAndIspAssignedTargetingOptionDetailsSchema,
  CarrierAndIspTargetingOptionDetailsSchema,
  CategoryAssignedTargetingOptionDetailsSchema,
  CategoryTargetingOptionDetailsSchema,
  ChannelSchema,
  ChannelAssignedTargetingOptionDetailsSchema,
  CmHybridConfigSchema,
  CmTrackingAdSchema,
  CombinedAudienceSchema,
  CombinedAudienceGroupSchema,
  CombinedAudienceTargetingSettingSchema,
  CommonInStreamAttributeSchema,
  ContactInfoSchema,
  ContactInfoListSchema,
  ContentDurationAssignedTargetingOptionDetailsSchema,
  ContentDurationTargetingOptionDetailsSchema,
  ContentGenreAssignedTargetingOptionDetailsSchema,
  ContentGenreTargetingOptionDetailsSchema,
  ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentInstreamPositionTargetingOptionDetailsSchema,
  ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentOutstreamPositionTargetingOptionDetailsSchema,
  ContentStreamTypeAssignedTargetingOptionDetailsSchema,
  ContentStreamTypeTargetingOptionDetailsSchema,
  ConversionCountingConfigSchema,
  CounterEventSchema,
  CreateAssetRequestSchema,
  CreateAssetResponseSchema,
  CreateAssignedTargetingOptionsRequestSchema,
  CreateSdfDownloadTaskRequestSchema,
  CreativeSchema,
  CreativeConfigSchema,
  CustomBiddingAlgorithmSchema,
  CustomBiddingModelDetailsSchema,
  CustomBiddingScriptSchema,
  CustomBiddingScriptRefSchema,
  CustomLabelSchema,
  CustomListSchema,
  CustomListGroupSchema,
  CustomListTargetingSettingSchema,
  DateSchema,
  DateRangeSchema,
  DayAndTimeAssignedTargetingOptionDetailsSchema,
  DeleteAssignedTargetingOptionsRequestSchema,
  DeviceMakeModelAssignedTargetingOptionDetailsSchema,
  DeviceMakeModelTargetingOptionDetailsSchema,
  DeviceTypeAssignedTargetingOptionDetailsSchema,
  DeviceTypeTargetingOptionDetailsSchema,
  DigitalContentLabelAssignedTargetingOptionDetailsSchema,
  DigitalContentLabelTargetingOptionDetailsSchema,
  DimensionsSchema,
  DisplayVideoSourceAdSchema,
  DoubleVerifySchema,
  DoubleVerifyAppStarRatingSchema,
  DoubleVerifyBrandSafetyCategoriesSchema,
  DoubleVerifyDisplayViewabilitySchema,
  DoubleVerifyFraudInvalidTrafficSchema,
  DoubleVerifyVideoViewabilitySchema,
  EmptySchema,
  EnvironmentAssignedTargetingOptionDetailsSchema,
  EnvironmentTargetingOptionDetailsSchema,
  ExchangeAssignedTargetingOptionDetailsSchema,
  ExchangeConfigSchema,
  ExchangeConfigEnabledExchangeSchema,
  ExchangeReviewStatusSchema,
  ExchangeTargetingOptionDetailsSchema,
  ExitEventSchema,
  FirstAndThirdPartyAudienceSchema,
  FirstAndThirdPartyAudienceGroupSchema,
  FirstAndThirdPartyAudienceTargetingSettingSchema,
  FixedBidStrategySchema,
  FloodlightGroupSchema,
  FrequencyCapSchema,
  GenderAssignedTargetingOptionDetailsSchema,
  GenderTargetingOptionDetailsSchema,
  GenerateDefaultLineItemRequestSchema,
  GeoRegionAssignedTargetingOptionDetailsSchema,
  GeoRegionSearchTermsSchema,
  GeoRegionTargetingOptionDetailsSchema,
  GoogleAudienceSchema,
  GoogleAudienceGroupSchema,
  GoogleAudienceTargetingSettingSchema,
  GuaranteedOrderSchema,
  GuaranteedOrderStatusSchema,
  HouseholdIncomeAssignedTargetingOptionDetailsSchema,
  HouseholdIncomeTargetingOptionDetailsSchema,
  IdFilterSchema,
  ImageAssetSchema,
  InStreamAdSchema,
  InsertionOrderSchema,
  InsertionOrderBudgetSchema,
  InsertionOrderBudgetSegmentSchema,
  IntegralAdScienceSchema,
  IntegrationDetailsSchema,
  InventorySourceSchema,
  InventorySourceAccessorsSchema,
  InventorySourceAccessorsAdvertiserAccessorsSchema,
  InventorySourceAccessorsPartnerAccessorSchema,
  InventorySourceAssignedTargetingOptionDetailsSchema,
  InventorySourceDisplayCreativeConfigSchema,
  InventorySourceFilterSchema,
  InventorySourceGroupSchema,
  InventorySourceGroupAssignedTargetingOptionDetailsSchema,
  InventorySourceStatusSchema,
  InventorySourceVideoCreativeConfigSchema,
  InvoiceSchema,
  KeywordAssignedTargetingOptionDetailsSchema,
  LanguageAssignedTargetingOptionDetailsSchema,
  LanguageTargetingOptionDetailsSchema,
  LineItemSchema,
  LineItemAssignedTargetingOptionSchema,
  LineItemBudgetSchema,
  LineItemFlightSchema,
  ListAdvertiserAssignedTargetingOptionsResponseSchema,
  ListAdvertisersResponseSchema,
  ListAssignedInventorySourcesResponseSchema,
  ListAssignedLocationsResponseSchema,
  ListCampaignAssignedTargetingOptionsResponseSchema,
  ListCampaignsResponseSchema,
  ListChannelsResponseSchema,
  ListCombinedAudiencesResponseSchema,
  ListCreativesResponseSchema,
  ListCustomBiddingAlgorithmsResponseSchema,
  ListCustomBiddingScriptsResponseSchema,
  ListCustomListsResponseSchema,
  ListFirstAndThirdPartyAudiencesResponseSchema,
  ListGoogleAudiencesResponseSchema,
  ListGuaranteedOrdersResponseSchema,
  ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  ListInsertionOrdersResponseSchema,
  ListInventorySourceGroupsResponseSchema,
  ListInventorySourcesResponseSchema,
  ListInvoicesResponseSchema,
  ListLineItemAssignedTargetingOptionsResponseSchema,
  ListLineItemsResponseSchema,
  ListLocationListsResponseSchema,
  ListManualTriggersResponseSchema,
  ListNegativeKeywordListsResponseSchema,
  ListNegativeKeywordsResponseSchema,
  ListPartnerAssignedTargetingOptionsResponseSchema,
  ListPartnersResponseSchema,
  ListSitesResponseSchema,
  ListTargetingOptionsResponseSchema,
  ListUsersResponseSchema,
  ListYoutubeAdGroupAdsResponseSchema,
  ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  ListYoutubeAdGroupsResponseSchema,
  LocationListSchema,
  LookbackWindowSchema,
  LookupInvoiceCurrencyResponseSchema,
  ManualTriggerSchema,
  MastheadAdSchema,
  MaximizeSpendBidStrategySchema,
  MeasurementConfigSchema,
  MobileAppSchema,
  MobileDeviceIdListSchema,
  MoneySchema,
  NativeContentPositionAssignedTargetingOptionDetailsSchema,
  NativeContentPositionTargetingOptionDetailsSchema,
  NegativeKeywordSchema,
  NegativeKeywordListSchema,
  NegativeKeywordListAssignedTargetingOptionDetailsSchema,
  NonSkippableAdSchema,
  ObaIconSchema,
  OmidAssignedTargetingOptionDetailsSchema,
  OmidTargetingOptionDetailsSchema,
  OnScreenPositionAssignedTargetingOptionDetailsSchema,
  OnScreenPositionTargetingOptionDetailsSchema,
  OperatingSystemAssignedTargetingOptionDetailsSchema,
  OperatingSystemTargetingOptionDetailsSchema,
  OperationSchema,
  PacingSchema,
  ParentEntityFilterSchema,
  ParentalStatusAssignedTargetingOptionDetailsSchema,
  ParentalStatusTargetingOptionDetailsSchema,
  PartnerSchema,
  PartnerAdServerConfigSchema,
  PartnerCostSchema,
  PartnerDataAccessConfigSchema,
  PartnerGeneralConfigSchema,
  PartnerRevenueModelSchema,
  PerformanceGoalSchema,
  PerformanceGoalBidStrategySchema,
  PoiAssignedTargetingOptionDetailsSchema,
  PoiSearchTermsSchema,
  PoiTargetingOptionDetailsSchema,
  PrismaConfigSchema,
  PrismaCpeCodeSchema,
  ProductFeedDataSchema,
  ProductMatchDimensionSchema,
  ProximityLocationListAssignedTargetingOptionDetailsSchema,
  PublisherReviewStatusSchema,
  RateDetailsSchema,
  RegionalLocationListAssignedTargetingOptionDetailsSchema,
  ReplaceNegativeKeywordsRequestSchema,
  ReplaceNegativeKeywordsResponseSchema,
  ReplaceSitesRequestSchema,
  ReplaceSitesResponseSchema,
  ReviewStatusInfoSchema,
  ScriptErrorSchema,
  SdfConfigSchema,
  SearchTargetingOptionsRequestSchema,
  SearchTargetingOptionsResponseSchema,
  SensitiveCategoryAssignedTargetingOptionDetailsSchema,
  SensitiveCategoryTargetingOptionDetailsSchema,
  SessionPositionAssignedTargetingOptionDetailsSchema,
  SiteSchema,
  StatusSchema,
  SubExchangeAssignedTargetingOptionDetailsSchema,
  SubExchangeTargetingOptionDetailsSchema,
  TargetFrequencySchema,
  TargetingExpansionConfigSchema,
  TargetingOptionSchema,
  ThirdPartyOnlyConfigSchema,
  ThirdPartyUrlSchema,
  ThirdPartyVendorConfigSchema,
  ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
  TimeRangeSchema,
  TimerEventSchema,
  TrackingFloodlightActivityConfigSchema,
  TranscodeSchema,
  UniversalAdIdSchema,
  UrlAssignedTargetingOptionDetailsSchema,
  UserSchema,
  UserRewardedContentAssignedTargetingOptionDetailsSchema,
  UserRewardedContentTargetingOptionDetailsSchema,
  VideoAdSequenceSettingsSchema,
  VideoAdSequenceStepSchema,
  VideoDiscoveryAdSchema,
  VideoPerformanceAdSchema,
  VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
  VideoPlayerSizeTargetingOptionDetailsSchema,
  ViewabilityAssignedTargetingOptionDetailsSchema,
  ViewabilityTargetingOptionDetailsSchema,
  YoutubeAdGroupSchema,
  YoutubeAdGroupAdSchema,
  YoutubeAdGroupAssignedTargetingOptionSchema,
  YoutubeAndPartnersBiddingStrategySchema,
  YoutubeAndPartnersInventorySourceConfigSchema,
  YoutubeAndPartnersSettingsSchema,
  YoutubeAndPartnersThirdPartyMeasurementSettingsSchema,
  YoutubeChannelAssignedTargetingOptionDetailsSchema,
  YoutubeVideoAssignedTargetingOptionDetailsSchema,
  YoutubeVideoDetailsSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ActiveViewVideoViewabilityMetricConfig: ActiveViewVideoViewabilityMetricConfigSchema,
    AdUrl: AdUrlSchema,
    Adloox: AdlooxSchema,
    Advertiser: AdvertiserSchema,
    AdvertiserAdServerConfig: AdvertiserAdServerConfigSchema,
    AdvertiserBillingConfig: AdvertiserBillingConfigSchema,
    AdvertiserCreativeConfig: AdvertiserCreativeConfigSchema,
    AdvertiserDataAccessConfig: AdvertiserDataAccessConfigSchema,
    AdvertiserGeneralConfig: AdvertiserGeneralConfigSchema,
    AdvertiserSdfConfig: AdvertiserSdfConfigSchema,
    AdvertiserTargetingConfig: AdvertiserTargetingConfigSchema,
    AgeRangeAssignedTargetingOptionDetails: AgeRangeAssignedTargetingOptionDetailsSchema,
    AgeRangeTargetingOptionDetails: AgeRangeTargetingOptionDetailsSchema,
    AppAssignedTargetingOptionDetails: AppAssignedTargetingOptionDetailsSchema,
    AppCategoryAssignedTargetingOptionDetails: AppCategoryAssignedTargetingOptionDetailsSchema,
    AppCategoryTargetingOptionDetails: AppCategoryTargetingOptionDetailsSchema,
    Asset: AssetSchema,
    AssetAssociation: AssetAssociationSchema,
    AssignedInventorySource: AssignedInventorySourceSchema,
    AssignedLocation: AssignedLocationSchema,
    AssignedTargetingOption: AssignedTargetingOptionSchema,
    AssignedUserRole: AssignedUserRoleSchema,
    AudienceGroupAssignedTargetingOptionDetails: AudienceGroupAssignedTargetingOptionDetailsSchema,
    AudioAd: AudioAdSchema,
    AudioContentTypeAssignedTargetingOptionDetails:
      AudioContentTypeAssignedTargetingOptionDetailsSchema,
    AudioContentTypeTargetingOptionDetails: AudioContentTypeTargetingOptionDetailsSchema,
    AudioVideoOffset: AudioVideoOffsetSchema,
    AuthorizedSellerStatusAssignedTargetingOptionDetails:
      AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
    AuthorizedSellerStatusTargetingOptionDetails:
      AuthorizedSellerStatusTargetingOptionDetailsSchema,
    BiddingStrategy: BiddingStrategySchema,
    BrowserAssignedTargetingOptionDetails: BrowserAssignedTargetingOptionDetailsSchema,
    BrowserTargetingOptionDetails: BrowserTargetingOptionDetailsSchema,
    BudgetSummary: BudgetSummarySchema,
    BulkEditAssignedInventorySourcesRequest: BulkEditAssignedInventorySourcesRequestSchema,
    BulkEditAssignedInventorySourcesResponse: BulkEditAssignedInventorySourcesResponseSchema,
    BulkEditAssignedLocationsRequest: BulkEditAssignedLocationsRequestSchema,
    BulkEditAssignedLocationsResponse: BulkEditAssignedLocationsResponseSchema,
    BulkEditAssignedTargetingOptionsRequest: BulkEditAssignedTargetingOptionsRequestSchema,
    BulkEditAssignedTargetingOptionsResponse: BulkEditAssignedTargetingOptionsResponseSchema,
    BulkEditNegativeKeywordsRequest: BulkEditNegativeKeywordsRequestSchema,
    BulkEditNegativeKeywordsResponse: BulkEditNegativeKeywordsResponseSchema,
    BulkEditSitesRequest: BulkEditSitesRequestSchema,
    BulkEditSitesResponse: BulkEditSitesResponseSchema,
    BulkListAdGroupAssignedTargetingOptionsResponse:
      BulkListAdGroupAssignedTargetingOptionsResponseSchema,
    BulkListAssignedTargetingOptionsResponse: BulkListAssignedTargetingOptionsResponseSchema,
    BulkUpdateLineItemsRequest: BulkUpdateLineItemsRequestSchema,
    BulkUpdateLineItemsResponse: BulkUpdateLineItemsResponseSchema,
    BumperAd: BumperAdSchema,
    BusinessChainAssignedTargetingOptionDetails: BusinessChainAssignedTargetingOptionDetailsSchema,
    BusinessChainSearchTerms: BusinessChainSearchTermsSchema,
    BusinessChainTargetingOptionDetails: BusinessChainTargetingOptionDetailsSchema,
    Campaign: CampaignSchema,
    CampaignBudget: CampaignBudgetSchema,
    CampaignFlight: CampaignFlightSchema,
    CampaignGoal: CampaignGoalSchema,
    CarrierAndIspAssignedTargetingOptionDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema,
    CarrierAndIspTargetingOptionDetails: CarrierAndIspTargetingOptionDetailsSchema,
    CategoryAssignedTargetingOptionDetails: CategoryAssignedTargetingOptionDetailsSchema,
    CategoryTargetingOptionDetails: CategoryTargetingOptionDetailsSchema,
    Channel: ChannelSchema,
    ChannelAssignedTargetingOptionDetails: ChannelAssignedTargetingOptionDetailsSchema,
    CmHybridConfig: CmHybridConfigSchema,
    CmTrackingAd: CmTrackingAdSchema,
    CombinedAudience: CombinedAudienceSchema,
    CombinedAudienceGroup: CombinedAudienceGroupSchema,
    CombinedAudienceTargetingSetting: CombinedAudienceTargetingSettingSchema,
    CommonInStreamAttribute: CommonInStreamAttributeSchema,
    ContactInfo: ContactInfoSchema,
    ContactInfoList: ContactInfoListSchema,
    ContentDurationAssignedTargetingOptionDetails:
      ContentDurationAssignedTargetingOptionDetailsSchema,
    ContentDurationTargetingOptionDetails: ContentDurationTargetingOptionDetailsSchema,
    ContentGenreAssignedTargetingOptionDetails: ContentGenreAssignedTargetingOptionDetailsSchema,
    ContentGenreTargetingOptionDetails: ContentGenreTargetingOptionDetailsSchema,
    ContentInstreamPositionAssignedTargetingOptionDetails:
      ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
    ContentInstreamPositionTargetingOptionDetails:
      ContentInstreamPositionTargetingOptionDetailsSchema,
    ContentOutstreamPositionAssignedTargetingOptionDetails:
      ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
    ContentOutstreamPositionTargetingOptionDetails:
      ContentOutstreamPositionTargetingOptionDetailsSchema,
    ContentStreamTypeAssignedTargetingOptionDetails:
      ContentStreamTypeAssignedTargetingOptionDetailsSchema,
    ContentStreamTypeTargetingOptionDetails: ContentStreamTypeTargetingOptionDetailsSchema,
    ConversionCountingConfig: ConversionCountingConfigSchema,
    CounterEvent: CounterEventSchema,
    CreateAssetRequest: CreateAssetRequestSchema,
    CreateAssetResponse: CreateAssetResponseSchema,
    CreateAssignedTargetingOptionsRequest: CreateAssignedTargetingOptionsRequestSchema,
    CreateSdfDownloadTaskRequest: CreateSdfDownloadTaskRequestSchema,
    Creative: CreativeSchema,
    CreativeConfig: CreativeConfigSchema,
    CustomBiddingAlgorithm: CustomBiddingAlgorithmSchema,
    CustomBiddingModelDetails: CustomBiddingModelDetailsSchema,
    CustomBiddingScript: CustomBiddingScriptSchema,
    CustomBiddingScriptRef: CustomBiddingScriptRefSchema,
    CustomLabel: CustomLabelSchema,
    CustomList: CustomListSchema,
    CustomListGroup: CustomListGroupSchema,
    CustomListTargetingSetting: CustomListTargetingSettingSchema,
    Date: DateSchema,
    DateRange: DateRangeSchema,
    DayAndTimeAssignedTargetingOptionDetails: DayAndTimeAssignedTargetingOptionDetailsSchema,
    DeleteAssignedTargetingOptionsRequest: DeleteAssignedTargetingOptionsRequestSchema,
    DeviceMakeModelAssignedTargetingOptionDetails:
      DeviceMakeModelAssignedTargetingOptionDetailsSchema,
    DeviceMakeModelTargetingOptionDetails: DeviceMakeModelTargetingOptionDetailsSchema,
    DeviceTypeAssignedTargetingOptionDetails: DeviceTypeAssignedTargetingOptionDetailsSchema,
    DeviceTypeTargetingOptionDetails: DeviceTypeTargetingOptionDetailsSchema,
    DigitalContentLabelAssignedTargetingOptionDetails:
      DigitalContentLabelAssignedTargetingOptionDetailsSchema,
    DigitalContentLabelTargetingOptionDetails: DigitalContentLabelTargetingOptionDetailsSchema,
    Dimensions: DimensionsSchema,
    DisplayVideoSourceAd: DisplayVideoSourceAdSchema,
    DoubleVerify: DoubleVerifySchema,
    DoubleVerifyAppStarRating: DoubleVerifyAppStarRatingSchema,
    DoubleVerifyBrandSafetyCategories: DoubleVerifyBrandSafetyCategoriesSchema,
    DoubleVerifyDisplayViewability: DoubleVerifyDisplayViewabilitySchema,
    DoubleVerifyFraudInvalidTraffic: DoubleVerifyFraudInvalidTrafficSchema,
    DoubleVerifyVideoViewability: DoubleVerifyVideoViewabilitySchema,
    Empty: EmptySchema,
    EnvironmentAssignedTargetingOptionDetails: EnvironmentAssignedTargetingOptionDetailsSchema,
    EnvironmentTargetingOptionDetails: EnvironmentTargetingOptionDetailsSchema,
    ExchangeAssignedTargetingOptionDetails: ExchangeAssignedTargetingOptionDetailsSchema,
    ExchangeConfig: ExchangeConfigSchema,
    ExchangeConfigEnabledExchange: ExchangeConfigEnabledExchangeSchema,
    ExchangeReviewStatus: ExchangeReviewStatusSchema,
    ExchangeTargetingOptionDetails: ExchangeTargetingOptionDetailsSchema,
    ExitEvent: ExitEventSchema,
    FirstAndThirdPartyAudience: FirstAndThirdPartyAudienceSchema,
    FirstAndThirdPartyAudienceGroup: FirstAndThirdPartyAudienceGroupSchema,
    FirstAndThirdPartyAudienceTargetingSetting: FirstAndThirdPartyAudienceTargetingSettingSchema,
    FixedBidStrategy: FixedBidStrategySchema,
    FloodlightGroup: FloodlightGroupSchema,
    FrequencyCap: FrequencyCapSchema,
    GenderAssignedTargetingOptionDetails: GenderAssignedTargetingOptionDetailsSchema,
    GenderTargetingOptionDetails: GenderTargetingOptionDetailsSchema,
    GenerateDefaultLineItemRequest: GenerateDefaultLineItemRequestSchema,
    GeoRegionAssignedTargetingOptionDetails: GeoRegionAssignedTargetingOptionDetailsSchema,
    GeoRegionSearchTerms: GeoRegionSearchTermsSchema,
    GeoRegionTargetingOptionDetails: GeoRegionTargetingOptionDetailsSchema,
    GoogleAudience: GoogleAudienceSchema,
    GoogleAudienceGroup: GoogleAudienceGroupSchema,
    GoogleAudienceTargetingSetting: GoogleAudienceTargetingSettingSchema,
    GuaranteedOrder: GuaranteedOrderSchema,
    GuaranteedOrderStatus: GuaranteedOrderStatusSchema,
    HouseholdIncomeAssignedTargetingOptionDetails:
      HouseholdIncomeAssignedTargetingOptionDetailsSchema,
    HouseholdIncomeTargetingOptionDetails: HouseholdIncomeTargetingOptionDetailsSchema,
    IdFilter: IdFilterSchema,
    ImageAsset: ImageAssetSchema,
    InStreamAd: InStreamAdSchema,
    InsertionOrder: InsertionOrderSchema,
    InsertionOrderBudget: InsertionOrderBudgetSchema,
    InsertionOrderBudgetSegment: InsertionOrderBudgetSegmentSchema,
    IntegralAdScience: IntegralAdScienceSchema,
    IntegrationDetails: IntegrationDetailsSchema,
    InventorySource: InventorySourceSchema,
    InventorySourceAccessors: InventorySourceAccessorsSchema,
    InventorySourceAccessorsAdvertiserAccessors: InventorySourceAccessorsAdvertiserAccessorsSchema,
    InventorySourceAccessorsPartnerAccessor: InventorySourceAccessorsPartnerAccessorSchema,
    InventorySourceAssignedTargetingOptionDetails:
      InventorySourceAssignedTargetingOptionDetailsSchema,
    InventorySourceDisplayCreativeConfig: InventorySourceDisplayCreativeConfigSchema,
    InventorySourceFilter: InventorySourceFilterSchema,
    InventorySourceGroup: InventorySourceGroupSchema,
    InventorySourceGroupAssignedTargetingOptionDetails:
      InventorySourceGroupAssignedTargetingOptionDetailsSchema,
    InventorySourceStatus: InventorySourceStatusSchema,
    InventorySourceVideoCreativeConfig: InventorySourceVideoCreativeConfigSchema,
    Invoice: InvoiceSchema,
    KeywordAssignedTargetingOptionDetails: KeywordAssignedTargetingOptionDetailsSchema,
    LanguageAssignedTargetingOptionDetails: LanguageAssignedTargetingOptionDetailsSchema,
    LanguageTargetingOptionDetails: LanguageTargetingOptionDetailsSchema,
    LineItem: LineItemSchema,
    LineItemAssignedTargetingOption: LineItemAssignedTargetingOptionSchema,
    LineItemBudget: LineItemBudgetSchema,
    LineItemFlight: LineItemFlightSchema,
    ListAdvertiserAssignedTargetingOptionsResponse:
      ListAdvertiserAssignedTargetingOptionsResponseSchema,
    ListAdvertisersResponse: ListAdvertisersResponseSchema,
    ListAssignedInventorySourcesResponse: ListAssignedInventorySourcesResponseSchema,
    ListAssignedLocationsResponse: ListAssignedLocationsResponseSchema,
    ListCampaignAssignedTargetingOptionsResponse:
      ListCampaignAssignedTargetingOptionsResponseSchema,
    ListCampaignsResponse: ListCampaignsResponseSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    ListCombinedAudiencesResponse: ListCombinedAudiencesResponseSchema,
    ListCreativesResponse: ListCreativesResponseSchema,
    ListCustomBiddingAlgorithmsResponse: ListCustomBiddingAlgorithmsResponseSchema,
    ListCustomBiddingScriptsResponse: ListCustomBiddingScriptsResponseSchema,
    ListCustomListsResponse: ListCustomListsResponseSchema,
    ListFirstAndThirdPartyAudiencesResponse: ListFirstAndThirdPartyAudiencesResponseSchema,
    ListGoogleAudiencesResponse: ListGoogleAudiencesResponseSchema,
    ListGuaranteedOrdersResponse: ListGuaranteedOrdersResponseSchema,
    ListInsertionOrderAssignedTargetingOptionsResponse:
      ListInsertionOrderAssignedTargetingOptionsResponseSchema,
    ListInsertionOrdersResponse: ListInsertionOrdersResponseSchema,
    ListInventorySourceGroupsResponse: ListInventorySourceGroupsResponseSchema,
    ListInventorySourcesResponse: ListInventorySourcesResponseSchema,
    ListInvoicesResponse: ListInvoicesResponseSchema,
    ListLineItemAssignedTargetingOptionsResponse:
      ListLineItemAssignedTargetingOptionsResponseSchema,
    ListLineItemsResponse: ListLineItemsResponseSchema,
    ListLocationListsResponse: ListLocationListsResponseSchema,
    ListManualTriggersResponse: ListManualTriggersResponseSchema,
    ListNegativeKeywordListsResponse: ListNegativeKeywordListsResponseSchema,
    ListNegativeKeywordsResponse: ListNegativeKeywordsResponseSchema,
    ListPartnerAssignedTargetingOptionsResponse: ListPartnerAssignedTargetingOptionsResponseSchema,
    ListPartnersResponse: ListPartnersResponseSchema,
    ListSitesResponse: ListSitesResponseSchema,
    ListTargetingOptionsResponse: ListTargetingOptionsResponseSchema,
    ListUsersResponse: ListUsersResponseSchema,
    ListYoutubeAdGroupAdsResponse: ListYoutubeAdGroupAdsResponseSchema,
    ListYoutubeAdGroupAssignedTargetingOptionsResponse:
      ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
    ListYoutubeAdGroupsResponse: ListYoutubeAdGroupsResponseSchema,
    LocationList: LocationListSchema,
    LookbackWindow: LookbackWindowSchema,
    LookupInvoiceCurrencyResponse: LookupInvoiceCurrencyResponseSchema,
    ManualTrigger: ManualTriggerSchema,
    MastheadAd: MastheadAdSchema,
    MaximizeSpendBidStrategy: MaximizeSpendBidStrategySchema,
    MeasurementConfig: MeasurementConfigSchema,
    MobileApp: MobileAppSchema,
    MobileDeviceIdList: MobileDeviceIdListSchema,
    Money: MoneySchema,
    NativeContentPositionAssignedTargetingOptionDetails:
      NativeContentPositionAssignedTargetingOptionDetailsSchema,
    NativeContentPositionTargetingOptionDetails: NativeContentPositionTargetingOptionDetailsSchema,
    NegativeKeyword: NegativeKeywordSchema,
    NegativeKeywordList: NegativeKeywordListSchema,
    NegativeKeywordListAssignedTargetingOptionDetails:
      NegativeKeywordListAssignedTargetingOptionDetailsSchema,
    NonSkippableAd: NonSkippableAdSchema,
    ObaIcon: ObaIconSchema,
    OmidAssignedTargetingOptionDetails: OmidAssignedTargetingOptionDetailsSchema,
    OmidTargetingOptionDetails: OmidTargetingOptionDetailsSchema,
    OnScreenPositionAssignedTargetingOptionDetails:
      OnScreenPositionAssignedTargetingOptionDetailsSchema,
    OnScreenPositionTargetingOptionDetails: OnScreenPositionTargetingOptionDetailsSchema,
    OperatingSystemAssignedTargetingOptionDetails:
      OperatingSystemAssignedTargetingOptionDetailsSchema,
    OperatingSystemTargetingOptionDetails: OperatingSystemTargetingOptionDetailsSchema,
    Operation: OperationSchema,
    Pacing: PacingSchema,
    ParentEntityFilter: ParentEntityFilterSchema,
    ParentalStatusAssignedTargetingOptionDetails:
      ParentalStatusAssignedTargetingOptionDetailsSchema,
    ParentalStatusTargetingOptionDetails: ParentalStatusTargetingOptionDetailsSchema,
    Partner: PartnerSchema,
    PartnerAdServerConfig: PartnerAdServerConfigSchema,
    PartnerCost: PartnerCostSchema,
    PartnerDataAccessConfig: PartnerDataAccessConfigSchema,
    PartnerGeneralConfig: PartnerGeneralConfigSchema,
    PartnerRevenueModel: PartnerRevenueModelSchema,
    PerformanceGoal: PerformanceGoalSchema,
    PerformanceGoalBidStrategy: PerformanceGoalBidStrategySchema,
    PoiAssignedTargetingOptionDetails: PoiAssignedTargetingOptionDetailsSchema,
    PoiSearchTerms: PoiSearchTermsSchema,
    PoiTargetingOptionDetails: PoiTargetingOptionDetailsSchema,
    PrismaConfig: PrismaConfigSchema,
    PrismaCpeCode: PrismaCpeCodeSchema,
    ProductFeedData: ProductFeedDataSchema,
    ProductMatchDimension: ProductMatchDimensionSchema,
    ProximityLocationListAssignedTargetingOptionDetails:
      ProximityLocationListAssignedTargetingOptionDetailsSchema,
    PublisherReviewStatus: PublisherReviewStatusSchema,
    RateDetails: RateDetailsSchema,
    RegionalLocationListAssignedTargetingOptionDetails:
      RegionalLocationListAssignedTargetingOptionDetailsSchema,
    ReplaceNegativeKeywordsRequest: ReplaceNegativeKeywordsRequestSchema,
    ReplaceNegativeKeywordsResponse: ReplaceNegativeKeywordsResponseSchema,
    ReplaceSitesRequest: ReplaceSitesRequestSchema,
    ReplaceSitesResponse: ReplaceSitesResponseSchema,
    ReviewStatusInfo: ReviewStatusInfoSchema,
    ScriptError: ScriptErrorSchema,
    SdfConfig: SdfConfigSchema,
    SearchTargetingOptionsRequest: SearchTargetingOptionsRequestSchema,
    SearchTargetingOptionsResponse: SearchTargetingOptionsResponseSchema,
    SensitiveCategoryAssignedTargetingOptionDetails:
      SensitiveCategoryAssignedTargetingOptionDetailsSchema,
    SensitiveCategoryTargetingOptionDetails: SensitiveCategoryTargetingOptionDetailsSchema,
    SessionPositionAssignedTargetingOptionDetails:
      SessionPositionAssignedTargetingOptionDetailsSchema,
    Site: SiteSchema,
    Status: StatusSchema,
    SubExchangeAssignedTargetingOptionDetails: SubExchangeAssignedTargetingOptionDetailsSchema,
    SubExchangeTargetingOptionDetails: SubExchangeTargetingOptionDetailsSchema,
    TargetFrequency: TargetFrequencySchema,
    TargetingExpansionConfig: TargetingExpansionConfigSchema,
    TargetingOption: TargetingOptionSchema,
    ThirdPartyOnlyConfig: ThirdPartyOnlyConfigSchema,
    ThirdPartyUrl: ThirdPartyUrlSchema,
    ThirdPartyVendorConfig: ThirdPartyVendorConfigSchema,
    ThirdPartyVerifierAssignedTargetingOptionDetails:
      ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
    TimeRange: TimeRangeSchema,
    TimerEvent: TimerEventSchema,
    TrackingFloodlightActivityConfig: TrackingFloodlightActivityConfigSchema,
    Transcode: TranscodeSchema,
    UniversalAdId: UniversalAdIdSchema,
    UrlAssignedTargetingOptionDetails: UrlAssignedTargetingOptionDetailsSchema,
    User: UserSchema,
    UserRewardedContentAssignedTargetingOptionDetails:
      UserRewardedContentAssignedTargetingOptionDetailsSchema,
    UserRewardedContentTargetingOptionDetails: UserRewardedContentTargetingOptionDetailsSchema,
    VideoAdSequenceSettings: VideoAdSequenceSettingsSchema,
    VideoAdSequenceStep: VideoAdSequenceStepSchema,
    VideoDiscoveryAd: VideoDiscoveryAdSchema,
    VideoPerformanceAd: VideoPerformanceAdSchema,
    VideoPlayerSizeAssignedTargetingOptionDetails:
      VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
    VideoPlayerSizeTargetingOptionDetails: VideoPlayerSizeTargetingOptionDetailsSchema,
    ViewabilityAssignedTargetingOptionDetails: ViewabilityAssignedTargetingOptionDetailsSchema,
    ViewabilityTargetingOptionDetails: ViewabilityTargetingOptionDetailsSchema,
    YoutubeAdGroup: YoutubeAdGroupSchema,
    YoutubeAdGroupAd: YoutubeAdGroupAdSchema,
    YoutubeAdGroupAssignedTargetingOption: YoutubeAdGroupAssignedTargetingOptionSchema,
    YoutubeAndPartnersBiddingStrategy: YoutubeAndPartnersBiddingStrategySchema,
    YoutubeAndPartnersInventorySourceConfig: YoutubeAndPartnersInventorySourceConfigSchema,
    YoutubeAndPartnersSettings: YoutubeAndPartnersSettingsSchema,
    YoutubeAndPartnersThirdPartyMeasurementSettings:
      YoutubeAndPartnersThirdPartyMeasurementSettingsSchema,
    YoutubeChannelAssignedTargetingOptionDetails:
      YoutubeChannelAssignedTargetingOptionDetailsSchema,
    YoutubeVideoAssignedTargetingOptionDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema,
    YoutubeVideoDetails: YoutubeVideoDetailsSchema,
  })
  .get('/v2/advertisers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoAdvertisersListQuery,
    response: { 200: 'ListAdvertisersResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists advertisers that are accessible to the current user. The order is defined by the order_by parameter. A single partner_id is required. Cross-partner listing is not supported.',
      operationId: 'displayvideo.advertisers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoAdvertisersCreateQuery,
    body: 'Advertiser',
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description:
        'Creates a new advertiser. Returns the newly created advertiser if successful. This method can take up to 180 seconds to complete.',
      operationId: 'displayvideo.advertisers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersGetParams,
    query: V2Model.displayvideoAdvertisersGetQuery,
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets an advertiser.',
      operationId: 'displayvideo.advertisers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete('/v2/advertisers/:advertiserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersDeleteParams,
    query: V2Model.displayvideoAdvertisersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['advertisers'],
      description:
        'Deletes an advertiser. Deleting an advertiser will delete all of its child resources, for example, campaigns, insertion orders and line items. A deleted advertiser cannot be recovered.',
      operationId: 'displayvideo.advertisers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/advertisers/:advertiserId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersPatchParams,
    query: V2Model.displayvideoAdvertisersPatchQuery,
    body: 'Advertiser',
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates an existing advertiser. Returns the updated advertiser if successful.',
      operationId: 'displayvideo.advertisers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/assets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersAssetsUploadParams,
    query: V2Model.displayvideoAdvertisersAssetsUploadQuery,
    body: 'CreateAssetRequest',
    response: { 200: 'CreateAssetResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Uploads an asset. Returns the ID of the newly uploaded asset if successful. The asset file size should be no more than 10 MB for images, 200 MB for ZIP files, and 1 GB for videos. Must be used within the [multipart media upload process](/display-video/api/guides/how-tos/upload#multipart). Examples using provided client libraries can be found in our [Creating Creatives guide](/display-video/api/guides/creating-creatives/overview#upload_an_asset).',
      operationId: 'displayvideo.advertisers.assets.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/campaigns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCampaignsListParams,
    query: V2Model.displayvideoAdvertisersCampaignsListQuery,
    response: { 200: 'ListCampaignsResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists campaigns in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, campaigns with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.campaigns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/campaigns', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCampaignsCreateParams,
    query: V2Model.displayvideoAdvertisersCampaignsCreateQuery,
    body: 'Campaign',
    response: { 200: 'Campaign' },
    detail: {
      tags: ['advertisers'],
      description: 'Creates a new campaign. Returns the newly created campaign if successful.',
      operationId: 'displayvideo.advertisers.campaigns.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/campaigns/:campaignId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCampaignsGetParams,
    query: V2Model.displayvideoAdvertisersCampaignsGetQuery,
    response: { 200: 'Campaign' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets a campaign.',
      operationId: 'displayvideo.advertisers.campaigns.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .delete('/v2/advertisers/:advertiserId/campaigns/:campaignId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCampaignsDeleteParams,
    query: V2Model.displayvideoAdvertisersCampaignsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['advertisers'],
      description:
        'Permanently deletes a campaign. A deleted campaign cannot be recovered. The campaign should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      operationId: 'displayvideo.advertisers.campaigns.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .patch('/v2/advertisers/:advertiserId/campaigns/:campaignId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCampaignsPatchParams,
    query: V2Model.displayvideoAdvertisersCampaignsPatchQuery,
    body: 'Campaign',
    response: { 200: 'Campaign' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates an existing campaign. Returns the updated campaign if successful.',
      operationId: 'displayvideo.advertisers.campaigns.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersCampaignsTargetingTypesAssignedTargetingOptionsListParams,
      query:
        V2Model.displayvideoAdvertisersCampaignsTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListCampaignAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Lists the targeting options assigned to a campaign for a specified targeting type.',
        operationId:
          'displayvideo.advertisers.campaigns.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersCampaignsTargetingTypesAssignedTargetingOptionsGetParams,
      query: V2Model.displayvideoAdvertisersCampaignsTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to a campaign.',
        operationId:
          'displayvideo.advertisers.campaigns.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersChannelsListParams,
    query: V2Model.displayvideoAdvertisersChannelsListQuery,
    response: { 200: 'ListChannelsResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists channels for a partner or advertiser.',
      operationId: 'displayvideo.advertisers.channels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/channels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersChannelsCreateParams,
    query: V2Model.displayvideoAdvertisersChannelsCreateQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['advertisers'],
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      operationId: 'displayvideo.advertisers.channels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/advertisers/:advertiserId/channels/:channelId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersChannelsPatchParams,
    query: V2Model.displayvideoAdvertisersChannelsPatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates a channel. Returns the updated channel if successful.',
      operationId: 'displayvideo.advertisers.channels.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/channels/:channelId/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersChannelsSitesListParams,
    query: V2Model.displayvideoAdvertisersChannelsSitesListQuery,
    response: { 200: 'ListSitesResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists sites in a channel.',
      operationId: 'displayvideo.advertisers.channels.sites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites/:urlOrAppId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersChannelsSitesDeleteParams,
      query: V2Model.displayvideoAdvertisersChannelsSitesDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description: 'Deletes a site from a channel.',
        operationId: 'displayvideo.advertisers.channels.sites.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:bulkEdit',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersChannelsSitesBulkEditParams,
      query: V2Model.displayvideoAdvertisersChannelsSitesBulkEditQuery,
      body: 'BulkEditSitesRequest',
      response: { 200: 'BulkEditSitesResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
        operationId: 'displayvideo.advertisers.channels.sites.bulkEdit',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:replace',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersChannelsSitesReplaceParams,
      query: V2Model.displayvideoAdvertisersChannelsSitesReplaceQuery,
      body: 'ReplaceSitesRequest',
      response: { 200: 'ReplaceSitesResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
        operationId: 'displayvideo.advertisers.channels.sites.replace',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/creatives', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCreativesListParams,
    query: V2Model.displayvideoAdvertisersCreativesListQuery,
    response: { 200: 'ListCreativesResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists creatives in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, creatives with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.creatives.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/creatives', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCreativesCreateParams,
    query: V2Model.displayvideoAdvertisersCreativesCreateQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['advertisers'],
      description: 'Creates a new creative. Returns the newly created creative if successful.',
      operationId: 'displayvideo.advertisers.creatives.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/creatives/:creativeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCreativesGetParams,
    query: V2Model.displayvideoAdvertisersCreativesGetQuery,
    response: { 200: 'Creative' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets a creative.',
      operationId: 'displayvideo.advertisers.creatives.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete('/v2/advertisers/:advertiserId/creatives/:creativeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCreativesDeleteParams,
    query: V2Model.displayvideoAdvertisersCreativesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['advertisers'],
      description:
        'Deletes a creative. Returns error code `NOT_FOUND` if the creative does not exist. The creative should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, before it can be deleted.',
      operationId: 'displayvideo.advertisers.creatives.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/advertisers/:advertiserId/creatives/:creativeId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersCreativesPatchParams,
    query: V2Model.displayvideoAdvertisersCreativesPatchQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates an existing creative. Returns the updated creative if successful.',
      operationId: 'displayvideo.advertisers.creatives.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/insertionOrders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersInsertionOrdersListParams,
    query: V2Model.displayvideoAdvertisersInsertionOrdersListQuery,
    response: { 200: 'ListInsertionOrdersResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists insertion orders in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, insertion orders with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.insertionOrders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/insertionOrders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersInsertionOrdersCreateParams,
    query: V2Model.displayvideoAdvertisersInsertionOrdersCreateQuery,
    body: 'InsertionOrder',
    response: { 200: 'InsertionOrder' },
    detail: {
      tags: ['advertisers'],
      description:
        'Creates a new insertion order. Returns the newly created insertion order if successful.',
      operationId: 'displayvideo.advertisers.insertionOrders.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersInsertionOrdersGetParams,
      query: V2Model.displayvideoAdvertisersInsertionOrdersGetQuery,
      response: { 200: 'InsertionOrder' },
      detail: {
        tags: ['advertisers'],
        description:
          'Gets an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist.',
        operationId: 'displayvideo.advertisers.insertionOrders.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersInsertionOrdersDeleteParams,
      query: V2Model.displayvideoAdvertisersInsertionOrdersDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description:
          'Deletes an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist. The insertion order should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
        operationId: 'displayvideo.advertisers.insertionOrders.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .patch(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersInsertionOrdersPatchParams,
      query: V2Model.displayvideoAdvertisersInsertionOrdersPatchQuery,
      body: 'InsertionOrder',
      response: { 200: 'InsertionOrder' },
      detail: {
        tags: ['advertisers'],
        description:
          'Updates an existing insertion order. Returns the updated insertion order if successful.',
        operationId: 'displayvideo.advertisers.insertionOrders.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsListParams,
      query:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListInsertionOrderAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description: 'Lists the targeting options assigned to an insertion order.',
        operationId:
          'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsCreateParams,
      query:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsCreateQuery,
      body: 'AssignedTargetingOption',
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description:
          'Assigns a targeting option to an insertion order. Returns the assigned targeting option if successful. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
        operationId:
          'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsGetParams,
      query:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to an insertion order.',
        operationId:
          'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsDeleteParams,
      query:
        V2Model.displayvideoAdvertisersInsertionOrdersTargetingTypesAssignedTargetingOptionsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description:
          'Deletes an assigned targeting option from an insertion order. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
        operationId:
          'displayvideo.advertisers.insertionOrders.targetingTypes.assignedTargetingOptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersInvoicesListParams,
    query: V2Model.displayvideoAdvertisersInvoicesListQuery,
    response: { 200: 'ListInvoicesResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists invoices posted for an advertiser in a given month. Invoices generated by billing profiles with a "Partner" invoice level are not retrievable through this method.',
      operationId: 'displayvideo.advertisers.invoices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/invoices:lookupInvoiceCurrency', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersInvoicesLookupInvoiceCurrencyParams,
    query: V2Model.displayvideoAdvertisersInvoicesLookupInvoiceCurrencyQuery,
    response: { 200: 'LookupInvoiceCurrencyResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Retrieves the invoice currency used by an advertiser in a given month.',
      operationId: 'displayvideo.advertisers.invoices.lookupInvoiceCurrency',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-mediaplanning'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/lineItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsListParams,
    query: V2Model.displayvideoAdvertisersLineItemsListQuery,
    response: { 200: 'ListLineItemsResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists line items in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, line items with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.advertisers.lineItems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/lineItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsCreateParams,
    query: V2Model.displayvideoAdvertisersLineItemsCreateQuery,
    body: 'LineItem',
    response: { 200: 'LineItem' },
    detail: {
      tags: ['advertisers'],
      description: 'Creates a new line item. Returns the newly created line item if successful.',
      operationId: 'displayvideo.advertisers.lineItems.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/lineItems/:lineItemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsGetParams,
    query: V2Model.displayvideoAdvertisersLineItemsGetQuery,
    response: { 200: 'LineItem' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets a line item.',
      operationId: 'displayvideo.advertisers.lineItems.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete('/v2/advertisers/:advertiserId/lineItems/:lineItemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsDeleteParams,
    query: V2Model.displayvideoAdvertisersLineItemsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['advertisers'],
      description:
        'Deletes a line item. Returns error code `NOT_FOUND` if the line item does not exist. The line item should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      operationId: 'displayvideo.advertisers.lineItems.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/advertisers/:advertiserId/lineItems/:lineItemId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsPatchParams,
    query: V2Model.displayvideoAdvertisersLineItemsPatchQuery,
    body: 'LineItem',
    response: { 200: 'LineItem' },
    detail: {
      tags: ['advertisers'],
      description:
        'Updates an existing line item. Returns the updated line item if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdateLineItems * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      operationId: 'displayvideo.advertisers.lineItems.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsListParams,
      query:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListLineItemAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description: 'Lists the targeting options assigned to a line item.',
        operationId:
          'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsCreateParams,
      query:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsCreateQuery,
      body: 'AssignedTargetingOption',
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description:
          'Assigns a targeting option to a line item. Returns the assigned targeting option if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * DeleteLineItemAssignedTargetingOption',
        operationId:
          'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsGetParams,
      query: V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to a line item.',
        operationId:
          'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsDeleteParams,
      query:
        V2Model.displayvideoAdvertisersLineItemsTargetingTypesAssignedTargetingOptionsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description:
          'Deletes an assigned targeting option from a line item. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption',
        operationId:
          'displayvideo.advertisers.lineItems.targetingTypes.assignedTargetingOptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkEditAssignedTargetingOptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLineItemsBulkEditAssignedTargetingOptionsParams,
      query: V2Model.displayvideoAdvertisersLineItemsBulkEditAssignedTargetingOptionsQuery,
      body: 'BulkEditAssignedTargetingOptionsRequest',
      response: { 200: 'BulkEditAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Bulk edits targeting options under multiple line items. The operation will delete the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.delete_requests and then create the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.create_requests. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
        operationId: 'displayvideo.advertisers.lineItems.bulkEditAssignedTargetingOptions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems:bulkListAssignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLineItemsBulkListAssignedTargetingOptionsParams,
      query: V2Model.displayvideoAdvertisersLineItemsBulkListAssignedTargetingOptionsQuery,
      response: { 200: 'BulkListAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Lists assigned targeting options for multiple line items across targeting types.',
        operationId: 'displayvideo.advertisers.lineItems.bulkListAssignedTargetingOptions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post('/v2/advertisers/:advertiserId/lineItems:bulkUpdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLineItemsBulkUpdateParams,
    query: V2Model.displayvideoAdvertisersLineItemsBulkUpdateQuery,
    body: 'BulkUpdateLineItemsRequest',
    response: { 200: 'BulkUpdateLineItemsResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Updates multiple line items. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      operationId: 'displayvideo.advertisers.lineItems.bulkUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post(
    '/v2/advertisers/:advertiserId/lineItems:generateDefault',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLineItemsGenerateDefaultParams,
      query: V2Model.displayvideoAdvertisersLineItemsGenerateDefaultQuery,
      body: 'GenerateDefaultLineItemRequest',
      response: { 200: 'LineItem' },
      detail: {
        tags: ['advertisers'],
        description:
          "Creates a new line item with settings (including targeting) inherited from the insertion order and an `ENTITY_STATUS_DRAFT` entity_status. Returns the newly created line item if successful. There are default values based on the three fields: * The insertion order's insertion_order_type * The insertion order's automation_type * The given line_item_type",
        operationId: 'displayvideo.advertisers.lineItems.generateDefault',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/locationLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLocationListsListParams,
    query: V2Model.displayvideoAdvertisersLocationListsListQuery,
    response: { 200: 'ListLocationListsResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists location lists based on a given advertiser id.',
      operationId: 'displayvideo.advertisers.locationLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/locationLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersLocationListsCreateParams,
    query: V2Model.displayvideoAdvertisersLocationListsCreateQuery,
    body: 'LocationList',
    response: { 200: 'LocationList' },
    detail: {
      tags: ['advertisers'],
      description:
        'Creates a new location list. Returns the newly created location list if successful.',
      operationId: 'displayvideo.advertisers.locationLists.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLocationListsPatchParams,
      query: V2Model.displayvideoAdvertisersLocationListsPatchQuery,
      body: 'LocationList',
      response: { 200: 'LocationList' },
      detail: {
        tags: ['advertisers'],
        description: 'Updates a location list. Returns the updated location list if successful.',
        operationId: 'displayvideo.advertisers.locationLists.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsListParams,
      query: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsListQuery,
      response: { 200: 'ListAssignedLocationsResponse' },
      detail: {
        tags: ['advertisers'],
        description: 'Lists locations assigned to a location list.',
        operationId: 'displayvideo.advertisers.locationLists.assignedLocations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsCreateParams,
      query: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsCreateQuery,
      body: 'AssignedLocation',
      response: { 200: 'AssignedLocation' },
      detail: {
        tags: ['advertisers'],
        description: 'Creates an assignment between a location and a location list.',
        operationId: 'displayvideo.advertisers.locationLists.assignedLocations.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations/:assignedLocationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsDeleteParams,
      query: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description: 'Deletes the assignment between a location and a location list.',
        operationId: 'displayvideo.advertisers.locationLists.assignedLocations.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations:bulkEdit',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsBulkEditParams,
      query: V2Model.displayvideoAdvertisersLocationListsAssignedLocationsBulkEditQuery,
      body: 'BulkEditAssignedLocationsRequest',
      response: { 200: 'BulkEditAssignedLocationsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Bulk edits multiple assignments between locations and a single location list. The operation will delete the assigned locations provided in BulkEditAssignedLocationsRequest.deleted_assigned_locations and then create the assigned locations provided in BulkEditAssignedLocationsRequest.created_assigned_locations.',
        operationId: 'displayvideo.advertisers.locationLists.assignedLocations.bulkEdit',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/manualTriggers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersManualTriggersListParams,
    query: V2Model.displayvideoAdvertisersManualTriggersListQuery,
    response: { 200: 'ListManualTriggersResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Lists manual triggers that are accessible to the current user for a given advertiser ID. The order is defined by the order_by parameter. A single advertiser_id is required.',
      operationId: 'displayvideo.advertisers.manualTriggers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/manualTriggers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersManualTriggersCreateParams,
    query: V2Model.displayvideoAdvertisersManualTriggersCreateQuery,
    body: 'ManualTrigger',
    response: { 200: 'ManualTrigger' },
    detail: {
      tags: ['advertisers'],
      description:
        'Creates a new manual trigger. Returns the newly created manual trigger if successful.',
      operationId: 'displayvideo.advertisers.manualTriggers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/advertisers/:advertiserId/manualTriggers/:triggerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersManualTriggersGetParams,
    query: V2Model.displayvideoAdvertisersManualTriggersGetQuery,
    response: { 200: 'ManualTrigger' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets a manual trigger.',
      operationId: 'displayvideo.advertisers.manualTriggers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersManualTriggersPatchParams,
      query: V2Model.displayvideoAdvertisersManualTriggersPatchQuery,
      body: 'ManualTrigger',
      response: { 200: 'ManualTrigger' },
      detail: {
        tags: ['advertisers'],
        description: 'Updates a manual trigger. Returns the updated manual trigger if successful.',
        operationId: 'displayvideo.advertisers.manualTriggers.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/negativeKeywordLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersNegativeKeywordListsListParams,
    query: V2Model.displayvideoAdvertisersNegativeKeywordListsListQuery,
    response: { 200: 'ListNegativeKeywordListsResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists negative keyword lists based on a given advertiser id.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/advertisers/:advertiserId/negativeKeywordLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersNegativeKeywordListsCreateParams,
    query: V2Model.displayvideoAdvertisersNegativeKeywordListsCreateQuery,
    body: 'NegativeKeywordList',
    response: { 200: 'NegativeKeywordList' },
    detail: {
      tags: ['advertisers'],
      description:
        'Creates a new negative keyword list. Returns the newly created negative keyword list if successful.',
      operationId: 'displayvideo.advertisers.negativeKeywordLists.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersNegativeKeywordListsPatchParams,
      query: V2Model.displayvideoAdvertisersNegativeKeywordListsPatchQuery,
      body: 'NegativeKeywordList',
      response: { 200: 'NegativeKeywordList' },
      detail: {
        tags: ['advertisers'],
        description:
          'Updates a negative keyword list. Returns the updated negative keyword list if successful.',
        operationId: 'displayvideo.advertisers.negativeKeywordLists.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsListParams,
      query: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsListQuery,
      response: { 200: 'ListNegativeKeywordsResponse' },
      detail: {
        tags: ['advertisers'],
        description: 'Lists negative keywords in a negative keyword list.',
        operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords/:keywordValue',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsDeleteParams,
      query: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description: 'Deletes a negative keyword from a negative keyword list.',
        operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:bulkEdit',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsBulkEditParams,
      query: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsBulkEditQuery,
      body: 'BulkEditNegativeKeywordsRequest',
      response: { 200: 'BulkEditNegativeKeywordsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Bulk edits negative keywords in a single negative keyword list. The operation will delete the negative keywords provided in BulkEditNegativeKeywordsRequest.deleted_negative_keywords and then create the negative keywords provided in BulkEditNegativeKeywordsRequest.created_negative_keywords. This operation is guaranteed to be atomic and will never result in a partial success or partial failure.',
        operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.bulkEdit',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:replace',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsReplaceParams,
      query: V2Model.displayvideoAdvertisersNegativeKeywordListsNegativeKeywordsReplaceQuery,
      body: 'ReplaceNegativeKeywordsRequest',
      response: { 200: 'ReplaceNegativeKeywordsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Replaces all negative keywords in a single negative keyword list. The operation will replace the keywords in a negative keyword list with keywords provided in ReplaceNegativeKeywordsRequest.new_negative_keywords.',
        operationId: 'displayvideo.advertisers.negativeKeywordLists.negativeKeywords.replace',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsListParams,
      query: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListAdvertiserAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description: 'Lists the targeting options assigned to an advertiser.',
        operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsCreateParams,
      query: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsCreateQuery,
      body: 'AssignedTargetingOption',
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description:
          'Assigns a targeting option to an advertiser. Returns the assigned targeting option if successful.',
        operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsGetParams,
      query: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to an advertiser.',
        operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsDeleteParams,
      query: V2Model.displayvideoAdvertisersTargetingTypesAssignedTargetingOptionsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['advertisers'],
        description: 'Deletes an assigned targeting option from an advertiser.',
        operationId: 'displayvideo.advertisers.targetingTypes.assignedTargetingOptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/youtubeAdGroupAds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersYoutubeAdGroupAdsListParams,
    query: V2Model.displayvideoAdvertisersYoutubeAdGroupAdsListQuery,
    response: { 200: 'ListYoutubeAdGroupAdsResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists YouTube ad group ads.',
      operationId: 'displayvideo.advertisers.youtubeAdGroupAds.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds/:youtubeAdGroupAdId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersYoutubeAdGroupAdsGetParams,
      query: V2Model.displayvideoAdvertisersYoutubeAdGroupAdsGetQuery,
      response: { 200: 'YoutubeAdGroupAd' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a YouTube ad group ad.',
        operationId: 'displayvideo.advertisers.youtubeAdGroupAds.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/advertisers/:advertiserId/youtubeAdGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoAdvertisersYoutubeAdGroupsListParams,
    query: V2Model.displayvideoAdvertisersYoutubeAdGroupsListQuery,
    response: { 200: 'ListYoutubeAdGroupsResponse' },
    detail: {
      tags: ['advertisers'],
      description: 'Lists YouTube ad groups.',
      operationId: 'displayvideo.advertisers.youtubeAdGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoAdvertisersYoutubeAdGroupsGetParams,
      query: V2Model.displayvideoAdvertisersYoutubeAdGroupsGetQuery,
      response: { 200: 'YoutubeAdGroup' },
      detail: {
        tags: ['advertisers'],
        description: 'Gets a YouTube ad group.',
        operationId: 'displayvideo.advertisers.youtubeAdGroups.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsTargetingTypesAssignedTargetingOptionsListParams,
      query:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListYoutubeAdGroupAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Lists the targeting options assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
        operationId:
          'displayvideo.advertisers.youtubeAdGroups.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsTargetingTypesAssignedTargetingOptionsGetParams,
      query:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['advertisers'],
        description:
          'Gets a single targeting option assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
        operationId:
          'displayvideo.advertisers.youtubeAdGroups.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsParams,
      query:
        V2Model.displayvideoAdvertisersYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQuery,
      response: { 200: 'BulkListAdGroupAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['advertisers'],
        description:
          'Lists assigned targeting options for multiple YouTube ad groups across targeting types. Inherieted assigned targeting options are not included.',
        operationId:
          'displayvideo.advertisers.youtubeAdGroups.bulkListAdGroupAssignedTargetingOptions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/combinedAudiences', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoCombinedAudiencesListQuery,
    response: { 200: 'ListCombinedAudiencesResponse' },
    detail: {
      tags: ['combinedAudiences'],
      description: 'Lists combined audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.combinedAudiences.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/combinedAudiences/:combinedAudienceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoCombinedAudiencesGetParams,
    query: V2Model.displayvideoCombinedAudiencesGetQuery,
    response: { 200: 'CombinedAudience' },
    detail: {
      tags: ['combinedAudiences'],
      description: 'Gets a combined audience.',
      operationId: 'displayvideo.combinedAudiences.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/customBiddingAlgorithms', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoCustomBiddingAlgorithmsListQuery,
    response: { 200: 'ListCustomBiddingAlgorithmsResponse' },
    detail: {
      tags: ['customBiddingAlgorithms'],
      description:
        'Lists custom bidding algorithms that are accessible to the current user and can be used in bidding stratgies. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customBiddingAlgorithms.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/customBiddingAlgorithms', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoCustomBiddingAlgorithmsCreateQuery,
    body: 'CustomBiddingAlgorithm',
    response: { 200: 'CustomBiddingAlgorithm' },
    detail: {
      tags: ['customBiddingAlgorithms'],
      description:
        'Creates a new custom bidding algorithm. Returns the newly created custom bidding algorithm if successful.',
      operationId: 'displayvideo.customBiddingAlgorithms.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/customBiddingAlgorithms/:customBiddingAlgorithmId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoCustomBiddingAlgorithmsGetParams,
    query: V2Model.displayvideoCustomBiddingAlgorithmsGetQuery,
    response: { 200: 'CustomBiddingAlgorithm' },
    detail: {
      tags: ['customBiddingAlgorithms'],
      description: 'Gets a custom bidding algorithm.',
      operationId: 'displayvideo.customBiddingAlgorithms.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/customBiddingAlgorithms/:customBiddingAlgorithmId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoCustomBiddingAlgorithmsPatchParams,
    query: V2Model.displayvideoCustomBiddingAlgorithmsPatchQuery,
    body: 'CustomBiddingAlgorithm',
    response: { 200: 'CustomBiddingAlgorithm' },
    detail: {
      tags: ['customBiddingAlgorithms'],
      description:
        'Updates an existing custom bidding algorithm. Returns the updated custom bidding algorithm if successful.',
      operationId: 'displayvideo.customBiddingAlgorithms.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoCustomBiddingAlgorithmsScriptsListParams,
    query: V2Model.displayvideoCustomBiddingAlgorithmsScriptsListQuery,
    response: { 200: 'ListCustomBiddingScriptsResponse' },
    detail: {
      tags: ['customBiddingAlgorithms'],
      description:
        'Lists custom bidding scripts that belong to the given algorithm. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customBiddingAlgorithms.scripts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoCustomBiddingAlgorithmsScriptsCreateParams,
      query: V2Model.displayvideoCustomBiddingAlgorithmsScriptsCreateQuery,
      body: 'CustomBiddingScript',
      response: { 200: 'CustomBiddingScript' },
      detail: {
        tags: ['customBiddingAlgorithms'],
        description:
          'Creates a new custom bidding script. Returns the newly created script if successful.',
        operationId: 'displayvideo.customBiddingAlgorithms.scripts.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts/:customBiddingScriptId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoCustomBiddingAlgorithmsScriptsGetParams,
      query: V2Model.displayvideoCustomBiddingAlgorithmsScriptsGetQuery,
      response: { 200: 'CustomBiddingScript' },
      detail: {
        tags: ['customBiddingAlgorithms'],
        description: 'Gets a custom bidding script.',
        operationId: 'displayvideo.customBiddingAlgorithms.scripts.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/customLists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoCustomListsListQuery,
    response: { 200: 'ListCustomListsResponse' },
    detail: {
      tags: ['customLists'],
      description: 'Lists custom lists. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.customLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/customLists/:customListId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoCustomListsGetParams,
    query: V2Model.displayvideoCustomListsGetQuery,
    response: { 200: 'CustomList' },
    detail: {
      tags: ['customLists'],
      description: 'Gets a custom list.',
      operationId: 'displayvideo.customLists.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/firstAndThirdPartyAudiences', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoFirstAndThirdPartyAudiencesListQuery,
    response: { 200: 'ListFirstAndThirdPartyAudiencesResponse' },
    detail: {
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Lists first and third party audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/firstAndThirdPartyAudiences', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoFirstAndThirdPartyAudiencesCreateQuery,
    body: 'FirstAndThirdPartyAudience',
    response: { 200: 'FirstAndThirdPartyAudience' },
    detail: {
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Creates a FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoFirstAndThirdPartyAudiencesGetParams,
    query: V2Model.displayvideoFirstAndThirdPartyAudiencesGetQuery,
    response: { 200: 'FirstAndThirdPartyAudience' },
    detail: {
      tags: ['firstAndThirdPartyAudiences'],
      description: 'Gets a first and third party audience.',
      operationId: 'displayvideo.firstAndThirdPartyAudiences.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoFirstAndThirdPartyAudiencesPatchParams,
      query: V2Model.displayvideoFirstAndThirdPartyAudiencesPatchQuery,
      body: 'FirstAndThirdPartyAudience',
      response: { 200: 'FirstAndThirdPartyAudience' },
      detail: {
        tags: ['firstAndThirdPartyAudiences'],
        description:
          'Updates an existing FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
        operationId: 'displayvideo.firstAndThirdPartyAudiences.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/floodlightGroups/:floodlightGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoFloodlightGroupsGetParams,
    query: V2Model.displayvideoFloodlightGroupsGetQuery,
    response: { 200: 'FloodlightGroup' },
    detail: {
      tags: ['floodlightGroups'],
      description: 'Gets a Floodlight group.',
      operationId: 'displayvideo.floodlightGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/googleAudiences', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoGoogleAudiencesListQuery,
    response: { 200: 'ListGoogleAudiencesResponse' },
    detail: {
      tags: ['googleAudiences'],
      description: 'Lists Google audiences. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.googleAudiences.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/googleAudiences/:googleAudienceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoGoogleAudiencesGetParams,
    query: V2Model.displayvideoGoogleAudiencesGetQuery,
    response: { 200: 'GoogleAudience' },
    detail: {
      tags: ['googleAudiences'],
      description: 'Gets a Google audience.',
      operationId: 'displayvideo.googleAudiences.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/guaranteedOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoGuaranteedOrdersListQuery,
    response: { 200: 'ListGuaranteedOrdersResponse' },
    detail: {
      tags: ['guaranteedOrders'],
      description:
        'Lists guaranteed orders that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, guaranteed orders with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.guaranteedOrders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/guaranteedOrders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoGuaranteedOrdersCreateQuery,
    body: 'GuaranteedOrder',
    response: { 200: 'GuaranteedOrder' },
    detail: {
      tags: ['guaranteedOrders'],
      description:
        'Creates a new guaranteed order. Returns the newly created guaranteed order if successful.',
      operationId: 'displayvideo.guaranteedOrders.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/guaranteedOrders/:guaranteedOrderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoGuaranteedOrdersGetParams,
    query: V2Model.displayvideoGuaranteedOrdersGetQuery,
    response: { 200: 'GuaranteedOrder' },
    detail: {
      tags: ['guaranteedOrders'],
      description: 'Gets a guaranteed order.',
      operationId: 'displayvideo.guaranteedOrders.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/guaranteedOrders/:guaranteedOrderId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoGuaranteedOrdersPatchParams,
    query: V2Model.displayvideoGuaranteedOrdersPatchQuery,
    body: 'GuaranteedOrder',
    response: { 200: 'GuaranteedOrder' },
    detail: {
      tags: ['guaranteedOrders'],
      description:
        'Updates an existing guaranteed order. Returns the updated guaranteed order if successful.',
      operationId: 'displayvideo.guaranteedOrders.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/inventorySourceGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoInventorySourceGroupsListQuery,
    response: { 200: 'ListInventorySourceGroupsResponse' },
    detail: {
      tags: ['inventorySourceGroups'],
      description:
        'Lists inventory source groups that are accessible to the current user. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.inventorySourceGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/inventorySourceGroups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoInventorySourceGroupsCreateQuery,
    body: 'InventorySourceGroup',
    response: { 200: 'InventorySourceGroup' },
    detail: {
      tags: ['inventorySourceGroups'],
      description:
        'Creates a new inventory source group. Returns the newly created inventory source group if successful.',
      operationId: 'displayvideo.inventorySourceGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/inventorySourceGroups/:inventorySourceGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoInventorySourceGroupsGetParams,
    query: V2Model.displayvideoInventorySourceGroupsGetQuery,
    response: { 200: 'InventorySourceGroup' },
    detail: {
      tags: ['inventorySourceGroups'],
      description: 'Gets an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete('/v2/inventorySourceGroups/:inventorySourceGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoInventorySourceGroupsDeleteParams,
    query: V2Model.displayvideoInventorySourceGroupsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['inventorySourceGroups'],
      description: 'Deletes an inventory source group.',
      operationId: 'displayvideo.inventorySourceGroups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesListParams,
      query: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesListQuery,
      response: { 200: 'ListAssignedInventorySourcesResponse' },
      detail: {
        tags: ['inventorySourceGroups'],
        description: 'Lists inventory sources assigned to an inventory source group.',
        operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesCreateParams,
      query: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesCreateQuery,
      body: 'AssignedInventorySource',
      response: { 200: 'AssignedInventorySource' },
      detail: {
        tags: ['inventorySourceGroups'],
        description:
          'Creates an assignment between an inventory source and an inventory source group.',
        operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources/:assignedInventorySourceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesDeleteParams,
      query: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['inventorySourceGroups'],
        description:
          'Deletes the assignment between an inventory source and an inventory source group.',
        operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources:bulkEdit',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesBulkEditParams,
      query: V2Model.displayvideoInventorySourceGroupsAssignedInventorySourcesBulkEditQuery,
      body: 'BulkEditAssignedInventorySourcesRequest',
      response: { 200: 'BulkEditAssignedInventorySourcesResponse' },
      detail: {
        tags: ['inventorySourceGroups'],
        description:
          'Bulk edits multiple assignments between inventory sources and a single inventory source group. The operation will delete the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.deleted_assigned_inventory_sources and then create the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.created_assigned_inventory_sources.',
        operationId: 'displayvideo.inventorySourceGroups.assignedInventorySources.bulkEdit',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/inventorySources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoInventorySourcesListQuery,
    response: { 200: 'ListInventorySourcesResponse' },
    detail: {
      tags: ['inventorySources'],
      description:
        'Lists inventory sources that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, inventory sources with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      operationId: 'displayvideo.inventorySources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/inventorySources', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoInventorySourcesCreateQuery,
    body: 'InventorySource',
    response: { 200: 'InventorySource' },
    detail: {
      tags: ['inventorySources'],
      description:
        'Creates a new inventory source. Returns the newly created inventory source if successful.',
      operationId: 'displayvideo.inventorySources.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/inventorySources/:inventorySourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoInventorySourcesGetParams,
    query: V2Model.displayvideoInventorySourcesGetQuery,
    response: { 200: 'InventorySource' },
    detail: {
      tags: ['inventorySources'],
      description: 'Gets an inventory source.',
      operationId: 'displayvideo.inventorySources.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/inventorySources/:inventorySourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoInventorySourcesPatchParams,
    query: V2Model.displayvideoInventorySourcesPatchQuery,
    body: 'InventorySource',
    response: { 200: 'InventorySource' },
    detail: {
      tags: ['inventorySources'],
      description:
        'Updates an existing inventory source. Returns the updated inventory source if successful.',
      operationId: 'displayvideo.inventorySources.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/partners', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoPartnersListQuery,
    response: { 200: 'ListPartnersResponse' },
    detail: {
      tags: ['partners'],
      description:
        'Lists partners that are accessible to the current user. The order is defined by the order_by parameter.',
      operationId: 'displayvideo.partners.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/partners/:partnerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoPartnersGetParams,
    query: V2Model.displayvideoPartnersGetQuery,
    response: { 200: 'Partner' },
    detail: {
      tags: ['partners'],
      description: 'Gets a partner.',
      operationId: 'displayvideo.partners.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/partners/:partnerId/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoPartnersChannelsListParams,
    query: V2Model.displayvideoPartnersChannelsListQuery,
    response: { 200: 'ListChannelsResponse' },
    detail: {
      tags: ['partners'],
      description: 'Lists channels for a partner or advertiser.',
      operationId: 'displayvideo.partners.channels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .post('/v2/partners/:partnerId/channels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoPartnersChannelsCreateParams,
    query: V2Model.displayvideoPartnersChannelsCreateQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['partners'],
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      operationId: 'displayvideo.partners.channels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .patch('/v2/partners/:partnerId/channels/:channelId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoPartnersChannelsPatchParams,
    query: V2Model.displayvideoPartnersChannelsPatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['partners'],
      description: 'Updates a channel. Returns the updated channel if successful.',
      operationId: 'displayvideo.partners.channels.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/partners/:partnerId/channels/:channelId/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoPartnersChannelsSitesListParams,
    query: V2Model.displayvideoPartnersChannelsSitesListQuery,
    response: { 200: 'ListSitesResponse' },
    detail: {
      tags: ['partners'],
      description: 'Lists sites in a channel.',
      operationId: 'displayvideo.partners.channels.sites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .delete(
    '/v2/partners/:partnerId/channels/:channelId/sites/:urlOrAppId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersChannelsSitesDeleteParams,
      query: V2Model.displayvideoPartnersChannelsSitesDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['partners'],
        description: 'Deletes a site from a channel.',
        operationId: 'displayvideo.partners.channels.sites.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:bulkEdit',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersChannelsSitesBulkEditParams,
      query: V2Model.displayvideoPartnersChannelsSitesBulkEditQuery,
      body: 'BulkEditSitesRequest',
      response: { 200: 'BulkEditSitesResponse' },
      detail: {
        tags: ['partners'],
        description:
          'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
        operationId: 'displayvideo.partners.channels.sites.bulkEdit',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:replace',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersChannelsSitesReplaceParams,
      query: V2Model.displayvideoPartnersChannelsSitesReplaceQuery,
      body: 'ReplaceSitesRequest',
      response: { 200: 'ReplaceSitesResponse' },
      detail: {
        tags: ['partners'],
        description:
          'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
        operationId: 'displayvideo.partners.channels.sites.replace',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsListParams,
      query: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsListQuery,
      response: { 200: 'ListPartnerAssignedTargetingOptionsResponse' },
      detail: {
        tags: ['partners'],
        description: 'Lists the targeting options assigned to a partner.',
        operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsCreateParams,
      query: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsCreateQuery,
      body: 'AssignedTargetingOption',
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['partners'],
        description:
          'Assigns a targeting option to a partner. Returns the assigned targeting option if successful.',
        operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsGetParams,
      query: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsGetQuery,
      response: { 200: 'AssignedTargetingOption' },
      detail: {
        tags: ['partners'],
        description: 'Gets a single targeting option assigned to a partner.',
        operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .delete(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsDeleteParams,
      query: V2Model.displayvideoPartnersTargetingTypesAssignedTargetingOptionsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['partners'],
        description: 'Deletes an assigned targeting option from a partner.',
        operationId: 'displayvideo.partners.targetingTypes.assignedTargetingOptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post('/v2/sdfdownloadtasks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoSdfdownloadtasksCreateQuery,
    body: 'CreateSdfDownloadTaskRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['sdfdownloadtasks'],
      description:
        'Creates an SDF Download Task. Returns an Operation. An SDF Download Task is a long-running, asynchronous operation. The metadata type of this operation is SdfDownloadTaskMetadata. If the request is successful, the response type of the operation is SdfDownloadTask. The response will not include the download files, which must be retrieved with media.download. The state of operation can be retrieved with sdfdownloadtask.operations.get. Any errors can be found in the error.message. Note that error.details is expected to be empty.',
      operationId: 'displayvideo.sdfdownloadtasks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get('/v2/targetingTypes/:targetingType/targetingOptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoTargetingTypesTargetingOptionsListParams,
    query: V2Model.displayvideoTargetingTypesTargetingOptionsListQuery,
    response: { 200: 'ListTargetingOptionsResponse' },
    detail: {
      tags: ['targetingTypes'],
      description: 'Lists targeting options of a given type.',
      operationId: 'displayvideo.targetingTypes.targetingOptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
      ],
    },
  })
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions/:targetingOptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoTargetingTypesTargetingOptionsGetParams,
      query: V2Model.displayvideoTargetingTypesTargetingOptionsGetQuery,
      response: { 200: 'TargetingOption' },
      detail: {
        tags: ['targetingTypes'],
        description: 'Gets a single targeting option.',
        operationId: 'displayvideo.targetingTypes.targetingOptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .post(
    '/v2/targetingTypes/:targetingType/targetingOptions:search',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.displayvideoTargetingTypesTargetingOptionsSearchParams,
      query: V2Model.displayvideoTargetingTypesTargetingOptionsSearchQuery,
      body: 'SearchTargetingOptionsRequest',
      response: { 200: 'SearchTargetingOptionsResponse' },
      detail: {
        tags: ['targetingTypes'],
        description:
          'Searches for targeting options of a given type based on the given search terms.',
        operationId: 'displayvideo.targetingTypes.targetingOptions.search',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/display-video'],
            Oauth2c: ['https://www.googleapis.com/auth/display-video'],
          },
        ],
      },
    },
  )
  .get('/v2/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoUsersListQuery,
    response: { 200: 'ListUsersResponse' },
    detail: {
      tags: ['users'],
      description:
        'Lists users that are accessible to the current user. If two users have user roles on the same partner or advertiser, they can access each other.',
      operationId: 'displayvideo.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
    },
  })
  .post('/v2/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.displayvideoUsersCreateQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Creates a new user. Returns the newly created user if successful.',
      operationId: 'displayvideo.users.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
    },
  })
  .get('/v2/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoUsersGetParams,
    query: V2Model.displayvideoUsersGetQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Gets a user.',
      operationId: 'displayvideo.users.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
    },
  })
  .delete('/v2/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoUsersDeleteParams,
    query: V2Model.displayvideoUsersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['users'],
      description: 'Deletes a user.',
      operationId: 'displayvideo.users.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
    },
  })
  .patch('/v2/users/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoUsersPatchParams,
    query: V2Model.displayvideoUsersPatchQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Updates an existing user. Returns the updated user if successful.',
      operationId: 'displayvideo.users.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video-user-management'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video-user-management'],
        },
      ],
    },
  })
  .get('/v2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.displayvideoSdfdownloadtasksOperationsGetParams,
    query: V2Model.displayvideoSdfdownloadtasksOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['sdfdownloadtasks'],
      description:
        'Gets the latest state of an asynchronous SDF download task operation. Clients should poll this method at intervals of 30 seconds.',
      operationId: 'displayvideo.sdfdownloadtasks.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
