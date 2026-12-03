import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleAnalyticsAdminV1betaAccessDateRangeSchema,
  GoogleAnalyticsAdminV1betaAccessDimensionSchema,
  GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
  GoogleAnalyticsAdminV1betaAccessMetricSchema,
  GoogleAnalyticsAdminV1betaAccessOrderBySchema,
  GoogleAnalyticsAdminV1betaAccountSchema,
  GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema,
  GoogleAnalyticsAdminV1betaConversionEventSchema,
  GoogleAnalyticsAdminV1betaCustomDimensionSchema,
  GoogleAnalyticsAdminV1betaCustomMetricSchema,
  GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamSchema,
  GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
  GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
  GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
  GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
  GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
  GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
  GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
  GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
  GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
  GoogleAnalyticsAdminV1betaPropertySchema,
  GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
  GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema,
  GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaAccountSummaries: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'showDeleted?': 'boolean',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsProvisionAccountTicket: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'account?': GoogleAnalyticsAdminV1betaAccountSchema.describe('The account to create.'),
        'redirectUri?': type('string').describe(
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaProperties: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'showDeleted?': 'boolean',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaProperties: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'account?': type('string').describe(
          'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
        ),
        'createTime?': type('string').describe(
          'Output only. Time when the entity was originally created.',
        ),
        'currencyCode?': type('string').describe(
          'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
        ),
        'deleteTime?': type('string').describe(
          'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
        ),
        'displayName?': type('string').describe(
          'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
        ),
        'expireTime?': type('string').describe(
          'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
        ),
        'industryCategory?': type
          .enumerated(
            'INDUSTRY_CATEGORY_UNSPECIFIED',
            'AUTOMOTIVE',
            'BUSINESS_AND_INDUSTRIAL_MARKETS',
            'FINANCE',
            'HEALTHCARE',
            'TECHNOLOGY',
            'TRAVEL',
            'OTHER',
            'ARTS_AND_ENTERTAINMENT',
            'BEAUTY_AND_FITNESS',
            'BOOKS_AND_LITERATURE',
            'FOOD_AND_DRINK',
            'GAMES',
            'HOBBIES_AND_LEISURE',
            'HOME_AND_GARDEN',
            'INTERNET_AND_TELECOM',
            'LAW_AND_GOVERNMENT',
            'NEWS',
            'ONLINE_COMMUNITIES',
            'PEOPLE_AND_SOCIETY',
            'PETS_AND_ANIMALS',
            'REAL_ESTATE',
            'REFERENCE',
            'SCIENCE',
            'SPORTS',
            'JOBS_AND_EDUCATION',
            'SHOPPING',
          )
          .describe('Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK'),
        'name?': type('string').describe(
          'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
        ),
        'parent?': type('string').describe(
          'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
        ),
        'propertyType?': type(
          "'PROPERTY_TYPE_UNSPECIFIED' | 'PROPERTY_TYPE_ORDINARY' | 'PROPERTY_TYPE_SUBPROPERTY' | 'PROPERTY_TYPE_ROLLUP'",
        ).describe(
          'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
        ),
        'serviceLevel?': type(
          "'SERVICE_LEVEL_UNSPECIFIED' | 'GOOGLE_ANALYTICS_STANDARD' | 'GOOGLE_ANALYTICS_360'",
        ).describe(
          'Output only. The Google Analytics service level that applies to this property.',
        ),
        'timeZone?': type('string').describe(
          'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
        ),
        'updateTime?': type('string').describe(
          'Output only. Time when entity payload fields were last updated.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountSearchChangeHistoryEvents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        account: 'string',
        'action?': type("'ACTION_TYPE_UNSPECIFIED' | 'CREATED' | 'UPDATED' | 'DELETED'")
          .array()
          .describe(
            'Optional. If set, only return changes that match one or more of these types of actions.',
          ),
        'actorEmail?': type('string[]').describe(
          'Optional. If set, only return changes if they are made by a user in this list.',
        ),
        'earliestChangeTime?': type('string').describe(
          'Optional. If set, only return changes made after this time (inclusive).',
        ),
        'latestChangeTime?': type('string').describe(
          'Optional. If set, only return changes made before this time (inclusive).',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
        ),
        'pageToken?': type('string').describe(
          'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
        ),
        'property?': type('string').describe(
          'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
        ),
        'resourceType?': type(
          "'CHANGE_HISTORY_RESOURCE_TYPE_UNSPECIFIED' | 'ACCOUNT' | 'PROPERTY' | 'FIREBASE_LINK' | 'GOOGLE_ADS_LINK' | 'GOOGLE_SIGNALS_SETTINGS' | 'CONVERSION_EVENT' | 'MEASUREMENT_PROTOCOL_SECRET' | 'DATA_RETENTION_SETTINGS' | 'DISPLAY_VIDEO_360_ADVERTISER_LINK' | 'DISPLAY_VIDEO_360_ADVERTISER_LINK_PROPOSAL' | 'DATA_STREAM' | 'ATTRIBUTION_SETTINGS'",
        )
          .array()
          .describe(
            'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
          ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaEntityRunAccessReport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        entity: 'string',
        'dateRanges?': type(GoogleAnalyticsAdminV1betaAccessDateRangeSchema)
          .array()
          .describe(
            'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
          ),
        'dimensionFilter?': GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.describe(
          'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
        ),
        'dimensions?': type(GoogleAnalyticsAdminV1betaAccessDimensionSchema)
          .array()
          .describe(
            'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
          ),
        'limit?': type('string').describe(
          "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
        ),
        'metricFilter?': GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.describe(
          "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
        ),
        'metrics?': type(GoogleAnalyticsAdminV1betaAccessMetricSchema)
          .array()
          .describe(
            'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
          ),
        'offset?': type('string').describe(
          'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
        ),
        'orderBys?': type(GoogleAnalyticsAdminV1betaAccessOrderBySchema)
          .array()
          .describe('Specifies how rows are ordered in the response.'),
        'returnEntityQuota?': type('boolean').describe(
          "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
        ),
        'timeZone?': type('string').describe(
          'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'adsPersonalizationEnabled?': type('boolean').describe(
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
        ),
        'canManageClients?': type('boolean').describe(
          'Output only. If true, this link is for a Google Ads manager account.',
        ),
        'createTime?': type('string').describe(
          'Output only. Time when this link was originally created.',
        ),
        'creatorEmailAddress?': type('string').describe(
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        ),
        'customerId?': type('string').describe('Immutable. Google Ads customer ID.'),
        'updateTime?': type('string').describe(
          'Output only. Time when this link was last updated.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameArchive: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentConversionEvents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentConversionEvents: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. Time when this conversion event was created in the property.',
        ),
        'custom?': type('boolean').describe(
          'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
        ),
        'deletable?': type('boolean').describe(
          'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
        ),
        'eventName?': type('string').describe(
          "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
        ),
        'name?': type('string').describe(
          'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaConversionEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCustomDimensions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentCustomDimensions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'description?': type('string').describe(
          'Optional. Description for this custom dimension. Max length of 150 characters.',
        ),
        'disallowAdsPersonalization?': type('boolean').describe(
          'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
        ),
        'displayName?': type('string').describe(
          'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
        ),
        'name?': type('string').describe(
          'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
        ),
        'parameterName?': type('string').describe(
          'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
        ),
        'scope?': type("'DIMENSION_SCOPE_UNSPECIFIED' | 'EVENT' | 'USER' | 'ITEM'").describe(
          'Required. Immutable. The scope of this dimension.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomDimensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCustomMetrics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentCustomMetrics: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'description?': type('string').describe(
          'Optional. Description for this custom dimension. Max length of 150 characters.',
        ),
        'displayName?': type('string').describe(
          'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
        ),
        'measurementUnit?': type(
          "'MEASUREMENT_UNIT_UNSPECIFIED' | 'STANDARD' | 'CURRENCY' | 'FEET' | 'METERS' | 'KILOMETERS' | 'MILES' | 'MILLISECONDS' | 'SECONDS' | 'MINUTES' | 'HOURS'",
        ).describe("Required. The type for the custom metric's value."),
        'name?': type('string').describe(
          'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
        ),
        'parameterName?': type('string').describe(
          'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
        ),
        'restrictedMetricType?': type(
          "'RESTRICTED_METRIC_TYPE_UNSPECIFIED' | 'COST_DATA' | 'REVENUE_DATA'",
        )
          .array()
          .describe(
            'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
          ),
        'scope?': type("'METRIC_SCOPE_UNSPECIFIED' | 'EVENT'").describe(
          'Required. Immutable. The scope of this custom metric.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentDataStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentDataStreams: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'androidAppStreamData?':
          GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.describe(
            'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
          ),
        'createTime?': type('string').describe(
          'Output only. Time when this stream was originally created.',
        ),
        'displayName?': type('string').describe(
          'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
        ),
        'iosAppStreamData?': GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.describe(
          'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
        ),
        'name?': type('string').describe(
          'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
        ),
        'type?': type(
          "'DATA_STREAM_TYPE_UNSPECIFIED' | 'WEB_DATA_STREAM' | 'ANDROID_APP_DATA_STREAM' | 'IOS_APP_DATA_STREAM'",
        ).describe('Required. Immutable. The type of this DataStream resource.'),
        'updateTime?': type('string').describe(
          'Output only. Time when stream payload fields were last updated.',
        ),
        'webStreamData?': GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.describe(
          'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaDataStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFirebaseLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentFirebaseLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. Time when this FirebaseLink was originally created.',
        ),
        'name?': type('string').describe(
          'Output only. Example format: properties/1234/firebaseLinks/5678',
        ),
        'project?': type('string').describe(
          "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaFirebaseLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentGoogleAdsLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentGoogleAdsLinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'adsPersonalizationEnabled?': type('boolean').describe(
          'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
        ),
        'canManageClients?': type('boolean').describe(
          'Output only. If true, this link is for a Google Ads manager account.',
        ),
        'createTime?': type('string').describe(
          'Output only. Time when this link was originally created.',
        ),
        'creatorEmailAddress?': type('string').describe(
          "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
        ),
        'customerId?': type('string').describe('Immutable. Google Ads customer ID.'),
        'name?': type('string').describe(
          'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Time when this link was last updated.',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentMeasurementProtocolSecrets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentMeasurementProtocolSecrets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'displayName?': type('string').describe(
          'Required. Human-readable display name for this secret.',
        ),
        'name?': type('string').describe(
          'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
        ),
        'secretValue?': type('string').describe(
          "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyAcknowledgeUserDataCollection: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        property: 'string',
        'acknowledgement?': type('string').describe(
          'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
