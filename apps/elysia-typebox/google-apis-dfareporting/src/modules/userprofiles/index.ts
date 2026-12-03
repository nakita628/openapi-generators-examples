import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountActiveAdSummarySchema,
  AccountPermissionSchema,
  AccountPermissionGroupSchema,
  AccountPermissionGroupsListResponseSchema,
  AccountPermissionsListResponseSchema,
  AccountUserProfileSchema,
  AccountUserProfilesListResponseSchema,
  AccountsListResponseSchema,
  ActivitiesSchema,
  AdSchema,
  AdBlockingConfigurationSchema,
  AdSlotSchema,
  AdsListResponseSchema,
  AdvertiserSchema,
  AdvertiserGroupSchema,
  AdvertiserGroupsListResponseSchema,
  AdvertiserLandingPagesListResponseSchema,
  AdvertisersListResponseSchema,
  AudienceSegmentSchema,
  AudienceSegmentGroupSchema,
  BrowserSchema,
  BrowsersListResponseSchema,
  CampaignSchema,
  CampaignCreativeAssociationSchema,
  CampaignCreativeAssociationsListResponseSchema,
  CampaignManagerIdsSchema,
  CampaignsListResponseSchema,
  ChangeLogSchema,
  ChangeLogsListResponseSchema,
  ChannelGroupingSchema,
  ChannelGroupingRuleSchema,
  CitiesListResponseSchema,
  CitySchema,
  ClickTagSchema,
  ClickThroughUrlSchema,
  ClickThroughUrlSuffixPropertiesSchema,
  CompanionClickThroughOverrideSchema,
  CompanionSettingSchema,
  CompatibleFieldsSchema,
  ConnectionTypeSchema,
  ConnectionTypesListResponseSchema,
  ContentCategoriesListResponseSchema,
  ContentCategorySchema,
  ConversionSchema,
  ConversionErrorSchema,
  ConversionStatusSchema,
  ConversionsBatchInsertRequestSchema,
  ConversionsBatchInsertResponseSchema,
  ConversionsBatchUpdateRequestSchema,
  ConversionsBatchUpdateResponseSchema,
  CountriesListResponseSchema,
  CountrySchema,
  CreativeSchema,
  CreativeAssetSchema,
  CreativeAssetIdSchema,
  CreativeAssetMetadataSchema,
  CreativeAssetSelectionSchema,
  CreativeAssignmentSchema,
  CreativeClickThroughUrlSchema,
  CreativeCustomEventSchema,
  CreativeFieldSchema,
  CreativeFieldAssignmentSchema,
  CreativeFieldValueSchema,
  CreativeFieldValuesListResponseSchema,
  CreativeFieldsListResponseSchema,
  CreativeGroupSchema,
  CreativeGroupAssignmentSchema,
  CreativeGroupsListResponseSchema,
  CreativeOptimizationConfigurationSchema,
  CreativeRotationSchema,
  CreativesListResponseSchema,
  CrossDimensionReachReportCompatibleFieldsSchema,
  CustomEventSchema,
  CustomEventClickAnnotationSchema,
  CustomEventErrorSchema,
  CustomEventImpressionAnnotationSchema,
  CustomEventInsertSchema,
  CustomEventStatusSchema,
  CustomEventsBatchInsertRequestSchema,
  CustomEventsBatchInsertResponseSchema,
  CustomFloodlightVariableSchema,
  CustomRichMediaEventsSchema,
  CustomVariableSchema,
  CustomViewabilityMetricSchema,
  CustomViewabilityMetricConfigurationSchema,
  DV3IdsSchema,
  DateRangeSchema,
  DayPartTargetingSchema,
  DeepLinkSchema,
  DefaultClickThroughEventTagPropertiesSchema,
  DeliveryScheduleSchema,
  DfpSettingsSchema,
  DimensionSchema,
  DimensionFilterSchema,
  DimensionValueSchema,
  DimensionValueListSchema,
  DimensionValueRequestSchema,
  DirectorySiteSchema,
  DirectorySiteSettingsSchema,
  DirectorySitesListResponseSchema,
  DisjunctiveMatchStatementSchema,
  DynamicTargetingKeySchema,
  DynamicTargetingKeysListResponseSchema,
  EncryptionInfoSchema,
  EventFilterSchema,
  EventTagSchema,
  EventTagOverrideSchema,
  EventTagsListResponseSchema,
  FileSchema,
  FileListSchema,
  FlightSchema,
  FloodlightActivitiesGenerateTagResponseSchema,
  FloodlightActivitiesListResponseSchema,
  FloodlightActivitySchema,
  FloodlightActivityDynamicTagSchema,
  FloodlightActivityGroupSchema,
  FloodlightActivityGroupsListResponseSchema,
  FloodlightActivityPublisherDynamicTagSchema,
  FloodlightConfigurationSchema,
  FloodlightConfigurationsListResponseSchema,
  FloodlightReportCompatibleFieldsSchema,
  FrequencyCapSchema,
  FsCommandSchema,
  GeoTargetingSchema,
  InventoryItemSchema,
  InventoryItemsListResponseSchema,
  KeyValueTargetingExpressionSchema,
  LandingPageSchema,
  LanguageSchema,
  LanguageTargetingSchema,
  LanguagesListResponseSchema,
  LastModifiedInfoSchema,
  ListPopulationClauseSchema,
  ListPopulationRuleSchema,
  ListPopulationTermSchema,
  ListTargetingExpressionSchema,
  LookbackConfigurationSchema,
  MetricSchema,
  MetroSchema,
  MetrosListResponseSchema,
  MobileAppSchema,
  MobileAppsListResponseSchema,
  MobileCarrierSchema,
  MobileCarriersListResponseSchema,
  ObaIconSchema,
  ObjectFilterSchema,
  OffsetPositionSchema,
  OmnitureSettingsSchema,
  OperatingSystemSchema,
  OperatingSystemVersionSchema,
  OperatingSystemVersionsListResponseSchema,
  OperatingSystemsListResponseSchema,
  OptimizationActivitySchema,
  OrderSchema,
  OrderContactSchema,
  OrderDocumentSchema,
  OrderDocumentsListResponseSchema,
  OrdersListResponseSchema,
  PathFilterSchema,
  PathReportCompatibleFieldsSchema,
  PathReportDimensionValueSchema,
  PathToConversionReportCompatibleFieldsSchema,
  PlacementSchema,
  PlacementAssignmentSchema,
  PlacementGroupSchema,
  PlacementGroupsListResponseSchema,
  PlacementStrategiesListResponseSchema,
  PlacementStrategySchema,
  PlacementTagSchema,
  PlacementsGenerateTagsResponseSchema,
  PlacementsListResponseSchema,
  PlatformTypeSchema,
  PlatformTypesListResponseSchema,
  PopupWindowPropertiesSchema,
  PostalCodeSchema,
  PostalCodesListResponseSchema,
  PricingSchema,
  PricingScheduleSchema,
  PricingSchedulePricingPeriodSchema,
  ProjectSchema,
  ProjectsListResponseSchema,
  ReachReportCompatibleFieldsSchema,
  RecipientSchema,
  RegionSchema,
  RegionsListResponseSchema,
  RemarketingListSchema,
  RemarketingListShareSchema,
  RemarketingListsListResponseSchema,
  ReportSchema,
  ReportCompatibleFieldsSchema,
  ReportListSchema,
  ReportsConfigurationSchema,
  RichMediaExitOverrideSchema,
  RuleSchema,
  SiteSchema,
  SiteCompanionSettingSchema,
  SiteContactSchema,
  SiteSettingsSchema,
  SiteSkippableSettingSchema,
  SiteTranscodeSettingSchema,
  SiteVideoSettingsSchema,
  SitesListResponseSchema,
  SizeSchema,
  SizesListResponseSchema,
  SkippableSettingSchema,
  SortedDimensionSchema,
  SubaccountSchema,
  SubaccountsListResponseSchema,
  TagDataSchema,
  TagSettingSchema,
  TagSettingsSchema,
  TargetWindowSchema,
  TargetableRemarketingListSchema,
  TargetableRemarketingListsListResponseSchema,
  TargetingTemplateSchema,
  TargetingTemplatesListResponseSchema,
  TechnologyTargetingSchema,
  ThirdPartyAuthenticationTokenSchema,
  ThirdPartyTrackingUrlSchema,
  TranscodeSettingSchema,
  UniversalAdIdSchema,
  UserDefinedVariableConfigurationSchema,
  UserProfileSchema,
  UserProfileListSchema,
  UserRoleSchema,
  UserRolePermissionSchema,
  UserRolePermissionGroupSchema,
  UserRolePermissionGroupsListResponseSchema,
  UserRolePermissionsListResponseSchema,
  UserRolesListResponseSchema,
  VideoFormatSchema,
  VideoFormatsListResponseSchema,
  VideoOffsetSchema,
  VideoSettingsSchema,
} from '../../components/schemas'
import { UserprofilesModel } from './model'

export const userprofiles = new Elysia()
  .model({
    Account: AccountSchema,
    AccountActiveAdSummary: AccountActiveAdSummarySchema,
    AccountPermission: AccountPermissionSchema,
    AccountPermissionGroup: AccountPermissionGroupSchema,
    AccountPermissionGroupsListResponse: AccountPermissionGroupsListResponseSchema,
    AccountPermissionsListResponse: AccountPermissionsListResponseSchema,
    AccountUserProfile: AccountUserProfileSchema,
    AccountUserProfilesListResponse: AccountUserProfilesListResponseSchema,
    AccountsListResponse: AccountsListResponseSchema,
    Activities: ActivitiesSchema,
    Ad: AdSchema,
    AdBlockingConfiguration: AdBlockingConfigurationSchema,
    AdSlot: AdSlotSchema,
    AdsListResponse: AdsListResponseSchema,
    Advertiser: AdvertiserSchema,
    AdvertiserGroup: AdvertiserGroupSchema,
    AdvertiserGroupsListResponse: AdvertiserGroupsListResponseSchema,
    AdvertiserLandingPagesListResponse: AdvertiserLandingPagesListResponseSchema,
    AdvertisersListResponse: AdvertisersListResponseSchema,
    AudienceSegment: AudienceSegmentSchema,
    AudienceSegmentGroup: AudienceSegmentGroupSchema,
    Browser: BrowserSchema,
    BrowsersListResponse: BrowsersListResponseSchema,
    Campaign: CampaignSchema,
    CampaignCreativeAssociation: CampaignCreativeAssociationSchema,
    CampaignCreativeAssociationsListResponse: CampaignCreativeAssociationsListResponseSchema,
    CampaignManagerIds: CampaignManagerIdsSchema,
    CampaignsListResponse: CampaignsListResponseSchema,
    ChangeLog: ChangeLogSchema,
    ChangeLogsListResponse: ChangeLogsListResponseSchema,
    ChannelGrouping: ChannelGroupingSchema,
    ChannelGroupingRule: ChannelGroupingRuleSchema,
    CitiesListResponse: CitiesListResponseSchema,
    City: CitySchema,
    ClickTag: ClickTagSchema,
    ClickThroughUrl: ClickThroughUrlSchema,
    ClickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema,
    CompanionClickThroughOverride: CompanionClickThroughOverrideSchema,
    CompanionSetting: CompanionSettingSchema,
    CompatibleFields: CompatibleFieldsSchema,
    ConnectionType: ConnectionTypeSchema,
    ConnectionTypesListResponse: ConnectionTypesListResponseSchema,
    ContentCategoriesListResponse: ContentCategoriesListResponseSchema,
    ContentCategory: ContentCategorySchema,
    Conversion: ConversionSchema,
    ConversionError: ConversionErrorSchema,
    ConversionStatus: ConversionStatusSchema,
    ConversionsBatchInsertRequest: ConversionsBatchInsertRequestSchema,
    ConversionsBatchInsertResponse: ConversionsBatchInsertResponseSchema,
    ConversionsBatchUpdateRequest: ConversionsBatchUpdateRequestSchema,
    ConversionsBatchUpdateResponse: ConversionsBatchUpdateResponseSchema,
    CountriesListResponse: CountriesListResponseSchema,
    Country: CountrySchema,
    Creative: CreativeSchema,
    CreativeAsset: CreativeAssetSchema,
    CreativeAssetId: CreativeAssetIdSchema,
    CreativeAssetMetadata: CreativeAssetMetadataSchema,
    CreativeAssetSelection: CreativeAssetSelectionSchema,
    CreativeAssignment: CreativeAssignmentSchema,
    CreativeClickThroughUrl: CreativeClickThroughUrlSchema,
    CreativeCustomEvent: CreativeCustomEventSchema,
    CreativeField: CreativeFieldSchema,
    CreativeFieldAssignment: CreativeFieldAssignmentSchema,
    CreativeFieldValue: CreativeFieldValueSchema,
    CreativeFieldValuesListResponse: CreativeFieldValuesListResponseSchema,
    CreativeFieldsListResponse: CreativeFieldsListResponseSchema,
    CreativeGroup: CreativeGroupSchema,
    CreativeGroupAssignment: CreativeGroupAssignmentSchema,
    CreativeGroupsListResponse: CreativeGroupsListResponseSchema,
    CreativeOptimizationConfiguration: CreativeOptimizationConfigurationSchema,
    CreativeRotation: CreativeRotationSchema,
    CreativesListResponse: CreativesListResponseSchema,
    CrossDimensionReachReportCompatibleFields: CrossDimensionReachReportCompatibleFieldsSchema,
    CustomEvent: CustomEventSchema,
    CustomEventClickAnnotation: CustomEventClickAnnotationSchema,
    CustomEventError: CustomEventErrorSchema,
    CustomEventImpressionAnnotation: CustomEventImpressionAnnotationSchema,
    CustomEventInsert: CustomEventInsertSchema,
    CustomEventStatus: CustomEventStatusSchema,
    CustomEventsBatchInsertRequest: CustomEventsBatchInsertRequestSchema,
    CustomEventsBatchInsertResponse: CustomEventsBatchInsertResponseSchema,
    CustomFloodlightVariable: CustomFloodlightVariableSchema,
    CustomRichMediaEvents: CustomRichMediaEventsSchema,
    CustomVariable: CustomVariableSchema,
    CustomViewabilityMetric: CustomViewabilityMetricSchema,
    CustomViewabilityMetricConfiguration: CustomViewabilityMetricConfigurationSchema,
    DV3Ids: DV3IdsSchema,
    DateRange: DateRangeSchema,
    DayPartTargeting: DayPartTargetingSchema,
    DeepLink: DeepLinkSchema,
    DefaultClickThroughEventTagProperties: DefaultClickThroughEventTagPropertiesSchema,
    DeliverySchedule: DeliveryScheduleSchema,
    DfpSettings: DfpSettingsSchema,
    Dimension: DimensionSchema,
    DimensionFilter: DimensionFilterSchema,
    DimensionValue: DimensionValueSchema,
    DimensionValueList: DimensionValueListSchema,
    DimensionValueRequest: DimensionValueRequestSchema,
    DirectorySite: DirectorySiteSchema,
    DirectorySiteSettings: DirectorySiteSettingsSchema,
    DirectorySitesListResponse: DirectorySitesListResponseSchema,
    DisjunctiveMatchStatement: DisjunctiveMatchStatementSchema,
    DynamicTargetingKey: DynamicTargetingKeySchema,
    DynamicTargetingKeysListResponse: DynamicTargetingKeysListResponseSchema,
    EncryptionInfo: EncryptionInfoSchema,
    EventFilter: EventFilterSchema,
    EventTag: EventTagSchema,
    EventTagOverride: EventTagOverrideSchema,
    EventTagsListResponse: EventTagsListResponseSchema,
    File: FileSchema,
    FileList: FileListSchema,
    Flight: FlightSchema,
    FloodlightActivitiesGenerateTagResponse: FloodlightActivitiesGenerateTagResponseSchema,
    FloodlightActivitiesListResponse: FloodlightActivitiesListResponseSchema,
    FloodlightActivity: FloodlightActivitySchema,
    FloodlightActivityDynamicTag: FloodlightActivityDynamicTagSchema,
    FloodlightActivityGroup: FloodlightActivityGroupSchema,
    FloodlightActivityGroupsListResponse: FloodlightActivityGroupsListResponseSchema,
    FloodlightActivityPublisherDynamicTag: FloodlightActivityPublisherDynamicTagSchema,
    FloodlightConfiguration: FloodlightConfigurationSchema,
    FloodlightConfigurationsListResponse: FloodlightConfigurationsListResponseSchema,
    FloodlightReportCompatibleFields: FloodlightReportCompatibleFieldsSchema,
    FrequencyCap: FrequencyCapSchema,
    FsCommand: FsCommandSchema,
    GeoTargeting: GeoTargetingSchema,
    InventoryItem: InventoryItemSchema,
    InventoryItemsListResponse: InventoryItemsListResponseSchema,
    KeyValueTargetingExpression: KeyValueTargetingExpressionSchema,
    LandingPage: LandingPageSchema,
    Language: LanguageSchema,
    LanguageTargeting: LanguageTargetingSchema,
    LanguagesListResponse: LanguagesListResponseSchema,
    LastModifiedInfo: LastModifiedInfoSchema,
    ListPopulationClause: ListPopulationClauseSchema,
    ListPopulationRule: ListPopulationRuleSchema,
    ListPopulationTerm: ListPopulationTermSchema,
    ListTargetingExpression: ListTargetingExpressionSchema,
    LookbackConfiguration: LookbackConfigurationSchema,
    Metric: MetricSchema,
    Metro: MetroSchema,
    MetrosListResponse: MetrosListResponseSchema,
    MobileApp: MobileAppSchema,
    MobileAppsListResponse: MobileAppsListResponseSchema,
    MobileCarrier: MobileCarrierSchema,
    MobileCarriersListResponse: MobileCarriersListResponseSchema,
    ObaIcon: ObaIconSchema,
    ObjectFilter: ObjectFilterSchema,
    OffsetPosition: OffsetPositionSchema,
    OmnitureSettings: OmnitureSettingsSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemVersion: OperatingSystemVersionSchema,
    OperatingSystemVersionsListResponse: OperatingSystemVersionsListResponseSchema,
    OperatingSystemsListResponse: OperatingSystemsListResponseSchema,
    OptimizationActivity: OptimizationActivitySchema,
    Order: OrderSchema,
    OrderContact: OrderContactSchema,
    OrderDocument: OrderDocumentSchema,
    OrderDocumentsListResponse: OrderDocumentsListResponseSchema,
    OrdersListResponse: OrdersListResponseSchema,
    PathFilter: PathFilterSchema,
    PathReportCompatibleFields: PathReportCompatibleFieldsSchema,
    PathReportDimensionValue: PathReportDimensionValueSchema,
    PathToConversionReportCompatibleFields: PathToConversionReportCompatibleFieldsSchema,
    Placement: PlacementSchema,
    PlacementAssignment: PlacementAssignmentSchema,
    PlacementGroup: PlacementGroupSchema,
    PlacementGroupsListResponse: PlacementGroupsListResponseSchema,
    PlacementStrategiesListResponse: PlacementStrategiesListResponseSchema,
    PlacementStrategy: PlacementStrategySchema,
    PlacementTag: PlacementTagSchema,
    PlacementsGenerateTagsResponse: PlacementsGenerateTagsResponseSchema,
    PlacementsListResponse: PlacementsListResponseSchema,
    PlatformType: PlatformTypeSchema,
    PlatformTypesListResponse: PlatformTypesListResponseSchema,
    PopupWindowProperties: PopupWindowPropertiesSchema,
    PostalCode: PostalCodeSchema,
    PostalCodesListResponse: PostalCodesListResponseSchema,
    Pricing: PricingSchema,
    PricingSchedule: PricingScheduleSchema,
    PricingSchedulePricingPeriod: PricingSchedulePricingPeriodSchema,
    Project: ProjectSchema,
    ProjectsListResponse: ProjectsListResponseSchema,
    ReachReportCompatibleFields: ReachReportCompatibleFieldsSchema,
    Recipient: RecipientSchema,
    Region: RegionSchema,
    RegionsListResponse: RegionsListResponseSchema,
    RemarketingList: RemarketingListSchema,
    RemarketingListShare: RemarketingListShareSchema,
    RemarketingListsListResponse: RemarketingListsListResponseSchema,
    Report: ReportSchema,
    ReportCompatibleFields: ReportCompatibleFieldsSchema,
    ReportList: ReportListSchema,
    ReportsConfiguration: ReportsConfigurationSchema,
    RichMediaExitOverride: RichMediaExitOverrideSchema,
    Rule: RuleSchema,
    Site: SiteSchema,
    SiteCompanionSetting: SiteCompanionSettingSchema,
    SiteContact: SiteContactSchema,
    SiteSettings: SiteSettingsSchema,
    SiteSkippableSetting: SiteSkippableSettingSchema,
    SiteTranscodeSetting: SiteTranscodeSettingSchema,
    SiteVideoSettings: SiteVideoSettingsSchema,
    SitesListResponse: SitesListResponseSchema,
    Size: SizeSchema,
    SizesListResponse: SizesListResponseSchema,
    SkippableSetting: SkippableSettingSchema,
    SortedDimension: SortedDimensionSchema,
    Subaccount: SubaccountSchema,
    SubaccountsListResponse: SubaccountsListResponseSchema,
    TagData: TagDataSchema,
    TagSetting: TagSettingSchema,
    TagSettings: TagSettingsSchema,
    TargetWindow: TargetWindowSchema,
    TargetableRemarketingList: TargetableRemarketingListSchema,
    TargetableRemarketingListsListResponse: TargetableRemarketingListsListResponseSchema,
    TargetingTemplate: TargetingTemplateSchema,
    TargetingTemplatesListResponse: TargetingTemplatesListResponseSchema,
    TechnologyTargeting: TechnologyTargetingSchema,
    ThirdPartyAuthenticationToken: ThirdPartyAuthenticationTokenSchema,
    ThirdPartyTrackingUrl: ThirdPartyTrackingUrlSchema,
    TranscodeSetting: TranscodeSettingSchema,
    UniversalAdId: UniversalAdIdSchema,
    UserDefinedVariableConfiguration: UserDefinedVariableConfigurationSchema,
    UserProfile: UserProfileSchema,
    UserProfileList: UserProfileListSchema,
    UserRole: UserRoleSchema,
    UserRolePermission: UserRolePermissionSchema,
    UserRolePermissionGroup: UserRolePermissionGroupSchema,
    UserRolePermissionGroupsListResponse: UserRolePermissionGroupsListResponseSchema,
    UserRolePermissionsListResponse: UserRolePermissionsListResponseSchema,
    UserRolesListResponse: UserRolesListResponseSchema,
    VideoFormat: VideoFormatSchema,
    VideoFormatsListResponse: VideoFormatsListResponseSchema,
    VideoOffset: VideoOffsetSchema,
    VideoSettings: VideoSettingsSchema,
  })
  .get('/userprofiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserprofilesModel.dfareportingUserProfilesListQuery,
    response: { 200: 'UserProfileList' },
    detail: {
      tags: ['userProfiles'],
      description: 'Retrieves list of user profiles for a user.',
      operationId: 'dfareporting.userProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserProfilesGetParams,
    query: UserprofilesModel.dfareportingUserProfilesGetQuery,
    response: { 200: 'UserProfile' },
    detail: {
      tags: ['userProfiles'],
      description: 'Gets one user profile by ID.',
      operationId: 'dfareporting.userProfiles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/accountActiveAdSummaries/:summaryAccountId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingAccountActiveAdSummariesGetParams,
      query: UserprofilesModel.dfareportingAccountActiveAdSummariesGetQuery,
      response: { 200: 'AccountActiveAdSummary' },
      detail: {
        tags: ['accountActiveAdSummaries'],
        description: "Gets the account's active ad summary by account ID.",
        operationId: 'dfareporting.accountActiveAdSummaries.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/accountPermissionGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountPermissionGroupsListParams,
    query: UserprofilesModel.dfareportingAccountPermissionGroupsListQuery,
    response: { 200: 'AccountPermissionGroupsListResponse' },
    detail: {
      tags: ['accountPermissionGroups'],
      description: 'Retrieves the list of account permission groups.',
      operationId: 'dfareporting.accountPermissionGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accountPermissionGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountPermissionGroupsGetParams,
    query: UserprofilesModel.dfareportingAccountPermissionGroupsGetQuery,
    response: { 200: 'AccountPermissionGroup' },
    detail: {
      tags: ['accountPermissionGroups'],
      description: 'Gets one account permission group by ID.',
      operationId: 'dfareporting.accountPermissionGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accountPermissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountPermissionsListParams,
    query: UserprofilesModel.dfareportingAccountPermissionsListQuery,
    response: { 200: 'AccountPermissionsListResponse' },
    detail: {
      tags: ['accountPermissions'],
      description: 'Retrieves the list of account permissions.',
      operationId: 'dfareporting.accountPermissions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accountPermissions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountPermissionsGetParams,
    query: UserprofilesModel.dfareportingAccountPermissionsGetQuery,
    response: { 200: 'AccountPermission' },
    detail: {
      tags: ['accountPermissions'],
      description: 'Gets one account permission by ID.',
      operationId: 'dfareporting.accountPermissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accountUserProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountUserProfilesListParams,
    query: UserprofilesModel.dfareportingAccountUserProfilesListQuery,
    response: { 200: 'AccountUserProfilesListResponse' },
    detail: {
      tags: ['accountUserProfiles'],
      description:
        'Retrieves a list of account user profiles, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.accountUserProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/accountUserProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountUserProfilesUpdateParams,
    query: UserprofilesModel.dfareportingAccountUserProfilesUpdateQuery,
    body: 'AccountUserProfile',
    response: { 200: 'AccountUserProfile' },
    detail: {
      tags: ['accountUserProfiles'],
      description: 'Updates an existing account user profile.',
      operationId: 'dfareporting.accountUserProfiles.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/accountUserProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountUserProfilesInsertParams,
    query: UserprofilesModel.dfareportingAccountUserProfilesInsertQuery,
    body: 'AccountUserProfile',
    response: { 200: 'AccountUserProfile' },
    detail: {
      tags: ['accountUserProfiles'],
      description: 'Inserts a new account user profile.',
      operationId: 'dfareporting.accountUserProfiles.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/accountUserProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountUserProfilesPatchParams,
    query: UserprofilesModel.dfareportingAccountUserProfilesPatchQuery,
    body: 'AccountUserProfile',
    response: { 200: 'AccountUserProfile' },
    detail: {
      tags: ['accountUserProfiles'],
      description:
        'Updates an existing account user profile. This method supports patch semantics.',
      operationId: 'dfareporting.accountUserProfiles.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accountUserProfiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountUserProfilesGetParams,
    query: UserprofilesModel.dfareportingAccountUserProfilesGetQuery,
    response: { 200: 'AccountUserProfile' },
    detail: {
      tags: ['accountUserProfiles'],
      description: 'Gets one account user profile by ID.',
      operationId: 'dfareporting.accountUserProfiles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountsListParams,
    query: UserprofilesModel.dfareportingAccountsListQuery,
    response: { 200: 'AccountsListResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Retrieves the list of accounts, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountsUpdateParams,
    query: UserprofilesModel.dfareportingAccountsUpdateQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Updates an existing account.',
      operationId: 'dfareporting.accounts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountsPatchParams,
    query: UserprofilesModel.dfareportingAccountsPatchQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Updates an existing account. This method supports patch semantics.',
      operationId: 'dfareporting.accounts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAccountsGetParams,
    query: UserprofilesModel.dfareportingAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Gets one account by ID.',
      operationId: 'dfareporting.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/ads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdsListParams,
    query: UserprofilesModel.dfareportingAdsListQuery,
    response: { 200: 'AdsListResponse' },
    detail: {
      tags: ['ads'],
      description: 'Retrieves a list of ads, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.ads.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/ads', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdsUpdateParams,
    query: UserprofilesModel.dfareportingAdsUpdateQuery,
    body: 'Ad',
    response: { 200: 'Ad' },
    detail: {
      tags: ['ads'],
      description: 'Updates an existing ad.',
      operationId: 'dfareporting.ads.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/ads', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdsInsertParams,
    query: UserprofilesModel.dfareportingAdsInsertQuery,
    body: 'Ad',
    response: { 200: 'Ad' },
    detail: {
      tags: ['ads'],
      description: 'Inserts a new ad.',
      operationId: 'dfareporting.ads.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/ads', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdsPatchParams,
    query: UserprofilesModel.dfareportingAdsPatchQuery,
    body: 'Ad',
    response: { 200: 'Ad' },
    detail: {
      tags: ['ads'],
      description: 'Updates an existing ad. This method supports patch semantics.',
      operationId: 'dfareporting.ads.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/ads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdsGetParams,
    query: UserprofilesModel.dfareportingAdsGetQuery,
    response: { 200: 'Ad' },
    detail: {
      tags: ['ads'],
      description: 'Gets one ad by ID.',
      operationId: 'dfareporting.ads.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertiserGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsListParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsListQuery,
    response: { 200: 'AdvertiserGroupsListResponse' },
    detail: {
      tags: ['advertiserGroups'],
      description:
        'Retrieves a list of advertiser groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.advertiserGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/advertiserGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsUpdateParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsUpdateQuery,
    body: 'AdvertiserGroup',
    response: { 200: 'AdvertiserGroup' },
    detail: {
      tags: ['advertiserGroups'],
      description: 'Updates an existing advertiser group.',
      operationId: 'dfareporting.advertiserGroups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/advertiserGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsInsertParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsInsertQuery,
    body: 'AdvertiserGroup',
    response: { 200: 'AdvertiserGroup' },
    detail: {
      tags: ['advertiserGroups'],
      description: 'Inserts a new advertiser group.',
      operationId: 'dfareporting.advertiserGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/advertiserGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsPatchParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsPatchQuery,
    body: 'AdvertiserGroup',
    response: { 200: 'AdvertiserGroup' },
    detail: {
      tags: ['advertiserGroups'],
      description: 'Updates an existing advertiser group. This method supports patch semantics.',
      operationId: 'dfareporting.advertiserGroups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertiserGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsGetParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsGetQuery,
    response: { 200: 'AdvertiserGroup' },
    detail: {
      tags: ['advertiserGroups'],
      description: 'Gets one advertiser group by ID.',
      operationId: 'dfareporting.advertiserGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/advertiserGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserGroupsDeleteParams,
    query: UserprofilesModel.dfareportingAdvertiserGroupsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['advertiserGroups'],
      description: 'Deletes an existing advertiser group.',
      operationId: 'dfareporting.advertiserGroups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertiserLandingPages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserLandingPagesListParams,
    query: UserprofilesModel.dfareportingAdvertiserLandingPagesListQuery,
    response: { 200: 'AdvertiserLandingPagesListResponse' },
    detail: {
      tags: ['advertiserLandingPages'],
      description: 'Retrieves a list of landing pages.',
      operationId: 'dfareporting.advertiserLandingPages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/advertiserLandingPages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserLandingPagesUpdateParams,
    query: UserprofilesModel.dfareportingAdvertiserLandingPagesUpdateQuery,
    body: 'LandingPage',
    response: { 200: 'LandingPage' },
    detail: {
      tags: ['advertiserLandingPages'],
      description: 'Updates an existing landing page.',
      operationId: 'dfareporting.advertiserLandingPages.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/advertiserLandingPages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserLandingPagesInsertParams,
    query: UserprofilesModel.dfareportingAdvertiserLandingPagesInsertQuery,
    body: 'LandingPage',
    response: { 200: 'LandingPage' },
    detail: {
      tags: ['advertiserLandingPages'],
      description: 'Inserts a new landing page.',
      operationId: 'dfareporting.advertiserLandingPages.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/advertiserLandingPages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserLandingPagesPatchParams,
    query: UserprofilesModel.dfareportingAdvertiserLandingPagesPatchQuery,
    body: 'LandingPage',
    response: { 200: 'LandingPage' },
    detail: {
      tags: ['advertiserLandingPages'],
      description:
        'Updates an existing advertiser landing page. This method supports patch semantics.',
      operationId: 'dfareporting.advertiserLandingPages.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertiserLandingPages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertiserLandingPagesGetParams,
    query: UserprofilesModel.dfareportingAdvertiserLandingPagesGetQuery,
    response: { 200: 'LandingPage' },
    detail: {
      tags: ['advertiserLandingPages'],
      description: 'Gets one landing page by ID.',
      operationId: 'dfareporting.advertiserLandingPages.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertisers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertisersListParams,
    query: UserprofilesModel.dfareportingAdvertisersListQuery,
    response: { 200: 'AdvertisersListResponse' },
    detail: {
      tags: ['advertisers'],
      description:
        'Retrieves a list of advertisers, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.advertisers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/advertisers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertisersUpdateParams,
    query: UserprofilesModel.dfareportingAdvertisersUpdateQuery,
    body: 'Advertiser',
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates an existing advertiser.',
      operationId: 'dfareporting.advertisers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/advertisers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertisersInsertParams,
    query: UserprofilesModel.dfareportingAdvertisersInsertQuery,
    body: 'Advertiser',
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Inserts a new advertiser.',
      operationId: 'dfareporting.advertisers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/advertisers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertisersPatchParams,
    query: UserprofilesModel.dfareportingAdvertisersPatchQuery,
    body: 'Advertiser',
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Updates an existing advertiser. This method supports patch semantics.',
      operationId: 'dfareporting.advertisers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/advertisers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingAdvertisersGetParams,
    query: UserprofilesModel.dfareportingAdvertisersGetQuery,
    response: { 200: 'Advertiser' },
    detail: {
      tags: ['advertisers'],
      description: 'Gets one advertiser by ID.',
      operationId: 'dfareporting.advertisers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/browsers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingBrowsersListParams,
    query: UserprofilesModel.dfareportingBrowsersListQuery,
    response: { 200: 'BrowsersListResponse' },
    detail: {
      tags: ['browsers'],
      description: 'Retrieves a list of browsers.',
      operationId: 'dfareporting.browsers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/campaigns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCampaignsListParams,
    query: UserprofilesModel.dfareportingCampaignsListQuery,
    response: { 200: 'CampaignsListResponse' },
    detail: {
      tags: ['campaigns'],
      description: 'Retrieves a list of campaigns, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.campaigns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/campaigns', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCampaignsUpdateParams,
    query: UserprofilesModel.dfareportingCampaignsUpdateQuery,
    body: 'Campaign',
    response: { 200: 'Campaign' },
    detail: {
      tags: ['campaigns'],
      description: 'Updates an existing campaign.',
      operationId: 'dfareporting.campaigns.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/campaigns', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCampaignsInsertParams,
    query: UserprofilesModel.dfareportingCampaignsInsertQuery,
    body: 'Campaign',
    response: { 200: 'Campaign' },
    detail: {
      tags: ['campaigns'],
      description: 'Inserts a new campaign.',
      operationId: 'dfareporting.campaigns.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/campaigns', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCampaignsPatchParams,
    query: UserprofilesModel.dfareportingCampaignsPatchQuery,
    body: 'Campaign',
    response: { 200: 'Campaign' },
    detail: {
      tags: ['campaigns'],
      description: 'Updates an existing campaign. This method supports patch semantics.',
      operationId: 'dfareporting.campaigns.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCampaignCreativeAssociationsListParams,
      query: UserprofilesModel.dfareportingCampaignCreativeAssociationsListQuery,
      response: { 200: 'CampaignCreativeAssociationsListResponse' },
      detail: {
        tags: ['campaignCreativeAssociations'],
        description:
          'Retrieves the list of creative IDs associated with the specified campaign. This method supports paging.',
        operationId: 'dfareporting.campaignCreativeAssociations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .post(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCampaignCreativeAssociationsInsertParams,
      query: UserprofilesModel.dfareportingCampaignCreativeAssociationsInsertQuery,
      body: 'CampaignCreativeAssociation',
      response: { 200: 'CampaignCreativeAssociation' },
      detail: {
        tags: ['campaignCreativeAssociations'],
        description:
          'Associates a creative with the specified campaign. This method creates a default ad with dimensions matching the creative in the campaign if such a default ad does not exist already.',
        operationId: 'dfareporting.campaignCreativeAssociations.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/campaigns/:campaignId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCampaignsGetParams,
    query: UserprofilesModel.dfareportingCampaignsGetQuery,
    response: { 200: 'Campaign' },
    detail: {
      tags: ['campaigns'],
      description: 'Gets one campaign by ID.',
      operationId: 'dfareporting.campaigns.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/changeLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingChangeLogsListParams,
    query: UserprofilesModel.dfareportingChangeLogsListQuery,
    response: { 200: 'ChangeLogsListResponse' },
    detail: {
      tags: ['changeLogs'],
      description: 'Retrieves a list of change logs. This method supports paging.',
      operationId: 'dfareporting.changeLogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/changeLogs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingChangeLogsGetParams,
    query: UserprofilesModel.dfareportingChangeLogsGetQuery,
    response: { 200: 'ChangeLog' },
    detail: {
      tags: ['changeLogs'],
      description: 'Gets one change log by ID.',
      operationId: 'dfareporting.changeLogs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/cities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCitiesListParams,
    query: UserprofilesModel.dfareportingCitiesListQuery,
    response: { 200: 'CitiesListResponse' },
    detail: {
      tags: ['cities'],
      description: 'Retrieves a list of cities, possibly filtered.',
      operationId: 'dfareporting.cities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/connectionTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingConnectionTypesListParams,
    query: UserprofilesModel.dfareportingConnectionTypesListQuery,
    response: { 200: 'ConnectionTypesListResponse' },
    detail: {
      tags: ['connectionTypes'],
      description: 'Retrieves a list of connection types.',
      operationId: 'dfareporting.connectionTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/connectionTypes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingConnectionTypesGetParams,
    query: UserprofilesModel.dfareportingConnectionTypesGetQuery,
    response: { 200: 'ConnectionType' },
    detail: {
      tags: ['connectionTypes'],
      description: 'Gets one connection type by ID.',
      operationId: 'dfareporting.connectionTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/contentCategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesListParams,
    query: UserprofilesModel.dfareportingContentCategoriesListQuery,
    response: { 200: 'ContentCategoriesListResponse' },
    detail: {
      tags: ['contentCategories'],
      description:
        'Retrieves a list of content categories, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.contentCategories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/contentCategories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesUpdateParams,
    query: UserprofilesModel.dfareportingContentCategoriesUpdateQuery,
    body: 'ContentCategory',
    response: { 200: 'ContentCategory' },
    detail: {
      tags: ['contentCategories'],
      description: 'Updates an existing content category.',
      operationId: 'dfareporting.contentCategories.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/contentCategories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesInsertParams,
    query: UserprofilesModel.dfareportingContentCategoriesInsertQuery,
    body: 'ContentCategory',
    response: { 200: 'ContentCategory' },
    detail: {
      tags: ['contentCategories'],
      description: 'Inserts a new content category.',
      operationId: 'dfareporting.contentCategories.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/contentCategories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesPatchParams,
    query: UserprofilesModel.dfareportingContentCategoriesPatchQuery,
    body: 'ContentCategory',
    response: { 200: 'ContentCategory' },
    detail: {
      tags: ['contentCategories'],
      description: 'Updates an existing content category. This method supports patch semantics.',
      operationId: 'dfareporting.contentCategories.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/contentCategories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesGetParams,
    query: UserprofilesModel.dfareportingContentCategoriesGetQuery,
    response: { 200: 'ContentCategory' },
    detail: {
      tags: ['contentCategories'],
      description: 'Gets one content category by ID.',
      operationId: 'dfareporting.contentCategories.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/contentCategories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingContentCategoriesDeleteParams,
    query: UserprofilesModel.dfareportingContentCategoriesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contentCategories'],
      description: 'Deletes an existing content category.',
      operationId: 'dfareporting.contentCategories.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/conversions/batchinsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingConversionsBatchinsertParams,
    query: UserprofilesModel.dfareportingConversionsBatchinsertQuery,
    body: 'ConversionsBatchInsertRequest',
    response: { 200: 'ConversionsBatchInsertResponse' },
    detail: {
      tags: ['conversions'],
      description: 'Inserts conversions.',
      operationId: 'dfareporting.conversions.batchinsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/conversions/batchupdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingConversionsBatchupdateParams,
    query: UserprofilesModel.dfareportingConversionsBatchupdateQuery,
    body: 'ConversionsBatchUpdateRequest',
    response: { 200: 'ConversionsBatchUpdateResponse' },
    detail: {
      tags: ['conversions'],
      description: 'Updates existing conversions.',
      operationId: 'dfareporting.conversions.batchupdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/countries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCountriesListParams,
    query: UserprofilesModel.dfareportingCountriesListQuery,
    response: { 200: 'CountriesListResponse' },
    detail: {
      tags: ['countries'],
      description: 'Retrieves a list of countries.',
      operationId: 'dfareporting.countries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/countries/:dartId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCountriesGetParams,
    query: UserprofilesModel.dfareportingCountriesGetQuery,
    response: { 200: 'Country' },
    detail: {
      tags: ['countries'],
      description: 'Gets one country by ID.',
      operationId: 'dfareporting.countries.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post(
    '/userprofiles/:profileId/creativeAssets/:advertiserId/creativeAssets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeAssetsInsertParams,
      query: UserprofilesModel.dfareportingCreativeAssetsInsertQuery,
      body: 'CreativeAssetMetadata',
      response: { 200: 'CreativeAssetMetadata' },
      detail: {
        tags: ['creativeAssets'],
        description: 'Inserts a new creative asset.',
        operationId: 'dfareporting.creativeAssets.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/creativeFields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsListParams,
    query: UserprofilesModel.dfareportingCreativeFieldsListQuery,
    response: { 200: 'CreativeFieldsListResponse' },
    detail: {
      tags: ['creativeFields'],
      description:
        'Retrieves a list of creative fields, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creativeFields.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/creativeFields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsUpdateParams,
    query: UserprofilesModel.dfareportingCreativeFieldsUpdateQuery,
    body: 'CreativeField',
    response: { 200: 'CreativeField' },
    detail: {
      tags: ['creativeFields'],
      description: 'Updates an existing creative field.',
      operationId: 'dfareporting.creativeFields.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/creativeFields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsInsertParams,
    query: UserprofilesModel.dfareportingCreativeFieldsInsertQuery,
    body: 'CreativeField',
    response: { 200: 'CreativeField' },
    detail: {
      tags: ['creativeFields'],
      description: 'Inserts a new creative field.',
      operationId: 'dfareporting.creativeFields.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/creativeFields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsPatchParams,
    query: UserprofilesModel.dfareportingCreativeFieldsPatchQuery,
    body: 'CreativeField',
    response: { 200: 'CreativeField' },
    detail: {
      tags: ['creativeFields'],
      description: 'Updates an existing creative field. This method supports patch semantics.',
      operationId: 'dfareporting.creativeFields.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesListParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesListQuery,
      response: { 200: 'CreativeFieldValuesListResponse' },
      detail: {
        tags: ['creativeFieldValues'],
        description:
          'Retrieves a list of creative field values, possibly filtered. This method supports paging.',
        operationId: 'dfareporting.creativeFieldValues.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .put(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesUpdateParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesUpdateQuery,
      body: 'CreativeFieldValue',
      response: { 200: 'CreativeFieldValue' },
      detail: {
        tags: ['creativeFieldValues'],
        description: 'Updates an existing creative field value.',
        operationId: 'dfareporting.creativeFieldValues.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .post(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesInsertParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesInsertQuery,
      body: 'CreativeFieldValue',
      response: { 200: 'CreativeFieldValue' },
      detail: {
        tags: ['creativeFieldValues'],
        description: 'Inserts a new creative field value.',
        operationId: 'dfareporting.creativeFieldValues.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .patch(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesPatchParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesPatchQuery,
      body: 'CreativeFieldValue',
      response: { 200: 'CreativeFieldValue' },
      detail: {
        tags: ['creativeFieldValues'],
        description:
          'Updates an existing creative field value. This method supports patch semantics.',
        operationId: 'dfareporting.creativeFieldValues.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesGetParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesGetQuery,
      response: { 200: 'CreativeFieldValue' },
      detail: {
        tags: ['creativeFieldValues'],
        description: 'Gets one creative field value by ID.',
        operationId: 'dfareporting.creativeFieldValues.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .delete(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingCreativeFieldValuesDeleteParams,
      query: UserprofilesModel.dfareportingCreativeFieldValuesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['creativeFieldValues'],
        description: 'Deletes an existing creative field value.',
        operationId: 'dfareporting.creativeFieldValues.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/creativeFields/:creativeFieldId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsGetParams,
    query: UserprofilesModel.dfareportingCreativeFieldsGetQuery,
    response: { 200: 'CreativeField' },
    detail: {
      tags: ['creativeFields'],
      description: 'Gets one creative field by ID.',
      operationId: 'dfareporting.creativeFields.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/creativeFields/:creativeFieldId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeFieldsDeleteParams,
    query: UserprofilesModel.dfareportingCreativeFieldsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['creativeFields'],
      description: 'Deletes an existing creative field.',
      operationId: 'dfareporting.creativeFields.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/creativeGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeGroupsListParams,
    query: UserprofilesModel.dfareportingCreativeGroupsListQuery,
    response: { 200: 'CreativeGroupsListResponse' },
    detail: {
      tags: ['creativeGroups'],
      description:
        'Retrieves a list of creative groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creativeGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/creativeGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeGroupsUpdateParams,
    query: UserprofilesModel.dfareportingCreativeGroupsUpdateQuery,
    body: 'CreativeGroup',
    response: { 200: 'CreativeGroup' },
    detail: {
      tags: ['creativeGroups'],
      description: 'Updates an existing creative group.',
      operationId: 'dfareporting.creativeGroups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/creativeGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeGroupsInsertParams,
    query: UserprofilesModel.dfareportingCreativeGroupsInsertQuery,
    body: 'CreativeGroup',
    response: { 200: 'CreativeGroup' },
    detail: {
      tags: ['creativeGroups'],
      description: 'Inserts a new creative group.',
      operationId: 'dfareporting.creativeGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/creativeGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeGroupsPatchParams,
    query: UserprofilesModel.dfareportingCreativeGroupsPatchQuery,
    body: 'CreativeGroup',
    response: { 200: 'CreativeGroup' },
    detail: {
      tags: ['creativeGroups'],
      description: 'Updates an existing creative group. This method supports patch semantics.',
      operationId: 'dfareporting.creativeGroups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/creativeGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativeGroupsGetParams,
    query: UserprofilesModel.dfareportingCreativeGroupsGetQuery,
    response: { 200: 'CreativeGroup' },
    detail: {
      tags: ['creativeGroups'],
      description: 'Gets one creative group by ID.',
      operationId: 'dfareporting.creativeGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/creatives', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativesListParams,
    query: UserprofilesModel.dfareportingCreativesListQuery,
    response: { 200: 'CreativesListResponse' },
    detail: {
      tags: ['creatives'],
      description: 'Retrieves a list of creatives, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creatives.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/creatives', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativesUpdateParams,
    query: UserprofilesModel.dfareportingCreativesUpdateQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description: 'Updates an existing creative.',
      operationId: 'dfareporting.creatives.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/creatives', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativesInsertParams,
    query: UserprofilesModel.dfareportingCreativesInsertQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description: 'Inserts a new creative.',
      operationId: 'dfareporting.creatives.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/creatives', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativesPatchParams,
    query: UserprofilesModel.dfareportingCreativesPatchQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description: 'Updates an existing creative. This method supports patch semantics.',
      operationId: 'dfareporting.creatives.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/creatives/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCreativesGetParams,
    query: UserprofilesModel.dfareportingCreativesGetQuery,
    response: { 200: 'Creative' },
    detail: {
      tags: ['creatives'],
      description: 'Gets one creative by ID.',
      operationId: 'dfareporting.creatives.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/customEvents/batchinsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingCustomEventsBatchinsertParams,
    query: UserprofilesModel.dfareportingCustomEventsBatchinsertQuery,
    body: 'CustomEventsBatchInsertRequest',
    response: { 200: 'CustomEventsBatchInsertResponse' },
    detail: {
      tags: ['customEvents'],
      description: 'Inserts custom events.',
      operationId: 'dfareporting.customEvents.batchinsert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/dimensionvalues/query', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDimensionValuesQueryParams,
    query: UserprofilesModel.dfareportingDimensionValuesQueryQuery,
    body: 'DimensionValueRequest',
    response: { 200: 'DimensionValueList' },
    detail: {
      tags: ['dimensionValues'],
      description: 'Retrieves list of report dimension values for a list of filters.',
      operationId: 'dfareporting.dimensionValues.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/directorySites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDirectorySitesListParams,
    query: UserprofilesModel.dfareportingDirectorySitesListQuery,
    response: { 200: 'DirectorySitesListResponse' },
    detail: {
      tags: ['directorySites'],
      description:
        'Retrieves a list of directory sites, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.directorySites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/directorySites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDirectorySitesInsertParams,
    query: UserprofilesModel.dfareportingDirectorySitesInsertQuery,
    body: 'DirectorySite',
    response: { 200: 'DirectorySite' },
    detail: {
      tags: ['directorySites'],
      description: 'Inserts a new directory site.',
      operationId: 'dfareporting.directorySites.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/directorySites/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDirectorySitesGetParams,
    query: UserprofilesModel.dfareportingDirectorySitesGetQuery,
    response: { 200: 'DirectorySite' },
    detail: {
      tags: ['directorySites'],
      description: 'Gets one directory site by ID.',
      operationId: 'dfareporting.directorySites.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/dynamicTargetingKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDynamicTargetingKeysListParams,
    query: UserprofilesModel.dfareportingDynamicTargetingKeysListQuery,
    response: { 200: 'DynamicTargetingKeysListResponse' },
    detail: {
      tags: ['dynamicTargetingKeys'],
      description: 'Retrieves a list of dynamic targeting keys.',
      operationId: 'dfareporting.dynamicTargetingKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/dynamicTargetingKeys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDynamicTargetingKeysInsertParams,
    query: UserprofilesModel.dfareportingDynamicTargetingKeysInsertQuery,
    body: 'DynamicTargetingKey',
    response: { 200: 'DynamicTargetingKey' },
    detail: {
      tags: ['dynamicTargetingKeys'],
      description:
        "Inserts a new dynamic targeting key. Keys must be created at the advertiser level before being assigned to the advertiser's ads, creatives, or placements. There is a maximum of 1000 keys per advertiser, out of which a maximum of 20 keys can be assigned per ad, creative, or placement.",
      operationId: 'dfareporting.dynamicTargetingKeys.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/dynamicTargetingKeys/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingDynamicTargetingKeysDeleteParams,
    query: UserprofilesModel.dfareportingDynamicTargetingKeysDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['dynamicTargetingKeys'],
      description: 'Deletes an existing dynamic targeting key.',
      operationId: 'dfareporting.dynamicTargetingKeys.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/eventTags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsListParams,
    query: UserprofilesModel.dfareportingEventTagsListQuery,
    response: { 200: 'EventTagsListResponse' },
    detail: {
      tags: ['eventTags'],
      description: 'Retrieves a list of event tags, possibly filtered.',
      operationId: 'dfareporting.eventTags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/eventTags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsUpdateParams,
    query: UserprofilesModel.dfareportingEventTagsUpdateQuery,
    body: 'EventTag',
    response: { 200: 'EventTag' },
    detail: {
      tags: ['eventTags'],
      description: 'Updates an existing event tag.',
      operationId: 'dfareporting.eventTags.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/eventTags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsInsertParams,
    query: UserprofilesModel.dfareportingEventTagsInsertQuery,
    body: 'EventTag',
    response: { 200: 'EventTag' },
    detail: {
      tags: ['eventTags'],
      description: 'Inserts a new event tag.',
      operationId: 'dfareporting.eventTags.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/eventTags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsPatchParams,
    query: UserprofilesModel.dfareportingEventTagsPatchQuery,
    body: 'EventTag',
    response: { 200: 'EventTag' },
    detail: {
      tags: ['eventTags'],
      description: 'Updates an existing event tag. This method supports patch semantics.',
      operationId: 'dfareporting.eventTags.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/eventTags/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsGetParams,
    query: UserprofilesModel.dfareportingEventTagsGetQuery,
    response: { 200: 'EventTag' },
    detail: {
      tags: ['eventTags'],
      description: 'Gets one event tag by ID.',
      operationId: 'dfareporting.eventTags.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/eventTags/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingEventTagsDeleteParams,
    query: UserprofilesModel.dfareportingEventTagsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['eventTags'],
      description: 'Deletes an existing event tag.',
      operationId: 'dfareporting.eventTags.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFilesListParams,
    query: UserprofilesModel.dfareportingFilesListQuery,
    response: { 200: 'FileList' },
    detail: {
      tags: ['files'],
      description: 'Lists files for a user profile.',
      operationId: 'dfareporting.files.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightActivities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesListParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesListQuery,
    response: { 200: 'FloodlightActivitiesListResponse' },
    detail: {
      tags: ['floodlightActivities'],
      description:
        'Retrieves a list of floodlight activities, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.floodlightActivities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/floodlightActivities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesUpdateParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesUpdateQuery,
    body: 'FloodlightActivity',
    response: { 200: 'FloodlightActivity' },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Updates an existing floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/floodlightActivities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesInsertParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesInsertQuery,
    body: 'FloodlightActivity',
    response: { 200: 'FloodlightActivity' },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Inserts a new floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/floodlightActivities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesPatchParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesPatchQuery,
    body: 'FloodlightActivity',
    response: { 200: 'FloodlightActivity' },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Updates an existing floodlight activity. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightActivities.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/floodlightActivities/generatetag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesGeneratetagParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesGeneratetagQuery,
    response: { 200: 'FloodlightActivitiesGenerateTagResponse' },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Generates a tag for a floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.generatetag',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightActivities/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesGetParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesGetQuery,
    response: { 200: 'FloodlightActivity' },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Gets one floodlight activity by ID.',
      operationId: 'dfareporting.floodlightActivities.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/floodlightActivities/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivitiesDeleteParams,
    query: UserprofilesModel.dfareportingFloodlightActivitiesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['floodlightActivities'],
      description: 'Deletes an existing floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightActivityGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivityGroupsListParams,
    query: UserprofilesModel.dfareportingFloodlightActivityGroupsListQuery,
    response: { 200: 'FloodlightActivityGroupsListResponse' },
    detail: {
      tags: ['floodlightActivityGroups'],
      description:
        'Retrieves a list of floodlight activity groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.floodlightActivityGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/floodlightActivityGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivityGroupsUpdateParams,
    query: UserprofilesModel.dfareportingFloodlightActivityGroupsUpdateQuery,
    body: 'FloodlightActivityGroup',
    response: { 200: 'FloodlightActivityGroup' },
    detail: {
      tags: ['floodlightActivityGroups'],
      description: 'Updates an existing floodlight activity group.',
      operationId: 'dfareporting.floodlightActivityGroups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/floodlightActivityGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivityGroupsInsertParams,
    query: UserprofilesModel.dfareportingFloodlightActivityGroupsInsertQuery,
    body: 'FloodlightActivityGroup',
    response: { 200: 'FloodlightActivityGroup' },
    detail: {
      tags: ['floodlightActivityGroups'],
      description: 'Inserts a new floodlight activity group.',
      operationId: 'dfareporting.floodlightActivityGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/floodlightActivityGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivityGroupsPatchParams,
    query: UserprofilesModel.dfareportingFloodlightActivityGroupsPatchQuery,
    body: 'FloodlightActivityGroup',
    response: { 200: 'FloodlightActivityGroup' },
    detail: {
      tags: ['floodlightActivityGroups'],
      description:
        'Updates an existing floodlight activity group. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightActivityGroups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightActivityGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightActivityGroupsGetParams,
    query: UserprofilesModel.dfareportingFloodlightActivityGroupsGetQuery,
    response: { 200: 'FloodlightActivityGroup' },
    detail: {
      tags: ['floodlightActivityGroups'],
      description: 'Gets one floodlight activity group by ID.',
      operationId: 'dfareporting.floodlightActivityGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightConfigurations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightConfigurationsListParams,
    query: UserprofilesModel.dfareportingFloodlightConfigurationsListQuery,
    response: { 200: 'FloodlightConfigurationsListResponse' },
    detail: {
      tags: ['floodlightConfigurations'],
      description: 'Retrieves a list of floodlight configurations, possibly filtered.',
      operationId: 'dfareporting.floodlightConfigurations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/floodlightConfigurations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightConfigurationsUpdateParams,
    query: UserprofilesModel.dfareportingFloodlightConfigurationsUpdateQuery,
    body: 'FloodlightConfiguration',
    response: { 200: 'FloodlightConfiguration' },
    detail: {
      tags: ['floodlightConfigurations'],
      description: 'Updates an existing floodlight configuration.',
      operationId: 'dfareporting.floodlightConfigurations.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/floodlightConfigurations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightConfigurationsPatchParams,
    query: UserprofilesModel.dfareportingFloodlightConfigurationsPatchQuery,
    body: 'FloodlightConfiguration',
    response: { 200: 'FloodlightConfiguration' },
    detail: {
      tags: ['floodlightConfigurations'],
      description:
        'Updates an existing floodlight configuration. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightConfigurations.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/floodlightConfigurations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingFloodlightConfigurationsGetParams,
    query: UserprofilesModel.dfareportingFloodlightConfigurationsGetQuery,
    response: { 200: 'FloodlightConfiguration' },
    detail: {
      tags: ['floodlightConfigurations'],
      description: 'Gets one floodlight configuration by ID.',
      operationId: 'dfareporting.floodlightConfigurations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/languages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingLanguagesListParams,
    query: UserprofilesModel.dfareportingLanguagesListQuery,
    response: { 200: 'LanguagesListResponse' },
    detail: {
      tags: ['languages'],
      description: 'Retrieves a list of languages.',
      operationId: 'dfareporting.languages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/metros', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingMetrosListParams,
    query: UserprofilesModel.dfareportingMetrosListQuery,
    response: { 200: 'MetrosListResponse' },
    detail: {
      tags: ['metros'],
      description: 'Retrieves a list of metros.',
      operationId: 'dfareporting.metros.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/mobileApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingMobileAppsListParams,
    query: UserprofilesModel.dfareportingMobileAppsListQuery,
    response: { 200: 'MobileAppsListResponse' },
    detail: {
      tags: ['mobileApps'],
      description: 'Retrieves list of available mobile apps.',
      operationId: 'dfareporting.mobileApps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/mobileApps/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingMobileAppsGetParams,
    query: UserprofilesModel.dfareportingMobileAppsGetQuery,
    response: { 200: 'MobileApp' },
    detail: {
      tags: ['mobileApps'],
      description: 'Gets one mobile app by ID.',
      operationId: 'dfareporting.mobileApps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/mobileCarriers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingMobileCarriersListParams,
    query: UserprofilesModel.dfareportingMobileCarriersListQuery,
    response: { 200: 'MobileCarriersListResponse' },
    detail: {
      tags: ['mobileCarriers'],
      description: 'Retrieves a list of mobile carriers.',
      operationId: 'dfareporting.mobileCarriers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/mobileCarriers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingMobileCarriersGetParams,
    query: UserprofilesModel.dfareportingMobileCarriersGetQuery,
    response: { 200: 'MobileCarrier' },
    detail: {
      tags: ['mobileCarriers'],
      description: 'Gets one mobile carrier by ID.',
      operationId: 'dfareporting.mobileCarriers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/operatingSystemVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOperatingSystemVersionsListParams,
    query: UserprofilesModel.dfareportingOperatingSystemVersionsListQuery,
    response: { 200: 'OperatingSystemVersionsListResponse' },
    detail: {
      tags: ['operatingSystemVersions'],
      description: 'Retrieves a list of operating system versions.',
      operationId: 'dfareporting.operatingSystemVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/operatingSystemVersions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOperatingSystemVersionsGetParams,
    query: UserprofilesModel.dfareportingOperatingSystemVersionsGetQuery,
    response: { 200: 'OperatingSystemVersion' },
    detail: {
      tags: ['operatingSystemVersions'],
      description: 'Gets one operating system version by ID.',
      operationId: 'dfareporting.operatingSystemVersions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/operatingSystems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOperatingSystemsListParams,
    query: UserprofilesModel.dfareportingOperatingSystemsListQuery,
    response: { 200: 'OperatingSystemsListResponse' },
    detail: {
      tags: ['operatingSystems'],
      description: 'Retrieves a list of operating systems.',
      operationId: 'dfareporting.operatingSystems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/operatingSystems/:dartId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOperatingSystemsGetParams,
    query: UserprofilesModel.dfareportingOperatingSystemsGetQuery,
    response: { 200: 'OperatingSystem' },
    detail: {
      tags: ['operatingSystems'],
      description: 'Gets one operating system by DART ID.',
      operationId: 'dfareporting.operatingSystems.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placementGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementGroupsListParams,
    query: UserprofilesModel.dfareportingPlacementGroupsListQuery,
    response: { 200: 'PlacementGroupsListResponse' },
    detail: {
      tags: ['placementGroups'],
      description:
        'Retrieves a list of placement groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placementGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/placementGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementGroupsUpdateParams,
    query: UserprofilesModel.dfareportingPlacementGroupsUpdateQuery,
    body: 'PlacementGroup',
    response: { 200: 'PlacementGroup' },
    detail: {
      tags: ['placementGroups'],
      description: 'Updates an existing placement group.',
      operationId: 'dfareporting.placementGroups.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/placementGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementGroupsInsertParams,
    query: UserprofilesModel.dfareportingPlacementGroupsInsertQuery,
    body: 'PlacementGroup',
    response: { 200: 'PlacementGroup' },
    detail: {
      tags: ['placementGroups'],
      description: 'Inserts a new placement group.',
      operationId: 'dfareporting.placementGroups.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/placementGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementGroupsPatchParams,
    query: UserprofilesModel.dfareportingPlacementGroupsPatchQuery,
    body: 'PlacementGroup',
    response: { 200: 'PlacementGroup' },
    detail: {
      tags: ['placementGroups'],
      description: 'Updates an existing placement group. This method supports patch semantics.',
      operationId: 'dfareporting.placementGroups.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placementGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementGroupsGetParams,
    query: UserprofilesModel.dfareportingPlacementGroupsGetQuery,
    response: { 200: 'PlacementGroup' },
    detail: {
      tags: ['placementGroups'],
      description: 'Gets one placement group by ID.',
      operationId: 'dfareporting.placementGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placementStrategies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesListParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesListQuery,
    response: { 200: 'PlacementStrategiesListResponse' },
    detail: {
      tags: ['placementStrategies'],
      description:
        'Retrieves a list of placement strategies, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placementStrategies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/placementStrategies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesUpdateParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesUpdateQuery,
    body: 'PlacementStrategy',
    response: { 200: 'PlacementStrategy' },
    detail: {
      tags: ['placementStrategies'],
      description: 'Updates an existing placement strategy.',
      operationId: 'dfareporting.placementStrategies.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/placementStrategies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesInsertParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesInsertQuery,
    body: 'PlacementStrategy',
    response: { 200: 'PlacementStrategy' },
    detail: {
      tags: ['placementStrategies'],
      description: 'Inserts a new placement strategy.',
      operationId: 'dfareporting.placementStrategies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/placementStrategies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesPatchParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesPatchQuery,
    body: 'PlacementStrategy',
    response: { 200: 'PlacementStrategy' },
    detail: {
      tags: ['placementStrategies'],
      description: 'Updates an existing placement strategy. This method supports patch semantics.',
      operationId: 'dfareporting.placementStrategies.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placementStrategies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesGetParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesGetQuery,
    response: { 200: 'PlacementStrategy' },
    detail: {
      tags: ['placementStrategies'],
      description: 'Gets one placement strategy by ID.',
      operationId: 'dfareporting.placementStrategies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/placementStrategies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementStrategiesDeleteParams,
    query: UserprofilesModel.dfareportingPlacementStrategiesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['placementStrategies'],
      description: 'Deletes an existing placement strategy.',
      operationId: 'dfareporting.placementStrategies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsListParams,
    query: UserprofilesModel.dfareportingPlacementsListQuery,
    response: { 200: 'PlacementsListResponse' },
    detail: {
      tags: ['placements'],
      description:
        'Retrieves a list of placements, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placements.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/placements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsUpdateParams,
    query: UserprofilesModel.dfareportingPlacementsUpdateQuery,
    body: 'Placement',
    response: { 200: 'Placement' },
    detail: {
      tags: ['placements'],
      description: 'Updates an existing placement.',
      operationId: 'dfareporting.placements.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/placements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsInsertParams,
    query: UserprofilesModel.dfareportingPlacementsInsertQuery,
    body: 'Placement',
    response: { 200: 'Placement' },
    detail: {
      tags: ['placements'],
      description: 'Inserts a new placement.',
      operationId: 'dfareporting.placements.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/placements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsPatchParams,
    query: UserprofilesModel.dfareportingPlacementsPatchQuery,
    body: 'Placement',
    response: { 200: 'Placement' },
    detail: {
      tags: ['placements'],
      description: 'Updates an existing placement. This method supports patch semantics.',
      operationId: 'dfareporting.placements.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/placements/generatetags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsGeneratetagsParams,
    query: UserprofilesModel.dfareportingPlacementsGeneratetagsQuery,
    response: { 200: 'PlacementsGenerateTagsResponse' },
    detail: {
      tags: ['placements'],
      description: 'Generates tags for a placement.',
      operationId: 'dfareporting.placements.generatetags',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/placements/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlacementsGetParams,
    query: UserprofilesModel.dfareportingPlacementsGetQuery,
    response: { 200: 'Placement' },
    detail: {
      tags: ['placements'],
      description: 'Gets one placement by ID.',
      operationId: 'dfareporting.placements.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/platformTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlatformTypesListParams,
    query: UserprofilesModel.dfareportingPlatformTypesListQuery,
    response: { 200: 'PlatformTypesListResponse' },
    detail: {
      tags: ['platformTypes'],
      description: 'Retrieves a list of platform types.',
      operationId: 'dfareporting.platformTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/platformTypes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPlatformTypesGetParams,
    query: UserprofilesModel.dfareportingPlatformTypesGetQuery,
    response: { 200: 'PlatformType' },
    detail: {
      tags: ['platformTypes'],
      description: 'Gets one platform type by ID.',
      operationId: 'dfareporting.platformTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/postalCodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPostalCodesListParams,
    query: UserprofilesModel.dfareportingPostalCodesListQuery,
    response: { 200: 'PostalCodesListResponse' },
    detail: {
      tags: ['postalCodes'],
      description: 'Retrieves a list of postal codes.',
      operationId: 'dfareporting.postalCodes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/postalCodes/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingPostalCodesGetParams,
    query: UserprofilesModel.dfareportingPostalCodesGetQuery,
    response: { 200: 'PostalCode' },
    detail: {
      tags: ['postalCodes'],
      description: 'Gets one postal code by ID.',
      operationId: 'dfareporting.postalCodes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingProjectsListParams,
    query: UserprofilesModel.dfareportingProjectsListQuery,
    response: { 200: 'ProjectsListResponse' },
    detail: {
      tags: ['projects'],
      description: 'Retrieves a list of projects, possibly filtered. This method supports paging .',
      operationId: 'dfareporting.projects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingProjectsGetParams,
    query: UserprofilesModel.dfareportingProjectsGetQuery,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description: 'Gets one project by ID.',
      operationId: 'dfareporting.projects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/projects/:projectId/inventoryItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingInventoryItemsListParams,
    query: UserprofilesModel.dfareportingInventoryItemsListQuery,
    response: { 200: 'InventoryItemsListResponse' },
    detail: {
      tags: ['inventoryItems'],
      description:
        'Retrieves a list of inventory items, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.inventoryItems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/projects/:projectId/inventoryItems/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingInventoryItemsGetParams,
      query: UserprofilesModel.dfareportingInventoryItemsGetQuery,
      response: { 200: 'InventoryItem' },
      detail: {
        tags: ['inventoryItems'],
        description: 'Gets one inventory item by ID.',
        operationId: 'dfareporting.inventoryItems.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/projects/:projectId/orderDocuments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOrderDocumentsListParams,
    query: UserprofilesModel.dfareportingOrderDocumentsListQuery,
    response: { 200: 'OrderDocumentsListResponse' },
    detail: {
      tags: ['orderDocuments'],
      description:
        'Retrieves a list of order documents, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.orderDocuments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/projects/:projectId/orderDocuments/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingOrderDocumentsGetParams,
      query: UserprofilesModel.dfareportingOrderDocumentsGetQuery,
      response: { 200: 'OrderDocument' },
      detail: {
        tags: ['orderDocuments'],
        description: 'Gets one order document by ID.',
        operationId: 'dfareporting.orderDocuments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/projects/:projectId/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOrdersListParams,
    query: UserprofilesModel.dfareportingOrdersListQuery,
    response: { 200: 'OrdersListResponse' },
    detail: {
      tags: ['orders'],
      description: 'Retrieves a list of orders, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.orders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/projects/:projectId/orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingOrdersGetParams,
    query: UserprofilesModel.dfareportingOrdersGetQuery,
    response: { 200: 'Order' },
    detail: {
      tags: ['orders'],
      description: 'Gets one order by ID.',
      operationId: 'dfareporting.orders.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/regions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRegionsListParams,
    query: UserprofilesModel.dfareportingRegionsListQuery,
    response: { 200: 'RegionsListResponse' },
    detail: {
      tags: ['regions'],
      description: 'Retrieves a list of regions.',
      operationId: 'dfareporting.regions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/remarketingListShares', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListSharesUpdateParams,
    query: UserprofilesModel.dfareportingRemarketingListSharesUpdateQuery,
    body: 'RemarketingListShare',
    response: { 200: 'RemarketingListShare' },
    detail: {
      tags: ['remarketingListShares'],
      description: 'Updates an existing remarketing list share.',
      operationId: 'dfareporting.remarketingListShares.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/remarketingListShares', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListSharesPatchParams,
    query: UserprofilesModel.dfareportingRemarketingListSharesPatchQuery,
    body: 'RemarketingListShare',
    response: { 200: 'RemarketingListShare' },
    detail: {
      tags: ['remarketingListShares'],
      description:
        'Updates an existing remarketing list share. This method supports patch semantics.',
      operationId: 'dfareporting.remarketingListShares.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get(
    '/userprofiles/:profileId/remarketingListShares/:remarketingListId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingRemarketingListSharesGetParams,
      query: UserprofilesModel.dfareportingRemarketingListSharesGetQuery,
      response: { 200: 'RemarketingListShare' },
      detail: {
        tags: ['remarketingListShares'],
        description: 'Gets one remarketing list share by remarketing list ID.',
        operationId: 'dfareporting.remarketingListShares.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
            Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/remarketingLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListsListParams,
    query: UserprofilesModel.dfareportingRemarketingListsListQuery,
    response: { 200: 'RemarketingListsListResponse' },
    detail: {
      tags: ['remarketingLists'],
      description:
        'Retrieves a list of remarketing lists, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.remarketingLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/remarketingLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListsUpdateParams,
    query: UserprofilesModel.dfareportingRemarketingListsUpdateQuery,
    body: 'RemarketingList',
    response: { 200: 'RemarketingList' },
    detail: {
      tags: ['remarketingLists'],
      description: 'Updates an existing remarketing list.',
      operationId: 'dfareporting.remarketingLists.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/remarketingLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListsInsertParams,
    query: UserprofilesModel.dfareportingRemarketingListsInsertQuery,
    body: 'RemarketingList',
    response: { 200: 'RemarketingList' },
    detail: {
      tags: ['remarketingLists'],
      description: 'Inserts a new remarketing list.',
      operationId: 'dfareporting.remarketingLists.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/remarketingLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListsPatchParams,
    query: UserprofilesModel.dfareportingRemarketingListsPatchQuery,
    body: 'RemarketingList',
    response: { 200: 'RemarketingList' },
    detail: {
      tags: ['remarketingLists'],
      description: 'Updates an existing remarketing list. This method supports patch semantics.',
      operationId: 'dfareporting.remarketingLists.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/remarketingLists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingRemarketingListsGetParams,
    query: UserprofilesModel.dfareportingRemarketingListsGetQuery,
    response: { 200: 'RemarketingList' },
    detail: {
      tags: ['remarketingLists'],
      description: 'Gets one remarketing list by ID.',
      operationId: 'dfareporting.remarketingLists.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsListParams,
    query: UserprofilesModel.dfareportingReportsListQuery,
    response: { 200: 'ReportList' },
    detail: {
      tags: ['reports'],
      description: 'Retrieves list of reports.',
      operationId: 'dfareporting.reports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/reports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsInsertParams,
    query: UserprofilesModel.dfareportingReportsInsertQuery,
    body: 'Report',
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Creates a report.',
      operationId: 'dfareporting.reports.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .post(
    '/userprofiles/:profileId/reports/compatiblefields/query',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UserprofilesModel.dfareportingReportsCompatibleFieldsQueryParams,
      query: UserprofilesModel.dfareportingReportsCompatibleFieldsQueryQuery,
      body: 'Report',
      response: { 200: 'CompatibleFields' },
      detail: {
        tags: ['reports'],
        description:
          'Returns the fields that are compatible to be selected in the respective sections of a report criteria, given the fields already selected in the input report and user permissions.',
        operationId: 'dfareporting.reports.compatibleFields.query',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
            Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
          },
        ],
      },
    },
  )
  .get('/userprofiles/:profileId/reports/:reportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsGetParams,
    query: UserprofilesModel.dfareportingReportsGetQuery,
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Retrieves a report by its ID.',
      operationId: 'dfareporting.reports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/reports/:reportId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsUpdateParams,
    query: UserprofilesModel.dfareportingReportsUpdateQuery,
    body: 'Report',
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Updates a report.',
      operationId: 'dfareporting.reports.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/reports/:reportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsDeleteParams,
    query: UserprofilesModel.dfareportingReportsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['reports'],
      description: 'Deletes a report by its ID.',
      operationId: 'dfareporting.reports.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/reports/:reportId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsPatchParams,
    query: UserprofilesModel.dfareportingReportsPatchQuery,
    body: 'Report',
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Updates an existing report. This method supports patch semantics.',
      operationId: 'dfareporting.reports.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/reports/:reportId/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsFilesListParams,
    query: UserprofilesModel.dfareportingReportsFilesListQuery,
    response: { 200: 'FileList' },
    detail: {
      tags: ['reports'],
      description: 'Lists files for a report.',
      operationId: 'dfareporting.reports.files.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/reports/:reportId/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsFilesGetParams,
    query: UserprofilesModel.dfareportingReportsFilesGetQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['reports'],
      description:
        'Retrieves a report file by its report ID and file ID. This method supports media download.',
      operationId: 'dfareporting.reports.files.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/reports/:reportId/run', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingReportsRunParams,
    query: UserprofilesModel.dfareportingReportsRunQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['reports'],
      description: 'Runs a report.',
      operationId: 'dfareporting.reports.run',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSitesListParams,
    query: UserprofilesModel.dfareportingSitesListQuery,
    response: { 200: 'SitesListResponse' },
    detail: {
      tags: ['sites'],
      description: 'Retrieves a list of sites, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.sites.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/sites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSitesUpdateParams,
    query: UserprofilesModel.dfareportingSitesUpdateQuery,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      description: 'Updates an existing site.',
      operationId: 'dfareporting.sites.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/sites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSitesInsertParams,
    query: UserprofilesModel.dfareportingSitesInsertQuery,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      description: 'Inserts a new site.',
      operationId: 'dfareporting.sites.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/sites', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSitesPatchParams,
    query: UserprofilesModel.dfareportingSitesPatchQuery,
    body: 'Site',
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      description: 'Updates an existing site. This method supports patch semantics.',
      operationId: 'dfareporting.sites.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/sites/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSitesGetParams,
    query: UserprofilesModel.dfareportingSitesGetQuery,
    response: { 200: 'Site' },
    detail: {
      tags: ['sites'],
      description: 'Gets one site by ID.',
      operationId: 'dfareporting.sites.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/sizes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSizesListParams,
    query: UserprofilesModel.dfareportingSizesListQuery,
    response: { 200: 'SizesListResponse' },
    detail: {
      tags: ['sizes'],
      description:
        'Retrieves a list of sizes, possibly filtered. Retrieved sizes are globally unique and may include values not currently in use by your account. Due to this, the list of sizes returned by this method may differ from the list seen in the Trafficking UI.',
      operationId: 'dfareporting.sizes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/sizes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSizesInsertParams,
    query: UserprofilesModel.dfareportingSizesInsertQuery,
    body: 'Size',
    response: { 200: 'Size' },
    detail: {
      tags: ['sizes'],
      description: 'Inserts a new size.',
      operationId: 'dfareporting.sizes.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/sizes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSizesGetParams,
    query: UserprofilesModel.dfareportingSizesGetQuery,
    response: { 200: 'Size' },
    detail: {
      tags: ['sizes'],
      description: 'Gets one size by ID.',
      operationId: 'dfareporting.sizes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/subaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSubaccountsListParams,
    query: UserprofilesModel.dfareportingSubaccountsListQuery,
    response: { 200: 'SubaccountsListResponse' },
    detail: {
      tags: ['subaccounts'],
      description: 'Gets a list of subaccounts, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.subaccounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/subaccounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSubaccountsUpdateParams,
    query: UserprofilesModel.dfareportingSubaccountsUpdateQuery,
    body: 'Subaccount',
    response: { 200: 'Subaccount' },
    detail: {
      tags: ['subaccounts'],
      description: 'Updates an existing subaccount.',
      operationId: 'dfareporting.subaccounts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/subaccounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSubaccountsInsertParams,
    query: UserprofilesModel.dfareportingSubaccountsInsertQuery,
    body: 'Subaccount',
    response: { 200: 'Subaccount' },
    detail: {
      tags: ['subaccounts'],
      description: 'Inserts a new subaccount.',
      operationId: 'dfareporting.subaccounts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/subaccounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSubaccountsPatchParams,
    query: UserprofilesModel.dfareportingSubaccountsPatchQuery,
    body: 'Subaccount',
    response: { 200: 'Subaccount' },
    detail: {
      tags: ['subaccounts'],
      description: 'Updates an existing subaccount. This method supports patch semantics.',
      operationId: 'dfareporting.subaccounts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/subaccounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingSubaccountsGetParams,
    query: UserprofilesModel.dfareportingSubaccountsGetQuery,
    response: { 200: 'Subaccount' },
    detail: {
      tags: ['subaccounts'],
      description: 'Gets one subaccount by ID.',
      operationId: 'dfareporting.subaccounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/targetableRemarketingLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetableRemarketingListsListParams,
    query: UserprofilesModel.dfareportingTargetableRemarketingListsListQuery,
    response: { 200: 'TargetableRemarketingListsListResponse' },
    detail: {
      tags: ['targetableRemarketingLists'],
      description:
        'Retrieves a list of targetable remarketing lists, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.targetableRemarketingLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/targetableRemarketingLists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetableRemarketingListsGetParams,
    query: UserprofilesModel.dfareportingTargetableRemarketingListsGetQuery,
    response: { 200: 'TargetableRemarketingList' },
    detail: {
      tags: ['targetableRemarketingLists'],
      description: 'Gets one remarketing list by ID.',
      operationId: 'dfareporting.targetableRemarketingLists.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/targetingTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetingTemplatesListParams,
    query: UserprofilesModel.dfareportingTargetingTemplatesListQuery,
    response: { 200: 'TargetingTemplatesListResponse' },
    detail: {
      tags: ['targetingTemplates'],
      description:
        'Retrieves a list of targeting templates, optionally filtered. This method supports paging.',
      operationId: 'dfareporting.targetingTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/targetingTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetingTemplatesUpdateParams,
    query: UserprofilesModel.dfareportingTargetingTemplatesUpdateQuery,
    body: 'TargetingTemplate',
    response: { 200: 'TargetingTemplate' },
    detail: {
      tags: ['targetingTemplates'],
      description: 'Updates an existing targeting template.',
      operationId: 'dfareporting.targetingTemplates.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/targetingTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetingTemplatesInsertParams,
    query: UserprofilesModel.dfareportingTargetingTemplatesInsertQuery,
    body: 'TargetingTemplate',
    response: { 200: 'TargetingTemplate' },
    detail: {
      tags: ['targetingTemplates'],
      description: 'Inserts a new targeting template.',
      operationId: 'dfareporting.targetingTemplates.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/targetingTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetingTemplatesPatchParams,
    query: UserprofilesModel.dfareportingTargetingTemplatesPatchQuery,
    body: 'TargetingTemplate',
    response: { 200: 'TargetingTemplate' },
    detail: {
      tags: ['targetingTemplates'],
      description: 'Updates an existing targeting template. This method supports patch semantics.',
      operationId: 'dfareporting.targetingTemplates.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/targetingTemplates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingTargetingTemplatesGetParams,
    query: UserprofilesModel.dfareportingTargetingTemplatesGetQuery,
    response: { 200: 'TargetingTemplate' },
    detail: {
      tags: ['targetingTemplates'],
      description: 'Gets one targeting template by ID.',
      operationId: 'dfareporting.targetingTemplates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRolePermissionGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolePermissionGroupsListParams,
    query: UserprofilesModel.dfareportingUserRolePermissionGroupsListQuery,
    response: { 200: 'UserRolePermissionGroupsListResponse' },
    detail: {
      tags: ['userRolePermissionGroups'],
      description: 'Gets a list of all supported user role permission groups.',
      operationId: 'dfareporting.userRolePermissionGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRolePermissionGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolePermissionGroupsGetParams,
    query: UserprofilesModel.dfareportingUserRolePermissionGroupsGetQuery,
    response: { 200: 'UserRolePermissionGroup' },
    detail: {
      tags: ['userRolePermissionGroups'],
      description: 'Gets one user role permission group by ID.',
      operationId: 'dfareporting.userRolePermissionGroups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRolePermissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolePermissionsListParams,
    query: UserprofilesModel.dfareportingUserRolePermissionsListQuery,
    response: { 200: 'UserRolePermissionsListResponse' },
    detail: {
      tags: ['userRolePermissions'],
      description: 'Gets a list of user role permissions, possibly filtered.',
      operationId: 'dfareporting.userRolePermissions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRolePermissions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolePermissionsGetParams,
    query: UserprofilesModel.dfareportingUserRolePermissionsGetQuery,
    response: { 200: 'UserRolePermission' },
    detail: {
      tags: ['userRolePermissions'],
      description: 'Gets one user role permission by ID.',
      operationId: 'dfareporting.userRolePermissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRoles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesListParams,
    query: UserprofilesModel.dfareportingUserRolesListQuery,
    response: { 200: 'UserRolesListResponse' },
    detail: {
      tags: ['userRoles'],
      description:
        'Retrieves a list of user roles, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.userRoles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .put('/userprofiles/:profileId/userRoles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesUpdateParams,
    query: UserprofilesModel.dfareportingUserRolesUpdateQuery,
    body: 'UserRole',
    response: { 200: 'UserRole' },
    detail: {
      tags: ['userRoles'],
      description: 'Updates an existing user role.',
      operationId: 'dfareporting.userRoles.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .post('/userprofiles/:profileId/userRoles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesInsertParams,
    query: UserprofilesModel.dfareportingUserRolesInsertQuery,
    body: 'UserRole',
    response: { 200: 'UserRole' },
    detail: {
      tags: ['userRoles'],
      description: 'Inserts a new user role.',
      operationId: 'dfareporting.userRoles.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .patch('/userprofiles/:profileId/userRoles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesPatchParams,
    query: UserprofilesModel.dfareportingUserRolesPatchQuery,
    body: 'UserRole',
    response: { 200: 'UserRole' },
    detail: {
      tags: ['userRoles'],
      description: 'Updates an existing user role. This method supports patch semantics.',
      operationId: 'dfareporting.userRoles.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/userRoles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesGetParams,
    query: UserprofilesModel.dfareportingUserRolesGetQuery,
    response: { 200: 'UserRole' },
    detail: {
      tags: ['userRoles'],
      description: 'Gets one user role by ID.',
      operationId: 'dfareporting.userRoles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .delete('/userprofiles/:profileId/userRoles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingUserRolesDeleteParams,
    query: UserprofilesModel.dfareportingUserRolesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['userRoles'],
      description: 'Deletes an existing user role.',
      operationId: 'dfareporting.userRoles.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/videoFormats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingVideoFormatsListParams,
    query: UserprofilesModel.dfareportingVideoFormatsListQuery,
    response: { 200: 'VideoFormatsListResponse' },
    detail: {
      tags: ['videoFormats'],
      description: 'Lists available video formats.',
      operationId: 'dfareporting.videoFormats.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
  .get('/userprofiles/:profileId/videoFormats/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserprofilesModel.dfareportingVideoFormatsGetParams,
    query: UserprofilesModel.dfareportingVideoFormatsGetQuery,
    response: { 200: 'VideoFormat' },
    detail: {
      tags: ['videoFormats'],
      description: 'Gets one video format by ID.',
      operationId: 'dfareporting.videoFormats.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
    },
  })
