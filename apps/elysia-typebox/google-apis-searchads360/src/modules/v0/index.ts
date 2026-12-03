import { Elysia } from 'elysia'
import {
  GoogleAdsSearchads360V0CommonAgeRangeInfoSchema,
  GoogleAdsSearchads360V0CommonCustomParameterSchema,
  GoogleAdsSearchads360V0CommonDeviceInfoSchema,
  GoogleAdsSearchads360V0CommonEnhancedCpcSchema,
  GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema,
  GoogleAdsSearchads360V0CommonGenderInfoSchema,
  GoogleAdsSearchads360V0CommonKeywordInfoSchema,
  GoogleAdsSearchads360V0CommonLanguageInfoSchema,
  GoogleAdsSearchads360V0CommonListingGroupInfoSchema,
  GoogleAdsSearchads360V0CommonLocationGroupInfoSchema,
  GoogleAdsSearchads360V0CommonLocationInfoSchema,
  GoogleAdsSearchads360V0CommonManualCpaSchema,
  GoogleAdsSearchads360V0CommonManualCpcSchema,
  GoogleAdsSearchads360V0CommonManualCpmSchema,
  GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
  GoogleAdsSearchads360V0CommonMaximizeConversionsSchema,
  GoogleAdsSearchads360V0CommonMetricsSchema,
  GoogleAdsSearchads360V0CommonPercentCpcSchema,
  GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema,
  GoogleAdsSearchads360V0CommonSegmentsSchema,
  GoogleAdsSearchads360V0CommonTargetCpaSchema,
  GoogleAdsSearchads360V0CommonTargetCpmSchema,
  GoogleAdsSearchads360V0CommonTargetImpressionShareSchema,
  GoogleAdsSearchads360V0CommonTargetOutrankShareSchema,
  GoogleAdsSearchads360V0CommonTargetRestrictionSchema,
  GoogleAdsSearchads360V0CommonTargetRoasSchema,
  GoogleAdsSearchads360V0CommonTargetSpendSchema,
  GoogleAdsSearchads360V0CommonTargetingSettingSchema,
  GoogleAdsSearchads360V0CommonTextLabelSchema,
  GoogleAdsSearchads360V0CommonUserListInfoSchema,
  GoogleAdsSearchads360V0CommonValueSchema,
  GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema,
  GoogleAdsSearchads360V0CommonWebpageInfoSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema,
  GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema,
  GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema,
  GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema,
  GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema,
  GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema,
  GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema,
  GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema,
  GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema,
  GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema,
  GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema,
  GoogleAdsSearchads360V0ResourcesAdSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupAdSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema,
  GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema,
  GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema,
  GoogleAdsSearchads360V0ResourcesBiddingStrategySchema,
  GoogleAdsSearchads360V0ResourcesCampaignSchema,
  GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema,
  GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema,
  GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema,
  GoogleAdsSearchads360V0ResourcesCampaignLabelSchema,
  GoogleAdsSearchads360V0ResourcesConversionActionSchema,
  GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema,
  GoogleAdsSearchads360V0ResourcesCustomColumnSchema,
  GoogleAdsSearchads360V0ResourcesCustomerSchema,
  GoogleAdsSearchads360V0ResourcesCustomerClientSchema,
  GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema,
  GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema,
  GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema,
  GoogleAdsSearchads360V0ResourcesGenderViewSchema,
  GoogleAdsSearchads360V0ResourcesKeywordViewSchema,
  GoogleAdsSearchads360V0ResourcesLabelSchema,
  GoogleAdsSearchads360V0ResourcesLocationViewSchema,
  GoogleAdsSearchads360V0ResourcesProductGroupViewSchema,
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ResourcesUserListSchema,
  GoogleAdsSearchads360V0ResourcesWebpageViewSchema,
  GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchAds360RowSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from '../../components/schemas'
import { V0Model } from './model'

export const v0 = new Elysia()
  .model({
    GoogleAdsSearchads360V0CommonAgeRangeInfo: GoogleAdsSearchads360V0CommonAgeRangeInfoSchema,
    GoogleAdsSearchads360V0CommonCustomParameter:
      GoogleAdsSearchads360V0CommonCustomParameterSchema,
    GoogleAdsSearchads360V0CommonDeviceInfo: GoogleAdsSearchads360V0CommonDeviceInfoSchema,
    GoogleAdsSearchads360V0CommonEnhancedCpc: GoogleAdsSearchads360V0CommonEnhancedCpcSchema,
    GoogleAdsSearchads360V0CommonFrequencyCapEntry:
      GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema,
    GoogleAdsSearchads360V0CommonGenderInfo: GoogleAdsSearchads360V0CommonGenderInfoSchema,
    GoogleAdsSearchads360V0CommonKeywordInfo: GoogleAdsSearchads360V0CommonKeywordInfoSchema,
    GoogleAdsSearchads360V0CommonLanguageInfo: GoogleAdsSearchads360V0CommonLanguageInfoSchema,
    GoogleAdsSearchads360V0CommonListingGroupInfo:
      GoogleAdsSearchads360V0CommonListingGroupInfoSchema,
    GoogleAdsSearchads360V0CommonLocationGroupInfo:
      GoogleAdsSearchads360V0CommonLocationGroupInfoSchema,
    GoogleAdsSearchads360V0CommonLocationInfo: GoogleAdsSearchads360V0CommonLocationInfoSchema,
    GoogleAdsSearchads360V0CommonManualCpa: GoogleAdsSearchads360V0CommonManualCpaSchema,
    GoogleAdsSearchads360V0CommonManualCpc: GoogleAdsSearchads360V0CommonManualCpcSchema,
    GoogleAdsSearchads360V0CommonManualCpm: GoogleAdsSearchads360V0CommonManualCpmSchema,
    GoogleAdsSearchads360V0CommonMaximizeConversionValue:
      GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
    GoogleAdsSearchads360V0CommonMaximizeConversions:
      GoogleAdsSearchads360V0CommonMaximizeConversionsSchema,
    GoogleAdsSearchads360V0CommonMetrics: GoogleAdsSearchads360V0CommonMetricsSchema,
    GoogleAdsSearchads360V0CommonPercentCpc: GoogleAdsSearchads360V0CommonPercentCpcSchema,
    GoogleAdsSearchads360V0CommonRealTimeBiddingSetting:
      GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema,
    GoogleAdsSearchads360V0CommonSegments: GoogleAdsSearchads360V0CommonSegmentsSchema,
    GoogleAdsSearchads360V0CommonTargetCpa: GoogleAdsSearchads360V0CommonTargetCpaSchema,
    GoogleAdsSearchads360V0CommonTargetCpm: GoogleAdsSearchads360V0CommonTargetCpmSchema,
    GoogleAdsSearchads360V0CommonTargetImpressionShare:
      GoogleAdsSearchads360V0CommonTargetImpressionShareSchema,
    GoogleAdsSearchads360V0CommonTargetOutrankShare:
      GoogleAdsSearchads360V0CommonTargetOutrankShareSchema,
    GoogleAdsSearchads360V0CommonTargetRestriction:
      GoogleAdsSearchads360V0CommonTargetRestrictionSchema,
    GoogleAdsSearchads360V0CommonTargetRoas: GoogleAdsSearchads360V0CommonTargetRoasSchema,
    GoogleAdsSearchads360V0CommonTargetSpend: GoogleAdsSearchads360V0CommonTargetSpendSchema,
    GoogleAdsSearchads360V0CommonTargetingSetting:
      GoogleAdsSearchads360V0CommonTargetingSettingSchema,
    GoogleAdsSearchads360V0CommonTextLabel: GoogleAdsSearchads360V0CommonTextLabelSchema,
    GoogleAdsSearchads360V0CommonUserListInfo: GoogleAdsSearchads360V0CommonUserListInfoSchema,
    GoogleAdsSearchads360V0CommonValue: GoogleAdsSearchads360V0CommonValueSchema,
    GoogleAdsSearchads360V0CommonWebpageConditionInfo:
      GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema,
    GoogleAdsSearchads360V0CommonWebpageInfo: GoogleAdsSearchads360V0CommonWebpageInfoSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo:
      GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema,
    GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting:
      GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema,
    GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting:
      GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema,
    GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings:
      GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema,
    GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting:
      GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema,
    GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization:
      GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema,
    GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting:
      GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema,
    GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting:
      GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema,
    GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings:
      GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema,
    GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings:
      GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema,
    GoogleAdsSearchads360V0ResourcesConversionActionValueSettings:
      GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema,
    GoogleAdsSearchads360V0ResourcesAd: GoogleAdsSearchads360V0ResourcesAdSchema,
    GoogleAdsSearchads360V0ResourcesAdGroup: GoogleAdsSearchads360V0ResourcesAdGroupSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupAd: GoogleAdsSearchads360V0ResourcesAdGroupAdSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupAdLabel:
      GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupAudienceView:
      GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupBidModifier:
      GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupCriterion:
      GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel:
      GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema,
    GoogleAdsSearchads360V0ResourcesAdGroupLabel:
      GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema,
    GoogleAdsSearchads360V0ResourcesAgeRangeView:
      GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema,
    GoogleAdsSearchads360V0ResourcesBiddingStrategy:
      GoogleAdsSearchads360V0ResourcesBiddingStrategySchema,
    GoogleAdsSearchads360V0ResourcesCampaign: GoogleAdsSearchads360V0ResourcesCampaignSchema,
    GoogleAdsSearchads360V0ResourcesCampaignAudienceView:
      GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema,
    GoogleAdsSearchads360V0ResourcesCampaignBudget:
      GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema,
    GoogleAdsSearchads360V0ResourcesCampaignCriterion:
      GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema,
    GoogleAdsSearchads360V0ResourcesCampaignLabel:
      GoogleAdsSearchads360V0ResourcesCampaignLabelSchema,
    GoogleAdsSearchads360V0ResourcesConversionAction:
      GoogleAdsSearchads360V0ResourcesConversionActionSchema,
    GoogleAdsSearchads360V0ResourcesConversionTrackingSetting:
      GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema,
    GoogleAdsSearchads360V0ResourcesCustomColumn:
      GoogleAdsSearchads360V0ResourcesCustomColumnSchema,
    GoogleAdsSearchads360V0ResourcesCustomer: GoogleAdsSearchads360V0ResourcesCustomerSchema,
    GoogleAdsSearchads360V0ResourcesCustomerClient:
      GoogleAdsSearchads360V0ResourcesCustomerClientSchema,
    GoogleAdsSearchads360V0ResourcesCustomerManagerLink:
      GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema,
    GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting:
      GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema,
    GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView:
      GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema,
    GoogleAdsSearchads360V0ResourcesGenderView: GoogleAdsSearchads360V0ResourcesGenderViewSchema,
    GoogleAdsSearchads360V0ResourcesKeywordView: GoogleAdsSearchads360V0ResourcesKeywordViewSchema,
    GoogleAdsSearchads360V0ResourcesLabel: GoogleAdsSearchads360V0ResourcesLabelSchema,
    GoogleAdsSearchads360V0ResourcesLocationView:
      GoogleAdsSearchads360V0ResourcesLocationViewSchema,
    GoogleAdsSearchads360V0ResourcesProductGroupView:
      GoogleAdsSearchads360V0ResourcesProductGroupViewSchema,
    GoogleAdsSearchads360V0ResourcesSearchAds360Field:
      GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
    GoogleAdsSearchads360V0ResourcesUserList: GoogleAdsSearchads360V0ResourcesUserListSchema,
    GoogleAdsSearchads360V0ResourcesWebpageView: GoogleAdsSearchads360V0ResourcesWebpageViewSchema,
    GoogleAdsSearchads360V0ServicesCustomColumnHeader:
      GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema,
    GoogleAdsSearchads360V0ServicesListCustomColumnsResponse:
      GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
    GoogleAdsSearchads360V0ServicesSearchAds360Row:
      GoogleAdsSearchads360V0ServicesSearchAds360RowSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360Request:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360Response:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema,
    GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse:
      GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
  })
  .get('/v0/customers/:customerId/customColumns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.searchads360CustomersCustomColumnsListParams,
    query: V0Model.searchads360CustomersCustomColumnsListQuery,
    response: { 200: 'GoogleAdsSearchads360V0ServicesListCustomColumnsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Returns all the custom columns associated with the customer in full detail.',
      operationId: 'searchads360.customers.customColumns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/v0/customers/:customerId/searchAds360:search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.searchads360CustomersSearchAds360SearchParams,
    query: V0Model.searchads360CustomersSearchAds360SearchQuery,
    body: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360Request',
    response: { 200: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360Response' },
    detail: {
      tags: ['customers'],
      description:
        'Returns all rows that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.customers.searchAds360.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/v0/customers/:customerId/searchAds360:searchStream', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.searchads360CustomersSearchAds360SearchStreamParams,
    query: V0Model.searchads360CustomersSearchAds360SearchStreamQuery,
    body: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest',
    response: { 200: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Returns all rows that match the search stream query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.customers.searchAds360.searchStream',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/v0/searchAds360Fields:search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V0Model.searchads360SearchAds360FieldsSearchQuery,
    body: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest',
    response: { 200: 'GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse' },
    detail: {
      tags: ['searchAds360Fields'],
      description:
        'Returns all fields that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.searchAds360Fields.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .get('/v0/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.searchads360SearchAds360FieldsGetParams,
    query: V0Model.searchads360SearchAds360FieldsGetQuery,
    response: { 200: 'GoogleAdsSearchads360V0ResourcesSearchAds360Field' },
    detail: {
      tags: ['searchAds360Fields'],
      description:
        'Returns just the requested field. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.searchAds360Fields.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
