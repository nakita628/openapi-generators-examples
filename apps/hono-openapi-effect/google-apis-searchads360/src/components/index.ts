import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AGE_RANGE_18_24',
      'AGE_RANGE_25_34',
      'AGE_RANGE_35_44',
      'AGE_RANGE_45_54',
      'AGE_RANGE_55_64',
      'AGE_RANGE_65_UP',
      'AGE_RANGE_UNDETERMINED',
    ]).annotate({ description: 'Type of the age range.' }),
  ),
})
  .annotate({ description: 'An age range criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__AgeRangeInfo' })

export type GoogleAdsSearchads360V0CommonAgeRangeInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonAgeRangeInfoSchema
>

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key matching the parameter tag name.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value to be substituted.' }),
  ),
})
  .annotate({
    description:
      'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__CustomParameter' })

export type GoogleAdsSearchads360V0CommonCustomParameter = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonCustomParameterSchema
>

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'MOBILE',
      'TABLET',
      'DESKTOP',
      'CONNECTED_TV',
      'OTHER',
    ]).annotate({ description: 'Type of the device.' }),
  ),
})
  .annotate({ description: 'A device criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__DeviceInfo' })

export type GoogleAdsSearchads360V0CommonDeviceInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonDeviceInfoSchema
>

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = Schema.Struct({})
  .annotate({
    description:
      'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__EnhancedCpc' })

export type GoogleAdsSearchads360V0CommonEnhancedCpc = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonEnhancedCpcSchema
>

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = Schema.Struct({})
  .annotate({
    description:
      'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__FrequencyCapEntry' })

export type GoogleAdsSearchads360V0CommonFrequencyCapEntry = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema
>

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'MALE', 'FEMALE', 'UNDETERMINED']).annotate({
      description: 'Type of the gender.',
    }),
  ),
})
  .annotate({ description: 'A gender criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__GenderInfo' })

export type GoogleAdsSearchads360V0CommonGenderInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonGenderInfoSchema
>

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = Schema.Struct({
  matchType: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'EXACT', 'PHRASE', 'BROAD']).annotate({
      description: 'The match type of the keyword.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text of the keyword (at most 80 characters and 10 words).',
    }),
  ),
})
  .annotate({ description: 'A keyword criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__KeywordInfo' })

export type GoogleAdsSearchads360V0CommonKeywordInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonKeywordInfoSchema
>

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = Schema.Struct({
  languageConstant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language constant resource name.' }),
  ),
})
  .annotate({ description: 'A language criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__LanguageInfo' })

export type GoogleAdsSearchads360V0CommonLanguageInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonLanguageInfoSchema
>

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'SUBDIVISION', 'UNIT']).annotate({
      description: 'Type of the listing group.',
    }),
  ),
})
  .annotate({ description: 'A listing group criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__ListingGroupInfo' })

export type GoogleAdsSearchads360V0CommonListingGroupInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonListingGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = Schema.Struct({
  feedItemSets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
    }),
  ),
  geoTargetConstants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
    }),
  ),
  radius: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
    }),
  ),
  radiusUnits: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'METERS', 'MILES', 'MILLI_MILES']).annotate({
      description:
        'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
    }),
  ),
})
  .annotate({ description: 'A radius around a list of locations specified through a feed.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__LocationGroupInfo' })

export type GoogleAdsSearchads360V0CommonLocationGroupInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonLocationGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = Schema.Struct({
  geoTargetConstant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The geo target constant resource name.' }),
  ),
})
  .annotate({ description: 'A location criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__LocationInfo' })

export type GoogleAdsSearchads360V0CommonLocationInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonLocationInfoSchema
>

export const GoogleAdsSearchads360V0CommonManualCpaSchema = Schema.Struct({})
  .annotate({
    description:
      'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__ManualCpa' })

export type GoogleAdsSearchads360V0CommonManualCpa = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonManualCpaSchema
>

export const GoogleAdsSearchads360V0CommonManualCpcSchema = Schema.Struct({
  enhancedCpcEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether bids are to be enhanced based on conversion optimizer data.',
    }),
  ),
})
  .annotate({ description: 'Manual click-based bidding where user pays per click.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__ManualCpc' })

export type GoogleAdsSearchads360V0CommonManualCpc = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonManualCpcSchema
>

export const GoogleAdsSearchads360V0CommonManualCpmSchema = Schema.Struct({})
  .annotate({
    description: 'Manual impression-based bidding where user pays per thousand impressions.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__ManualCpm' })

export type GoogleAdsSearchads360V0CommonManualCpm = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonManualCpmSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
    }),
  ),
  cpcBidFloorMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
    }),
  ),
  targetRoas: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__MaximizeConversionValue' })

export type GoogleAdsSearchads360V0CommonMaximizeConversionValue = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
    }),
  ),
  cpcBidFloorMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
    }),
  ),
  targetCpaMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
    }),
  ),
})
  .annotate({
    description:
      'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__MaximizeConversions' })

export type GoogleAdsSearchads360V0CommonMaximizeConversions = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionsSchema
>

export const GoogleAdsSearchads360V0CommonMetricsSchema = Schema.Struct({
  absoluteTopImpressionPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
    }),
  ),
  allConversions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
    }),
  ),
  allConversionsByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
    }),
  ),
  allConversionsFromClickToCall: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
    }),
  ),
  allConversionsFromDirections: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
    }),
  ),
  allConversionsFromInteractionsRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
    }),
  ),
  allConversionsFromInteractionsValuePerInteraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of all conversions from interactions divided by the total number of interactions.',
    }),
  ),
  allConversionsFromMenu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
    }),
  ),
  allConversionsFromOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
    }),
  ),
  allConversionsFromOtherEngagement: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
    }),
  ),
  allConversionsFromStoreVisit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
    }),
  ),
  allConversionsFromStoreWebsite: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
    }),
  ),
  allConversionsValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of all conversions.' }),
  ),
  allConversionsValueByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
    }),
  ),
  allConversionsValuePerCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
    }),
  ),
  averageCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
    }),
  ),
  averageCpc: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total cost of all clicks divided by the total number of clicks received.',
    }),
  ),
  averageCpm: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average cost-per-thousand impressions (CPM).' }),
  ),
  clicks: Schema.optionalKey(Schema.String.annotate({ description: 'The number of clicks.' })),
  clientAccountConversions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
    }),
  ),
  clientAccountConversionsValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
    }),
  ),
  clientAccountViewThroughConversions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
    }),
  ),
  contentBudgetLostImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  contentImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  contentRankLostImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  conversions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
    }),
  ),
  conversionsByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
    }),
  ),
  conversionsFromInteractionsRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
    }),
  ),
  conversionsFromInteractionsValuePerInteraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
    }),
  ),
  conversionsValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
    }),
  ),
  conversionsValueByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
    }),
  ),
  conversionsValuePerCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
    }),
  ),
  costMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
    }),
  ),
  costPerAllConversions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The cost of ad interactions divided by all conversions.',
    }),
  ),
  costPerConversion: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average conversion eligible cost per biddable conversion.',
    }),
  ),
  costPerCurrentModelAttributedConversion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
    }),
  ),
  crossDeviceConversions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
    }),
  ),
  crossDeviceConversionsValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The sum of the value of cross-device conversions.' }),
  ),
  ctr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
    }),
  ),
  historicalCreativeQualityScore: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'BELOW_AVERAGE',
      'AVERAGE',
      'ABOVE_AVERAGE',
    ]).annotate({ description: 'The creative historical quality score.' }),
  ),
  historicalLandingPageQualityScore: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'BELOW_AVERAGE',
      'AVERAGE',
      'ABOVE_AVERAGE',
    ]).annotate({ description: 'The quality of historical landing page experience.' }),
  ),
  historicalQualityScore: Schema.optionalKey(
    Schema.String.annotate({ description: 'The historical quality score.' }),
  ),
  historicalSearchPredictedCtr: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'BELOW_AVERAGE',
      'AVERAGE',
      'ABOVE_AVERAGE',
    ]).annotate({ description: 'The historical search predicted click through rate (CTR).' }),
  ),
  impressions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of how often your ad has appeared on a search results page or website on the Google Network.',
    }),
  ),
  interactionEventTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'CLICK', 'ENGAGEMENT', 'VIDEO_VIEW', 'NONE']),
    ).annotate({ description: 'The types of payable and free interactions.' }),
  ),
  interactionRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
    }),
  ),
  interactions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
    }),
  ),
  invalidClickRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
    }),
  ),
  invalidClicks: Schema.optionalKey(
    Schema.String.annotate({
      description: "Number of clicks Google considers illegitimate and doesn't charge you for.",
    }),
  ),
  mobileFriendlyClicksPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage of mobile clicks that go to a mobile-friendly page.',
    }),
  ),
  searchAbsoluteTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  searchBudgetLostAbsoluteTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchBudgetLostImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchBudgetLostTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchClickShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  searchExactMatchImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  searchImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  searchRankLostAbsoluteTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchRankLostImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchRankLostTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
    }),
  ),
  searchTopImpressionShare: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
    }),
  ),
  topImpressionPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percent of your ad impressions that are shown anywhere above the organic search results.',
    }),
  ),
  valuePerAllConversions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value of all conversions divided by the number of all conversions.',
    }),
  ),
  valuePerAllConversionsByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
    }),
  ),
  valuePerConversion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
    }),
  ),
  valuePerConversionsByConversionDate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
    }),
  ),
  visits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
    }),
  ),
})
  .annotate({ description: 'Metrics data.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__Metrics' })

export type GoogleAdsSearchads360V0CommonMetrics = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonMetricsSchema
>

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
    }),
  ),
  enhancedCpcEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
    }),
  ),
})
  .annotate({
    description:
      'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__PercentCpc' })

export type GoogleAdsSearchads360V0CommonPercentCpc = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonPercentCpcSchema
>

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = Schema.Struct({
  optIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the campaign is opted in to real-time bidding.',
    }),
  ),
})
  .annotate({
    description:
      'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__RealTimeBiddingSetting' })

export type GoogleAdsSearchads360V0CommonRealTimeBiddingSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema
>

export const GoogleAdsSearchads360V0CommonSegmentsSchema = Schema.Struct({
  conversionAction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of the conversion action.' }),
  ),
  conversionActionCategory: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'DEFAULT',
      'PAGE_VIEW',
      'PURCHASE',
      'SIGNUP',
      'LEAD',
      'DOWNLOAD',
      'ADD_TO_CART',
      'BEGIN_CHECKOUT',
      'SUBSCRIBE_PAID',
      'PHONE_CALL_LEAD',
      'IMPORTED_LEAD',
      'SUBMIT_LEAD_FORM',
      'BOOK_APPOINTMENT',
      'REQUEST_QUOTE',
      'GET_DIRECTIONS',
      'OUTBOUND_CLICK',
      'CONTACT',
      'ENGAGEMENT',
      'STORE_VISIT',
      'STORE_SALE',
      'QUALIFIED_LEAD',
      'CONVERTED_LEAD',
    ]).annotate({ description: 'Conversion action category.' }),
  ),
  conversionActionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Conversion action name.' }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.',
    }),
  ),
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Day of the week, for example, MONDAY.' }),
  ),
  device: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'MOBILE',
      'TABLET',
      'DESKTOP',
      'CONNECTED_TV',
      'OTHER',
    ]).annotate({ description: 'Device to which metrics apply.' }),
  ),
  month: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
    }),
  ),
  quarter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
    }),
  ),
  week: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Year, formatted as yyyy.' }),
  ),
})
  .annotate({ description: 'Segment only fields.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__Segments' })

export type GoogleAdsSearchads360V0CommonSegments = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonSegmentsSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
    }),
  ),
  cpcBidFloorMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
    }),
  ),
  targetCpaMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetCpa' })

export type GoogleAdsSearchads360V0CommonTargetCpa = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetCpaSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = Schema.Struct({})
  .annotate({
    description:
      'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetCpm' })

export type GoogleAdsSearchads360V0CommonTargetCpm = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetCpmSchema
>

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ANYWHERE_ON_PAGE',
      'TOP_OF_PAGE',
      'ABSOLUTE_TOP_OF_PAGE',
    ]).annotate({ description: 'The targeted location on the search results page.' }),
  ),
  locationFractionMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetImpressionShare' })

export type GoogleAdsSearchads360V0CommonTargetImpressionShare = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetImpressionShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetOutrankShare' })

export type GoogleAdsSearchads360V0CommonTargetOutrankShare = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetOutrankShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = Schema.Struct({
  bidOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
    }),
  ),
  targetingDimension: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'KEYWORD',
      'AUDIENCE',
      'TOPIC',
      'GENDER',
      'AGE_RANGE',
      'PLACEMENT',
      'PARENTAL_STATUS',
      'INCOME_RANGE',
    ]).annotate({ description: 'The targeting dimension that these settings apply to.' }),
  ),
})
  .annotate({ description: 'The list of per-targeting-dimension targeting settings.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetRestriction' })

export type GoogleAdsSearchads360V0CommonTargetRestriction = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetRestrictionSchema
>

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
    }),
  ),
  cpcBidFloorMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
    }),
  ),
  targetRoas: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetRoas' })

export type GoogleAdsSearchads360V0CommonTargetRoas = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetRoasSchema
>

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = Schema.Struct({
  cpcBidCeilingMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
    }),
  ),
  targetSpendMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
    }),
  ),
})
  .annotate({
    description:
      'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetSpend' })

export type GoogleAdsSearchads360V0CommonTargetSpend = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetSpendSchema
>

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = Schema.Struct({
  targetRestrictions: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0CommonTargetRestrictionSchema).annotate({
      description:
        'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
    }),
  ),
})
  .annotate({
    description:
      'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TargetingSetting' })

export type GoogleAdsSearchads360V0CommonTargetingSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTargetingSettingSchema
>

export const GoogleAdsSearchads360V0CommonTextLabelSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short description of the label. The length must be no more than 200 characters.',
    }),
  ),
})
  .annotate({ description: 'A type of label displaying text on a colored background.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__TextLabel' })

export type GoogleAdsSearchads360V0CommonTextLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonTextLabelSchema
>

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = Schema.Struct({
  userList: Schema.optionalKey(
    Schema.String.annotate({ description: 'The User List resource name.' }),
  ),
})
  .annotate({
    description:
      'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__UserListInfo' })

export type GoogleAdsSearchads360V0CommonUserListInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonUserListInfoSchema
>

export const GoogleAdsSearchads360V0CommonValueSchema = Schema.Struct({
  booleanValue: Schema.optionalKey(Schema.Boolean.annotate({ description: 'A boolean.' })),
  doubleValue: Schema.optionalKey(Schema.Number.annotate({ description: 'A double.' })),
  floatValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'A float.' }),
  ),
  int64Value: Schema.optionalKey(Schema.String.annotate({ description: 'An int64.' })),
  stringValue: Schema.optionalKey(Schema.String.annotate({ description: 'A string.' })),
})
  .annotate({ description: 'A generic data container.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__Value' })

export type GoogleAdsSearchads360V0CommonValue = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonValueSchema
>

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.String.annotate({ description: 'Argument of webpage targeting condition.' }),
  ),
  operand: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'URL',
      'CATEGORY',
      'PAGE_TITLE',
      'PAGE_CONTENT',
      'CUSTOM_LABEL',
    ]).annotate({ description: 'Operand of webpage targeting condition.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'EQUALS', 'CONTAINS']).annotate({
      description: 'Operator of webpage targeting condition.',
    }),
  ),
})
  .annotate({
    description: "Logical expression for targeting webpages of an advertiser's website.",
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__WebpageConditionInfo' })

export type GoogleAdsSearchads360V0CommonWebpageConditionInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema
>

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema).annotate({
      description:
        "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
    }),
  ),
  coveragePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
    }),
  ),
  criterionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
    }),
  ),
})
  .annotate({
    description: "Represents a criterion for targeting webpages of an advertiser's website.",
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Common__WebpageInfo' })

export type GoogleAdsSearchads360V0CommonWebpageInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0CommonWebpageInfoSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of a field or a oneof' }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'If field_name is a repeated field, this is the element that failed',
    }),
  ),
})
  .annotate({ description: 'A part of a field path.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors_ErrorLocation_FieldPathElement' })

export type GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElement = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = Schema.Struct({
  authenticationError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AUTHENTICATION_ERROR',
      'CLIENT_CUSTOMER_ID_INVALID',
      'CUSTOMER_NOT_FOUND',
      'GOOGLE_ACCOUNT_DELETED',
      'GOOGLE_ACCOUNT_COOKIE_INVALID',
      'GOOGLE_ACCOUNT_AUTHENTICATION_FAILED',
      'GOOGLE_ACCOUNT_USER_AND_ADS_USER_MISMATCH',
      'LOGIN_COOKIE_REQUIRED',
      'NOT_ADS_USER',
      'OAUTH_TOKEN_INVALID',
      'OAUTH_TOKEN_EXPIRED',
      'OAUTH_TOKEN_DISABLED',
      'OAUTH_TOKEN_REVOKED',
      'OAUTH_TOKEN_HEADER_INVALID',
      'LOGIN_COOKIE_INVALID',
      'USER_ID_INVALID',
      'TWO_STEP_VERIFICATION_NOT_ENROLLED',
      'ADVANCED_PROTECTION_NOT_ENROLLED',
    ]).annotate({ description: 'Indicates failure to properly authenticate user.' }),
  ),
  authorizationError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'USER_PERMISSION_DENIED',
      'PROJECT_DISABLED',
      'AUTHORIZATION_ERROR',
      'ACTION_NOT_PERMITTED',
      'INCOMPLETE_SIGNUP',
      'CUSTOMER_NOT_ENABLED',
      'MISSING_TOS',
      'INVALID_LOGIN_CUSTOMER_ID_SERVING_CUSTOMER_ID_COMBINATION',
      'SERVICE_ACCESS_DENIED',
      'ACCESS_DENIED_FOR_ACCOUNT_TYPE',
      'METRIC_ACCESS_DENIED',
    ]).annotate({ description: 'An error encountered when trying to authorize a user.' }),
  ),
  dateError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'INVALID_FIELD_VALUES_IN_DATE',
      'INVALID_FIELD_VALUES_IN_DATE_TIME',
      'INVALID_STRING_DATE',
      'INVALID_STRING_DATE_TIME_MICROS',
      'INVALID_STRING_DATE_TIME_SECONDS',
      'INVALID_STRING_DATE_TIME_SECONDS_WITH_OFFSET',
      'EARLIER_THAN_MINIMUM_DATE',
      'LATER_THAN_MAXIMUM_DATE',
      'DATE_RANGE_MINIMUM_DATE_LATER_THAN_MAXIMUM_DATE',
      'DATE_RANGE_MINIMUM_AND_MAXIMUM_DATES_BOTH_NULL',
    ]).annotate({ description: 'The reasons for the date error' }),
  ),
  dateRangeError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'INVALID_DATE',
      'START_DATE_AFTER_END_DATE',
      'CANNOT_SET_DATE_TO_PAST',
      'AFTER_MAXIMUM_ALLOWABLE_DATE',
      'CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED',
    ]).annotate({ description: 'The reasons for the date range error' }),
  ),
  distinctError: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'DUPLICATE_ELEMENT', 'DUPLICATE_TYPE']).annotate({
      description: 'The reasons for the distinct error',
    }),
  ),
  headerError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'INVALID_USER_SELECTED_CUSTOMER_ID',
      'INVALID_LOGIN_CUSTOMER_ID',
    ]).annotate({ description: 'The reasons for the header error.' }),
  ),
  internalError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'INTERNAL_ERROR',
      'ERROR_CODE_NOT_PUBLISHED',
      'TRANSIENT_ERROR',
      'DEADLINE_EXCEEDED',
    ]).annotate({ description: 'An unexpected server-side error.' }),
  ),
  queryError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'QUERY_ERROR',
      'BAD_ENUM_CONSTANT',
      'BAD_ESCAPE_SEQUENCE',
      'BAD_FIELD_NAME',
      'BAD_LIMIT_VALUE',
      'BAD_NUMBER',
      'BAD_OPERATOR',
      'BAD_PARAMETER_NAME',
      'BAD_PARAMETER_VALUE',
      'BAD_RESOURCE_TYPE_IN_FROM_CLAUSE',
      'BAD_SYMBOL',
      'BAD_VALUE',
      'DATE_RANGE_TOO_WIDE',
      'DATE_RANGE_TOO_NARROW',
      'EXPECTED_AND',
      'EXPECTED_BY',
      'EXPECTED_DIMENSION_FIELD_IN_SELECT_CLAUSE',
      'EXPECTED_FILTERS_ON_DATE_RANGE',
      'EXPECTED_FROM',
      'EXPECTED_LIST',
      'EXPECTED_REFERENCED_FIELD_IN_SELECT_CLAUSE',
      'EXPECTED_SELECT',
      'EXPECTED_SINGLE_VALUE',
      'EXPECTED_VALUE_WITH_BETWEEN_OPERATOR',
      'INVALID_DATE_FORMAT',
      'MISALIGNED_DATE_FOR_FILTER',
      'INVALID_STRING_VALUE',
      'INVALID_VALUE_WITH_BETWEEN_OPERATOR',
      'INVALID_VALUE_WITH_DURING_OPERATOR',
      'INVALID_VALUE_WITH_LIKE_OPERATOR',
      'OPERATOR_FIELD_MISMATCH',
      'PROHIBITED_EMPTY_LIST_IN_CONDITION',
      'PROHIBITED_ENUM_CONSTANT',
      'PROHIBITED_FIELD_COMBINATION_IN_SELECT_CLAUSE',
      'PROHIBITED_FIELD_IN_ORDER_BY_CLAUSE',
      'PROHIBITED_FIELD_IN_SELECT_CLAUSE',
      'PROHIBITED_FIELD_IN_WHERE_CLAUSE',
      'PROHIBITED_RESOURCE_TYPE_IN_FROM_CLAUSE',
      'PROHIBITED_RESOURCE_TYPE_IN_SELECT_CLAUSE',
      'PROHIBITED_RESOURCE_TYPE_IN_WHERE_CLAUSE',
      'PROHIBITED_METRIC_IN_SELECT_OR_WHERE_CLAUSE',
      'PROHIBITED_SEGMENT_IN_SELECT_OR_WHERE_CLAUSE',
      'PROHIBITED_SEGMENT_WITH_METRIC_IN_SELECT_OR_WHERE_CLAUSE',
      'LIMIT_VALUE_TOO_LOW',
      'PROHIBITED_NEWLINE_IN_STRING',
      'PROHIBITED_VALUE_COMBINATION_IN_LIST',
      'PROHIBITED_VALUE_COMBINATION_WITH_BETWEEN_OPERATOR',
      'STRING_NOT_TERMINATED',
      'TOO_MANY_SEGMENTS',
      'UNEXPECTED_END_OF_QUERY',
      'UNEXPECTED_FROM_CLAUSE',
      'UNRECOGNIZED_FIELD',
      'UNEXPECTED_INPUT',
      'REQUESTED_METRICS_FOR_MANAGER',
      'FILTER_HAS_TOO_MANY_VALUES',
    ]).annotate({ description: 'An error with the query' }),
  ),
  quotaError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'RESOURCE_EXHAUSTED',
      'RESOURCE_TEMPORARILY_EXHAUSTED',
    ]).annotate({ description: 'An error with the amonut of quota remaining.' }),
  ),
  requestError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'RESOURCE_NAME_MISSING',
      'RESOURCE_NAME_MALFORMED',
      'BAD_RESOURCE_ID',
      'INVALID_PRODUCT_NAME',
      'INVALID_CUSTOMER_ID',
      'OPERATION_REQUIRED',
      'RESOURCE_NOT_FOUND',
      'INVALID_PAGE_TOKEN',
      'EXPIRED_PAGE_TOKEN',
      'INVALID_PAGE_SIZE',
      'REQUIRED_FIELD_MISSING',
      'IMMUTABLE_FIELD',
      'TOO_MANY_MUTATE_OPERATIONS',
      'CANNOT_BE_EXECUTED_BY_MANAGER_ACCOUNT',
      'CANNOT_MODIFY_FOREIGN_FIELD',
      'INVALID_ENUM_VALUE',
      'LOGIN_CUSTOMER_ID_PARAMETER_MISSING',
      'LOGIN_OR_LINKED_CUSTOMER_ID_PARAMETER_REQUIRED',
      'VALIDATE_ONLY_REQUEST_HAS_PAGE_TOKEN',
      'CANNOT_RETURN_SUMMARY_ROW_FOR_REQUEST_WITHOUT_METRICS',
      'CANNOT_RETURN_SUMMARY_ROW_FOR_VALIDATE_ONLY_REQUESTS',
      'INCONSISTENT_RETURN_SUMMARY_ROW_VALUE',
      'TOTAL_RESULTS_COUNT_NOT_ORIGINALLY_REQUESTED',
      'RPC_DEADLINE_TOO_SHORT',
      'PRODUCT_NOT_SUPPORTED',
    ]).annotate({ description: 'An error caused by the request' }),
  ),
  sizeLimitError: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'REQUEST_SIZE_LIMIT_EXCEEDED',
      'RESPONSE_SIZE_LIMIT_EXCEEDED',
    ]).annotate({ description: 'The reasons for the size limit error' }),
  ),
})
  .annotate({ description: 'The error reason represented by type and enum.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__ErrorCode' })

export type GoogleAdsSearchads360V0ErrorsErrorCode = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsErrorCodeSchema
>

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = Schema.Struct({
  rateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
    }),
  ),
  rateScope: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ACCOUNT', 'DEVELOPER']).annotate({
      description: 'The rate scope of the quota limit.',
    }),
  ),
  retryDelay: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Backoff period that customers should wait before sending next request.',
    }),
  ),
})
  .annotate({ description: 'Additional quota error details when there is QuotaError.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__QuotaErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsQuotaErrorDetails = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = Schema.Struct({
  quotaErrorDetails: Schema.optionalKey(
    GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema.annotate({
      description:
        'Details on the quota error, including the scope (account or developer), the rate bucket name and the retry delay.',
    }),
  ),
  unpublishedErrorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
    }),
  ),
})
  .annotate({ description: 'Additional error details.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__ErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsErrorDetails = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = Schema.Struct({
  fieldPathElements: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema).annotate({
      description: 'A field path that indicates which field was invalid in the request.',
    }),
  ),
})
  .annotate({ description: 'Describes the part of the request proto that caused the error.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__ErrorLocation' })

export type GoogleAdsSearchads360V0ErrorsErrorLocation = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = Schema.Struct({
  details: Schema.optionalKey(
    GoogleAdsSearchads360V0ErrorsErrorDetailsSchema.annotate({
      description:
        'Additional error details, which are returned by certain error codes. Most error codes do not include details.',
    }),
  ),
  errorCode: Schema.optionalKey(
    GoogleAdsSearchads360V0ErrorsErrorCodeSchema.annotate({
      description: 'An enum value that indicates which error occurred.',
    }),
  ),
  location: Schema.optionalKey(
    GoogleAdsSearchads360V0ErrorsErrorLocationSchema.annotate({
      description: 'Describes the part of the request proto that caused the error.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable description of the error.' }),
  ),
  trigger: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonValueSchema.annotate({
      description: 'The value that triggered the error.',
    }),
  ),
})
  .annotate({ description: 'SearchAds360-specific error.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__SearchAds360Error' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Error = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema).annotate({
      description: 'The list of errors that occurred.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the request that is used for debugging purposes.',
    }),
  ),
})
  .annotate({
    description:
      "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Errors__SearchAds360Failure' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Failure = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = Schema.Struct({
  qualityScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A container for ad group criterion quality information.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_AdGroupCriterion_QualityInfo' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language code specifying the language of the domain, for example, "en".',
    }),
  ),
  useSuppliedUrlsOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the campaign uses advertiser supplied URLs exclusively.',
    }),
  ),
})
  .annotate({ description: 'The setting for controlling Dynamic Search Ads (DSA).' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_DynamicSearchAdsSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = Schema.Struct({
  negativeGeoTargetType: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'PRESENCE']).annotate({
      description: 'The setting used for negative geotargeting in this particular campaign.',
    }),
  ),
  positiveGeoTargetType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'PRESENCE_OR_INTEREST',
      'SEARCH_INTEREST',
      'PRESENCE',
    ]).annotate({
      description: 'The setting used for positive geotargeting in this particular campaign.',
    }),
  ),
})
  .annotate({ description: 'Represents a collection of settings related to ads geotargeting.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_GeoTargetTypeSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = Schema.Struct({
  targetContentNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
    }),
  ),
  targetGoogleSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether ads will be served with google.com search results.',
    }),
  ),
  targetPartnerSearchNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
    }),
  ),
  targetSearchNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
    }),
  ),
})
  .annotate({ description: 'The network settings for the campaign.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_NetworkSettings' })

export type GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = Schema.Struct({
  optimizationGoalTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'UNSPECIFIED',
        'UNKNOWN',
        'CALL_CLICKS',
        'DRIVING_DIRECTIONS',
        'APP_PRE_REGISTRATION',
      ]),
    ).annotate({ description: 'The list of optimization goal types.' }),
  ),
})
  .annotate({
    description:
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_OptimizationGoalSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = Schema.Struct({
  conversionActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The selected set of conversion actions for optimizing this campaign.',
    }),
  ),
})
  .annotate({
    description:
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_SelectiveOptimization' })

export type GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = Schema.Struct({
  campaignPriority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
    }),
  ),
  enableLocal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to include local products.' }),
  ),
  feedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
    }),
  ),
  salesCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sales country of products to include in the campaign. ',
    }),
  ),
  useVehicleInventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Immutable. Whether to target Vehicle Listing inventory.',
    }),
  ),
})
  .annotate({
    description:
      'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_ShoppingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = Schema.Struct({
  trackingUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The url used for dynamic tracking.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Campaign-level settings for tracking information.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_Campaign_TrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema =
  Schema.Struct({
    attributionModel: Schema.optionalKey(
      Schema.Literals([
        'UNSPECIFIED',
        'UNKNOWN',
        'EXTERNAL',
        'GOOGLE_ADS_LAST_CLICK',
        'GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK',
        'GOOGLE_SEARCH_ATTRIBUTION_LINEAR',
        'GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY',
        'GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED',
        'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN',
      ]).annotate({ description: 'The attribution model type of this conversion action.' }),
    ),
    dataDrivenModelStatus: Schema.optionalKey(
      Schema.Literals([
        'UNSPECIFIED',
        'UNKNOWN',
        'AVAILABLE',
        'STALE',
        'EXPIRED',
        'NEVER_GENERATED',
      ]).annotate({
        description:
          'Output only. The status of the data-driven attribution model for the conversion action.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: "Settings related to this conversion action's attribution model." })
    .annotate({
      identifier: 'GoogleAdsSearchads360V0Resources_ConversionAction_AttributionModelSettings',
    })

export type GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings =
  Schema.Schema.Type<
    typeof GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema
  >

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema =
  Schema.Struct({
    activityGroupTag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. String used to identify a Floodlight activity group when reporting conversions.',
        readOnly: true,
      }),
    ),
    activityId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
        readOnly: true,
      }),
    ),
    activityTag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. String used to identify a Floodlight activity when reporting conversions.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: 'Settings related to a Floodlight conversion action.' })
    .annotate({
      identifier: 'GoogleAdsSearchads360V0Resources_ConversionAction_FloodlightSettings',
    })

export type GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = Schema.Struct({
  alwaysUseDefaultValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
    }),
  ),
  defaultCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
    }),
  ),
})
  .annotate({
    description:
      'Settings related to the value for conversion events associated with this conversion action.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources_ConversionAction_ValueSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionValueSettings = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesAdSchema = Schema.Struct({
  displayUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL that appears in the ad description for some ad formats.',
    }),
  ),
  finalUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the ad.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'TEXT_AD',
      'EXPANDED_TEXT_AD',
      'CALL_ONLY_AD',
      'EXPANDED_DYNAMIC_SEARCH_AD',
      'HOTEL_AD',
      'SHOPPING_SMART_AD',
      'SHOPPING_PRODUCT_AD',
      'VIDEO_AD',
      'GMAIL_AD',
      'IMAGE_AD',
      'RESPONSIVE_SEARCH_AD',
      'LEGACY_RESPONSIVE_DISPLAY_AD',
      'APP_AD',
      'LEGACY_APP_INSTALL_AD',
      'RESPONSIVE_DISPLAY_AD',
      'LOCAL_AD',
      'HTML5_UPLOAD_AD',
      'DYNAMIC_HTML5_AD',
      'APP_ENGAGEMENT_AD',
      'SHOPPING_COMPARISON_LISTING_AD',
      'VIDEO_BUMPER_AD',
      'VIDEO_NON_SKIPPABLE_IN_STREAM_AD',
      'VIDEO_OUTSTREAM_AD',
      'VIDEO_TRUEVIEW_DISCOVERY_AD',
      'VIDEO_TRUEVIEW_IN_STREAM_AD',
      'VIDEO_RESPONSIVE_AD',
      'SMART_CAMPAIGN_AD',
      'APP_PRE_REGISTRATION_AD',
      'DISCOVERY_MULTI_ASSET_AD',
      'DISCOVERY_CAROUSEL_AD',
      'TRAVEL_AD',
    ]).annotate({ description: 'Output only. The type of ad.', readOnly: true }),
  ),
})
  .annotate({ description: 'An ad.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__Ad' })

export type GoogleAdsSearchads360V0ResourcesAd = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = Schema.Struct({
  adRotationMode: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'OPTIMIZE', 'ROTATE_FOREVER']).annotate({
      description: 'The ad rotation mode of the ad group.',
    }),
  ),
  cpcBidMicros: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum CPC (cost-per-click) bid.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
      readOnly: true,
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
      readOnly: true,
    }),
  ),
  engineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
      readOnly: true,
    }),
  ),
  engineStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AD_GROUP_ELIGIBLE',
      'AD_GROUP_EXPIRED',
      'AD_GROUP_REMOVED',
      'AD_GROUP_DRAFT',
      'AD_GROUP_PAUSED',
      'AD_GROUP_SERVING',
      'AD_GROUP_SUBMITTED',
      'CAMPAIGN_PAUSED',
      'ACCOUNT_PAUSED',
    ]).annotate({ description: 'Output only. The Engine Status for ad group.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the ad group.', readOnly: true }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The resource names of labels attached to this ad group.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
      readOnly: true,
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']).annotate({
      description: 'The status of the ad group.',
    }),
  ),
  targetingSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetingSettingSchema.annotate({
      description: 'Setting for targeting related features.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'SEARCH_STANDARD',
      'DISPLAY_STANDARD',
      'SHOPPING_PRODUCT_ADS',
      'SHOPPING_SHOWCASE_ADS',
      'HOTEL_ADS',
      'SHOPPING_SMART_ADS',
      'VIDEO_BUMPER',
      'VIDEO_TRUE_VIEW_IN_STREAM',
      'VIDEO_TRUE_VIEW_IN_DISPLAY',
      'VIDEO_NON_SKIPPABLE_IN_STREAM',
      'VIDEO_OUTSTREAM',
      'SEARCH_DYNAMIC_ADS',
      'SHOPPING_COMPARISON_LISTING_ADS',
      'PROMOTED_HOTEL_ADS',
      'VIDEO_RESPONSIVE',
      'VIDEO_EFFICIENT_REACH',
      'SMART_CAMPAIGN_ADS',
      'TRAVEL_ADS',
    ]).annotate({ description: 'Immutable. The type of the ad group.' }),
  ),
})
  .annotate({ description: 'An ad group.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroup' })

export type GoogleAdsSearchads360V0ResourcesAdGroup = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = Schema.Struct({
  ad: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdSchema.annotate({ description: 'Immutable. The ad.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  engineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
      readOnly: true,
    }),
  ),
  engineStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AD_GROUP_AD_ELIGIBLE',
      'AD_GROUP_AD_INAPPROPRIATE_FOR_CAMPAIGN',
      'AD_GROUP_AD_MOBILE_URL_UNDER_REVIEW',
      'AD_GROUP_AD_PARTIALLY_INVALID',
      'AD_GROUP_AD_TO_BE_ACTIVATED',
      'AD_GROUP_AD_NOT_REVIEWED',
      'AD_GROUP_AD_ON_HOLD',
      'AD_GROUP_AD_PAUSED',
      'AD_GROUP_AD_REMOVED',
      'AD_GROUP_AD_PENDING_REVIEW',
      'AD_GROUP_AD_UNDER_REVIEW',
      'AD_GROUP_AD_APPROVED',
      'AD_GROUP_AD_DISAPPROVED',
      'AD_GROUP_AD_SERVING',
      'AD_GROUP_AD_ACCOUNT_PAUSED',
      'AD_GROUP_AD_CAMPAIGN_PAUSED',
      'AD_GROUP_AD_AD_GROUP_PAUSED',
    ]).annotate({
      description:
        'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The resource names of labels attached to this ad group ad.',
      readOnly: true,
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']).annotate({
      description: 'The status of the ad.',
    }),
  ),
})
  .annotate({ description: 'An ad group ad.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupAd' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAd = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = Schema.Struct({
  adGroupAd: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The ad group ad to which the label is attached.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The label assigned to the ad group ad.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
    }),
  ),
})
  .annotate({ description: 'A relationship between an ad group ad and a label.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupAdLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAdLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupAudienceView' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAudienceView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = Schema.Struct({
  bidModifier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
    }),
  ),
  device: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonDeviceInfoSchema.annotate({
      description: 'Immutable. A device criterion.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
    }),
  ),
})
  .annotate({ description: 'Represents an ad group bid modifier.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupBidModifier' })

export type GoogleAdsSearchads360V0ResourcesAdGroupBidModifier = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = Schema.Struct({
  adGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The ad group to which the criterion belongs.',
    }),
  ),
  ageRange: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.annotate({
      description: 'Immutable. Age range.',
    }),
  ),
  bidModifier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
    }),
  ),
  cpcBidMicros: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CPC (cost-per-click) bid.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
      readOnly: true,
    }),
  ),
  criterionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the criterion.',
      readOnly: true,
    }),
  ),
  effectiveCpcBidMicros: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The effective CPC (cost-per-click) bid.',
      readOnly: true,
    }),
  ),
  engineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
      readOnly: true,
    }),
  ),
  engineStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AD_GROUP_CRITERION_ELIGIBLE',
      'AD_GROUP_CRITERION_INAPPROPRIATE_FOR_CAMPAIGN',
      'AD_GROUP_CRITERION_INVALID_MOBILE_SEARCH',
      'AD_GROUP_CRITERION_INVALID_PC_SEARCH',
      'AD_GROUP_CRITERION_INVALID_SEARCH',
      'AD_GROUP_CRITERION_LOW_SEARCH_VOLUME',
      'AD_GROUP_CRITERION_MOBILE_URL_UNDER_REVIEW',
      'AD_GROUP_CRITERION_PARTIALLY_INVALID',
      'AD_GROUP_CRITERION_TO_BE_ACTIVATED',
      'AD_GROUP_CRITERION_UNDER_REVIEW',
      'AD_GROUP_CRITERION_NOT_REVIEWED',
      'AD_GROUP_CRITERION_ON_HOLD',
      'AD_GROUP_CRITERION_PENDING_REVIEW',
      'AD_GROUP_CRITERION_PAUSED',
      'AD_GROUP_CRITERION_REMOVED',
      'AD_GROUP_CRITERION_APPROVED',
      'AD_GROUP_CRITERION_DISAPPROVED',
      'AD_GROUP_CRITERION_SERVING',
      'AD_GROUP_CRITERION_ACCOUNT_PAUSED',
    ]).annotate({
      description: 'Output only. The Engine Status for ad group criterion.',
      readOnly: true,
    }),
  ),
  finalUrlSuffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL template for appending params to final URL.' }),
  ),
  finalUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
    }),
  ),
  gender: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonGenderInfoSchema.annotate({ description: 'Immutable. Gender.' }),
  ),
  keyword: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonKeywordInfoSchema.annotate({ description: 'Immutable. Keyword.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The resource names of labels attached to this ad group criterion.',
      readOnly: true,
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  listingGroup: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonListingGroupInfoSchema.annotate({
      description: 'Immutable. Listing group.',
    }),
  ),
  location: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonLocationInfoSchema.annotate({
      description: 'Immutable. Location.',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
    }),
  ),
  qualityInfo: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema.annotate({
      description: 'Output only. Information regarding the quality of the criterion.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']).annotate({
      description:
        'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
    }),
  ),
  trackingUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL template for constructing a tracking URL.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'KEYWORD',
      'PLACEMENT',
      'MOBILE_APP_CATEGORY',
      'MOBILE_APPLICATION',
      'DEVICE',
      'LOCATION',
      'LISTING_GROUP',
      'AD_SCHEDULE',
      'AGE_RANGE',
      'GENDER',
      'INCOME_RANGE',
      'PARENTAL_STATUS',
      'YOUTUBE_VIDEO',
      'YOUTUBE_CHANNEL',
      'USER_LIST',
      'PROXIMITY',
      'TOPIC',
      'LISTING_SCOPE',
      'LANGUAGE',
      'IP_BLOCK',
      'CONTENT_LABEL',
      'CARRIER',
      'USER_INTEREST',
      'WEBPAGE',
      'OPERATING_SYSTEM_VERSION',
      'APP_PAYMENT_MODEL',
      'MOBILE_DEVICE',
      'CUSTOM_AFFINITY',
      'CUSTOM_INTENT',
      'LOCATION_GROUP',
      'CUSTOM_AUDIENCE',
      'COMBINED_AUDIENCE',
      'KEYWORD_THEME',
      'AUDIENCE',
      'LOCAL_SERVICE_ID',
    ]).annotate({ description: 'Output only. The type of the criterion.', readOnly: true }),
  ),
  userList: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonUserListInfoSchema.annotate({
      description:
        'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
    }),
  ),
  webpage: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonWebpageInfoSchema.annotate({ description: 'Immutable. Webpage' }),
  ),
})
  .annotate({ description: 'An ad group criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupCriterion' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterion = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = Schema.Struct({
  adGroupCriterion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The ad group criterion to which the label is attached.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The label assigned to the ad group criterion.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
    }),
  ),
})
  .annotate({ description: 'A relationship between an ad group criterion and a label.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupCriterionLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = Schema.Struct({
  adGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The ad group to which the label is attached.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The label assigned to the ad group.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
    }),
  ),
})
  .annotate({ description: 'A relationship between an ad group and a label.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AdGroupLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'An age range view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__AgeRangeView' })

export type GoogleAdsSearchads360V0ResourcesAgeRangeView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema
>

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = Schema.Struct({
  campaignCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
    }),
  ),
  effectiveCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
      readOnly: true,
    }),
  ),
  enhancedCpc: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonEnhancedCpcSchema.annotate({
      description:
        'A bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the bidding strategy.',
      readOnly: true,
    }),
  ),
  maximizeConversionValue: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.annotate({
      description:
        'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
    }),
  ),
  maximizeConversions: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.annotate({
      description:
        'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
    }),
  ),
  nonRemovedCampaignCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED']).annotate({
      description: 'Output only. The status of the bidding strategy. This field is read-only.',
      readOnly: true,
    }),
  ),
  targetCpa: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetCpaSchema.annotate({
      description:
        'A bidding strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
    }),
  ),
  targetImpressionShare: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.annotate({
      description:
        'A bidding strategy that automatically optimizes towards a chosen percentage of impressions.',
    }),
  ),
  targetOutrankShare: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetOutrankShareSchema.annotate({
      description:
        'A bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This field is deprecated. Creating a new bidding strategy with this field or attaching bidding strategies with this field to a campaign will fail. Mutates to strategies that already have this scheme populated are allowed.',
    }),
  ),
  targetRoas: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetRoasSchema.annotate({
      description:
        'A bidding strategy that helps you maximize revenue while averaging a specific target Return On Ad Spend (ROAS).',
    }),
  ),
  targetSpend: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetSpendSchema.annotate({
      description:
        'A bid strategy that sets your bids to help get as many clicks as possible within your budget.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'COMMISSION',
      'ENHANCED_CPC',
      'INVALID',
      'MANUAL_CPA',
      'MANUAL_CPC',
      'MANUAL_CPM',
      'MANUAL_CPV',
      'MAXIMIZE_CONVERSIONS',
      'MAXIMIZE_CONVERSION_VALUE',
      'PAGE_ONE_PROMOTED',
      'PERCENT_CPC',
      'TARGET_CPA',
      'TARGET_CPM',
      'TARGET_IMPRESSION_SHARE',
      'TARGET_OUTRANK_SHARE',
      'TARGET_ROAS',
      'TARGET_SPEND',
    ]).annotate({
      description:
        'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A bidding strategy.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__BiddingStrategy' })

export type GoogleAdsSearchads360V0ResourcesBiddingStrategy = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesBiddingStrategySchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = Schema.Struct({
  adServingOptimizationStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'OPTIMIZE',
      'CONVERSION_OPTIMIZE',
      'ROTATE',
      'ROTATE_INDEFINITELY',
      'UNAVAILABLE',
    ]).annotate({ description: 'The ad serving optimization status of the campaign.' }),
  ),
  advertisingChannelSubType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'SEARCH_MOBILE_APP',
      'DISPLAY_MOBILE_APP',
      'SEARCH_EXPRESS',
      'DISPLAY_EXPRESS',
      'SHOPPING_SMART_ADS',
      'DISPLAY_GMAIL_AD',
      'DISPLAY_SMART_CAMPAIGN',
      'VIDEO_OUTSTREAM',
      'VIDEO_ACTION',
      'VIDEO_NON_SKIPPABLE',
      'APP_CAMPAIGN',
      'APP_CAMPAIGN_FOR_ENGAGEMENT',
      'LOCAL_CAMPAIGN',
      'SHOPPING_COMPARISON_LISTING_ADS',
      'SMART_CAMPAIGN',
      'VIDEO_SEQUENCE',
      'APP_CAMPAIGN_FOR_PRE_REGISTRATION',
      'VIDEO_REACH_TARGET_FREQUENCY',
      'TRAVEL_ACTIVITIES',
    ]).annotate({
      description:
        'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
    }),
  ),
  advertisingChannelType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'SEARCH',
      'DISPLAY',
      'SHOPPING',
      'HOTEL',
      'VIDEO',
      'MULTI_CHANNEL',
      'LOCAL',
      'SMART',
      'PERFORMANCE_MAX',
      'LOCAL_SERVICES',
      'DISCOVERY',
      'TRAVEL',
    ]).annotate({
      description:
        'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
    }),
  ),
  biddingStrategy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portfolio bidding strategy used by campaign.' }),
  ),
  biddingStrategySystemStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ENABLED',
      'LEARNING_NEW',
      'LEARNING_SETTING_CHANGE',
      'LEARNING_BUDGET_CHANGE',
      'LEARNING_COMPOSITION_CHANGE',
      'LEARNING_CONVERSION_TYPE_CHANGE',
      'LEARNING_CONVERSION_SETTING_CHANGE',
      'LIMITED_BY_CPC_BID_CEILING',
      'LIMITED_BY_CPC_BID_FLOOR',
      'LIMITED_BY_DATA',
      'LIMITED_BY_BUDGET',
      'LIMITED_BY_LOW_PRIORITY_SPEND',
      'LIMITED_BY_LOW_QUALITY',
      'LIMITED_BY_INVENTORY',
      'MISCONFIGURED_ZERO_ELIGIBILITY',
      'MISCONFIGURED_CONVERSION_TYPES',
      'MISCONFIGURED_CONVERSION_SETTINGS',
      'MISCONFIGURED_SHARED_BUDGET',
      'MISCONFIGURED_STRATEGY_TYPE',
      'PAUSED',
      'UNAVAILABLE',
      'MULTIPLE_LEARNING',
      'MULTIPLE_LIMITED',
      'MULTIPLE_MISCONFIGURED',
      'MULTIPLE',
    ]).annotate({
      description: "Output only. The system status of the campaign's bidding strategy.",
      readOnly: true,
    }),
  ),
  biddingStrategyType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'COMMISSION',
      'ENHANCED_CPC',
      'INVALID',
      'MANUAL_CPA',
      'MANUAL_CPC',
      'MANUAL_CPM',
      'MANUAL_CPV',
      'MAXIMIZE_CONVERSIONS',
      'MAXIMIZE_CONVERSION_VALUE',
      'PAGE_ONE_PROMOTED',
      'PERCENT_CPC',
      'TARGET_CPA',
      'TARGET_CPM',
      'TARGET_IMPRESSION_SHARE',
      'TARGET_OUTRANK_SHARE',
      'TARGET_ROAS',
      'TARGET_SPEND',
    ]).annotate({
      description:
        'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
      readOnly: true,
    }),
  ),
  campaignBudget: Schema.optionalKey(
    Schema.String.annotate({ description: 'The budget of the campaign.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
      readOnly: true,
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
      readOnly: true,
    }),
  ),
  dynamicSearchAdsSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema.annotate({
      description: 'The setting for controlling Dynamic Search Ads (DSA).',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
    }),
  ),
  engineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
      readOnly: true,
    }),
  ),
  excludedParentAssetFieldTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'UNSPECIFIED',
        'UNKNOWN',
        'HEADLINE',
        'DESCRIPTION',
        'MANDATORY_AD_TEXT',
        'MARKETING_IMAGE',
        'MEDIA_BUNDLE',
        'YOUTUBE_VIDEO',
        'BOOK_ON_GOOGLE',
        'LEAD_FORM',
        'PROMOTION',
        'CALLOUT',
        'STRUCTURED_SNIPPET',
        'SITELINK',
        'MOBILE_APP',
        'HOTEL_CALLOUT',
        'CALL',
        'PRICE',
        'LONG_HEADLINE',
        'BUSINESS_NAME',
        'SQUARE_MARKETING_IMAGE',
        'PORTRAIT_MARKETING_IMAGE',
        'LOGO',
        'LANDSCAPE_LOGO',
        'VIDEO',
        'CALL_TO_ACTION_SELECTION',
        'AD_IMAGE',
        'BUSINESS_LOGO',
        'HOTEL_PROPERTY',
      ]),
    ).annotate({
      description:
        'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
    }),
  ),
  finalUrlSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
    }),
  ),
  frequencyCaps: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema).annotate({
      description: "A list that limits how often each user will see this campaign's ads.",
    }),
  ),
  geoTargetTypeSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema.annotate({
      description: 'The setting for ads geotargeting.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the campaign.', readOnly: true }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The resource names of labels attached to this campaign.',
      readOnly: true,
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  manualCpa: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonManualCpaSchema.annotate({
      description:
        'Standard Manual CPA bidding strategy. Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. Supported only for Local Services campaigns.',
    }),
  ),
  manualCpc: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonManualCpcSchema.annotate({
      description:
        'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click.',
    }),
  ),
  manualCpm: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonManualCpmSchema.annotate({
      description:
        'Standard Manual CPM bidding strategy. Manual impression-based bidding where user pays per thousand impressions.',
    }),
  ),
  maximizeConversionValue: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.annotate({
      description:
        'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget.',
    }),
  ),
  maximizeConversions: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.annotate({
      description:
        'Standard Maximize Conversions bidding strategy that automatically maximizes number of conversions while spending your budget.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
    }),
  ),
  networkSettings: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema.annotate({
      description: 'The network settings for the campaign.',
    }),
  ),
  optimizationGoalSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema.annotate({
      description:
        'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
    }),
  ),
  percentCpc: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonPercentCpcSchema.annotate({
      description:
        'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service.',
    }),
  ),
  realTimeBiddingSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema.annotate({
      description:
        'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
    }),
  ),
  selectiveOptimization: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema.annotate({
      description:
        'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
    }),
  ),
  servingStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'SERVING',
      'NONE',
      'ENDED',
      'PENDING',
      'SUSPENDED',
    ]).annotate({
      description: 'Output only. The ad serving status of the campaign.',
      readOnly: true,
    }),
  ),
  shoppingSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema.annotate({
      description: 'The setting for controlling Shopping campaigns.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']).annotate({
      description:
        'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
    }),
  ),
  targetCpa: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetCpaSchema.annotate({
      description:
        'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
    }),
  ),
  targetCpm: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetCpmSchema.annotate({
      description: 'A bidding strategy that automatically optimizes cost per thousand impressions.',
    }),
  ),
  targetImpressionShare: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.annotate({
      description:
        'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions.',
    }),
  ),
  targetRoas: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetRoasSchema.annotate({
      description:
        'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS).',
    }),
  ),
  targetSpend: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTargetSpendSchema.annotate({
      description:
        'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget.',
    }),
  ),
  trackingSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema.annotate({
      description: 'Output only. Campaign-level settings for tracking information.',
      readOnly: true,
    }),
  ),
  trackingUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL template for constructing a tracking URL.' }),
  ),
  urlCustomParameters: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0CommonCustomParameterSchema).annotate({
      description:
        'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
    }),
  ),
  urlExpansionOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
    }),
  ),
})
  .annotate({ description: 'A campaign.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__Campaign' })

export type GoogleAdsSearchads360V0ResourcesCampaign = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CampaignAudienceView' })

export type GoogleAdsSearchads360V0ResourcesCampaignAudienceView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = Schema.Struct({
  amountMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
    }),
  ),
  deliveryMethod: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'STANDARD', 'ACCELERATED']).annotate({
      description:
        'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
    }),
  ),
  period: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'DAILY', 'FIXED_DAILY', 'CUSTOM_PERIOD']).annotate({
      description:
        'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
    }),
  ),
})
  .annotate({ description: 'A campaign budget.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CampaignBudget' })

export type GoogleAdsSearchads360V0ResourcesCampaignBudget = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = Schema.Struct({
  ageRange: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.annotate({
      description: 'Immutable. Age range.',
    }),
  ),
  bidModifier: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
    }),
  ),
  criterionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the criterion. This field is ignored during mutate.',
      readOnly: true,
    }),
  ),
  device: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonDeviceInfoSchema.annotate({ description: 'Immutable. Device.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the criterion. This field is ignored for mutates.',
      readOnly: true,
    }),
  ),
  gender: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonGenderInfoSchema.annotate({ description: 'Immutable. Gender.' }),
  ),
  keyword: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonKeywordInfoSchema.annotate({ description: 'Immutable. Keyword.' }),
  ),
  language: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonLanguageInfoSchema.annotate({
      description: 'Immutable. Language.',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  location: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonLocationInfoSchema.annotate({
      description: 'Immutable. Location.',
    }),
  ),
  locationGroup: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonLocationGroupInfoSchema.annotate({
      description: 'Immutable. Location Group',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']).annotate({
      description: 'The status of the criterion.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'KEYWORD',
      'PLACEMENT',
      'MOBILE_APP_CATEGORY',
      'MOBILE_APPLICATION',
      'DEVICE',
      'LOCATION',
      'LISTING_GROUP',
      'AD_SCHEDULE',
      'AGE_RANGE',
      'GENDER',
      'INCOME_RANGE',
      'PARENTAL_STATUS',
      'YOUTUBE_VIDEO',
      'YOUTUBE_CHANNEL',
      'USER_LIST',
      'PROXIMITY',
      'TOPIC',
      'LISTING_SCOPE',
      'LANGUAGE',
      'IP_BLOCK',
      'CONTENT_LABEL',
      'CARRIER',
      'USER_INTEREST',
      'WEBPAGE',
      'OPERATING_SYSTEM_VERSION',
      'APP_PAYMENT_MODEL',
      'MOBILE_DEVICE',
      'CUSTOM_AFFINITY',
      'CUSTOM_INTENT',
      'LOCATION_GROUP',
      'CUSTOM_AUDIENCE',
      'COMBINED_AUDIENCE',
      'KEYWORD_THEME',
      'AUDIENCE',
      'LOCAL_SERVICE_ID',
    ]).annotate({ description: 'Output only. The type of the criterion.', readOnly: true }),
  ),
  userList: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonUserListInfoSchema.annotate({
      description:
        'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
    }),
  ),
  webpage: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonWebpageInfoSchema.annotate({ description: 'Immutable. Webpage.' }),
  ),
})
  .annotate({ description: 'A campaign criterion.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CampaignCriterion' })

export type GoogleAdsSearchads360V0ResourcesCampaignCriterion = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = Schema.Struct({
  campaign: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The campaign to which the label is attached.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The label assigned to the campaign.' }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
    }),
  ),
})
  .annotate({ description: 'Represents a relationship between a campaign and a label.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CampaignLabel' })

export type GoogleAdsSearchads360V0ResourcesCampaignLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCampaignLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'App ID for an app conversion action.' }),
  ),
  attributionModelSettings: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema.annotate({
      description: "Settings related to this conversion action's attribution model.",
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'DEFAULT',
      'PAGE_VIEW',
      'PURCHASE',
      'SIGNUP',
      'LEAD',
      'DOWNLOAD',
      'ADD_TO_CART',
      'BEGIN_CHECKOUT',
      'SUBSCRIBE_PAID',
      'PHONE_CALL_LEAD',
      'IMPORTED_LEAD',
      'SUBMIT_LEAD_FORM',
      'BOOK_APPOINTMENT',
      'REQUEST_QUOTE',
      'GET_DIRECTIONS',
      'OUTBOUND_CLICK',
      'CONTACT',
      'ENGAGEMENT',
      'STORE_VISIT',
      'STORE_SALE',
      'QUALIFIED_LEAD',
      'CONVERTED_LEAD',
    ]).annotate({
      description: 'The category of conversions reported for this conversion action.',
    }),
  ),
  clickThroughLookbackWindowDays: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
      readOnly: true,
    }),
  ),
  floodlightSettings: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema.annotate({
      description: 'Output only. Floodlight settings for Floodlight conversion types.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the conversion action.',
      readOnly: true,
    }),
  ),
  includeInClientAccountConversionsMetric: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this conversion action should be included in the "client_account_conversions" metric.',
    }),
  ),
  includeInConversionsMetric: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this conversion action should be included in the "conversions" metric.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
    }),
  ),
  ownerCustomer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
      readOnly: true,
    }),
  ),
  primaryForGoal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED', 'HIDDEN']).annotate({
      description: 'The status of this conversion action for conversion event accrual.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'AD_CALL',
      'CLICK_TO_CALL',
      'GOOGLE_PLAY_DOWNLOAD',
      'GOOGLE_PLAY_IN_APP_PURCHASE',
      'UPLOAD_CALLS',
      'UPLOAD_CLICKS',
      'WEBPAGE',
      'WEBSITE_CALL',
      'STORE_SALES_DIRECT_UPLOAD',
      'STORE_SALES',
      'FIREBASE_ANDROID_FIRST_OPEN',
      'FIREBASE_ANDROID_IN_APP_PURCHASE',
      'FIREBASE_ANDROID_CUSTOM',
      'FIREBASE_IOS_FIRST_OPEN',
      'FIREBASE_IOS_IN_APP_PURCHASE',
      'FIREBASE_IOS_CUSTOM',
      'THIRD_PARTY_APP_ANALYTICS_ANDROID_FIRST_OPEN',
      'THIRD_PARTY_APP_ANALYTICS_ANDROID_IN_APP_PURCHASE',
      'THIRD_PARTY_APP_ANALYTICS_ANDROID_CUSTOM',
      'THIRD_PARTY_APP_ANALYTICS_IOS_FIRST_OPEN',
      'THIRD_PARTY_APP_ANALYTICS_IOS_IN_APP_PURCHASE',
      'THIRD_PARTY_APP_ANALYTICS_IOS_CUSTOM',
      'ANDROID_APP_PRE_REGISTRATION',
      'ANDROID_INSTALLS_ALL_OTHER_APPS',
      'FLOODLIGHT_ACTION',
      'FLOODLIGHT_TRANSACTION',
      'GOOGLE_HOSTED',
      'LEAD_FORM_SUBMIT',
      'SALESFORCE',
      'SEARCH_ADS_360',
      'SMART_CAMPAIGN_AD_CLICKS_TO_CALL',
      'SMART_CAMPAIGN_MAP_CLICKS_TO_CALL',
      'SMART_CAMPAIGN_MAP_DIRECTIONS',
      'SMART_CAMPAIGN_TRACKED_CALLS',
      'STORE_VISITS',
      'WEBPAGE_CODELESS',
    ]).annotate({ description: 'Immutable. The type of this conversion action.' }),
  ),
  valueSettings: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema.annotate({
      description:
        'Settings related to the value for conversion events associated with this conversion action.',
    }),
  ),
})
  .annotate({ description: 'A conversion action.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__ConversionAction' })

export type GoogleAdsSearchads360V0ResourcesConversionAction = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = Schema.Struct({
  acceptedCustomerDataTerms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
      readOnly: true,
    }),
  ),
  conversionTrackingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
      readOnly: true,
    }),
  ),
  conversionTrackingStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'NOT_CONVERSION_TRACKED',
      'CONVERSION_TRACKING_MANAGED_BY_SELF',
      'CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER',
      'CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER',
    ]).annotate({
      description:
        'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
      readOnly: true,
    }),
  ),
  crossAccountConversionTrackingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
      readOnly: true,
    }),
  ),
  enhancedConversionsForLeadsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
      readOnly: true,
    }),
  ),
  googleAdsConversionCustomer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
      readOnly: true,
    }),
  ),
  googleAdsCrossAccountConversionTrackingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__ConversionTrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesConversionTrackingSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. User-defined description of the custom column.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the custom column.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. User-defined name of the custom column.',
      readOnly: true,
    }),
  ),
  queryable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
      readOnly: true,
    }),
  ),
  referencedSystemColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
      readOnly: true,
    }),
  ),
  referencesAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True when the custom column is referring to one or more attributes.',
      readOnly: true,
    }),
  ),
  referencesMetrics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. True when the custom column is referring to one or more metrics.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'STRING', 'INT64', 'DOUBLE', 'BOOLEAN']).annotate({
      description: 'Output only. The type of the result value of the custom column.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CustomColumn' })

export type GoogleAdsSearchads360V0ResourcesCustomColumn = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCustomColumnSchema
>

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema =
  Schema.Struct({
    advertiserId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. ID of the Campaign Manager advertiser associated with this customer.',
        readOnly: true,
      }),
    ),
    networkId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. ID of the Campaign Manager network associated with this customer.',
        readOnly: true,
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: 'DoubleClick Campaign Manager (DCM) setting for a manager customer.' })
    .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__DoubleClickCampaignManagerSetting' })

export type GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = Schema.Struct({
  accountStatus: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ENABLED',
      'PAUSED',
      'SUSPENDED',
      'REMOVED',
      'DRAFT',
    ]).annotate({
      description: 'Output only. Account status, for example, Enabled, Paused, Removed, etc.',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'BAIDU',
      'ENGINE_TRACK',
      'FACEBOOK',
      'FACEBOOK_GATEWAY',
      'GOOGLE_ADS',
      'MICROSOFT',
      'SEARCH_ADS_360',
      'YAHOO_JAPAN',
    ]).annotate({
      description:
        'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
      readOnly: true,
    }),
  ),
  autoTaggingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether auto-tagging is enabled for the customer.' }),
  ),
  conversionTrackingSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema.annotate({
      description: 'Output only. Conversion tracking setting for a customer.',
      readOnly: true,
    }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
    }),
  ),
  descriptiveName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional, non-unique descriptive name of the customer.',
    }),
  ),
  doubleClickCampaignManagerSetting: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema.annotate({
      description:
        'Output only. DoubleClick Campaign Manager (DCM) setting for a manager customer.',
      readOnly: true,
    }),
  ),
  engineId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the account in the external engine account.',
      readOnly: true,
    }),
  ),
  finalUrlSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL template for appending params to the final URL.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the customer.', readOnly: true }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
      readOnly: true,
    }),
  ),
  manager: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the customer is a manager.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ENABLED',
      'CANCELED',
      'SUSPENDED',
      'CLOSED',
    ]).annotate({ description: 'Output only. The status of the customer.', readOnly: true }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The local timezone ID of the customer.' }),
  ),
  trackingUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL template for constructing a tracking URL out of parameters.',
    }),
  ),
})
  .annotate({ description: 'A customer.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__Customer' })

export type GoogleAdsSearchads360V0ResourcesCustomer = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCustomerSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = Schema.Struct({
  appliedLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
      readOnly: true,
    }),
  ),
  clientCustomer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
      readOnly: true,
    }),
  ),
  descriptiveName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Descriptive name for the client. Read only.',
      readOnly: true,
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Specifies whether this is a hidden account. Read only.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the client customer. Read only.',
      readOnly: true,
    }),
  ),
  level: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
      readOnly: true,
    }),
  ),
  manager: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Identifies if the client is a manager. Read only.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ENABLED',
      'CANCELED',
      'SUSPENDED',
      'CLOSED',
    ]).annotate({
      description: 'Output only. The status of the client customer. Read only.',
      readOnly: true,
    }),
  ),
  testAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Identifies if the client is a test account. Read only.',
      readOnly: true,
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CustomerClient' })

export type GoogleAdsSearchads360V0ResourcesCustomerClient = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCustomerClientSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = Schema.Struct({
  managerCustomer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The manager customer linked to the customer.',
      readOnly: true,
    }),
  ),
  managerLinkId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the customer-manager link. This field is read only.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'ACTIVE',
      'INACTIVE',
      'PENDING',
      'REFUSED',
      'CANCELED',
    ]).annotate({ description: 'Status of the link between the customer and the manager.' }),
  ),
})
  .annotate({ description: 'Represents customer-manager link relationship.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__CustomerManagerLink' })

export type GoogleAdsSearchads360V0ResourcesCustomerManagerLink = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema
>

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = Schema.Struct({
  landingPage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A dynamic search ads search term view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__DynamicSearchAdsSearchTermView' })

export type GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema
>

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A gender view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__GenderView' })

export type GoogleAdsSearchads360V0ResourcesGenderView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesGenderViewSchema
>

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A keyword view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__KeywordView' })

export type GoogleAdsSearchads360V0ResourcesKeywordView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesKeywordViewSchema
>

export const GoogleAdsSearchads360V0ResourcesLabelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the label. Read only.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED']).annotate({
      description: 'Output only. Status of the label. Read only.',
      readOnly: true,
    }),
  ),
  textLabel: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonTextLabelSchema.annotate({
      description: 'A type of label displaying text on a colored background.',
    }),
  ),
})
  .annotate({ description: 'A label.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__Label' })

export type GoogleAdsSearchads360V0ResourcesLabel = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'A location view summarizes the performance of campaigns by Location criteria.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__LocationView' })

export type GoogleAdsSearchads360V0ResourcesLocationView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesLocationViewSchema
>

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A product group view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__ProductGroupView' })

export type GoogleAdsSearchads360V0ResourcesProductGroupView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesProductGroupViewSchema
>

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = Schema.Struct({
  attributeResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
      readOnly: true,
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'RESOURCE',
      'ATTRIBUTE',
      'SEGMENT',
      'METRIC',
    ]).annotate({ description: 'Output only. The category of the artifact.', readOnly: true }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'BOOLEAN',
      'DATE',
      'DOUBLE',
      'ENUM',
      'FLOAT',
      'INT32',
      'INT64',
      'MESSAGE',
      'RESOURCE_NAME',
      'STRING',
      'UINT64',
    ]).annotate({
      description:
        'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
      readOnly: true,
    }),
  ),
  enumValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
      readOnly: true,
    }),
  ),
  filterable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
      readOnly: true,
    }),
  ),
  isRepeated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the field artifact is repeated.',
      readOnly: true,
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the artifact.',
      readOnly: true,
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
      readOnly: true,
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
      readOnly: true,
    }),
  ),
  selectable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
      readOnly: true,
    }),
  ),
  selectableWith: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
      readOnly: true,
    }),
  ),
  sortable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
      readOnly: true,
    }),
  ),
  typeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The URL of proto describing the artifact's data type.",
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A field or resource (artifact) used by SearchAds360Service.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__SearchAds360Field' })

export type GoogleAdsSearchads360V0ResourcesSearchAds360Field = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema
>

export const GoogleAdsSearchads360V0ResourcesUserListSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Id of the user list.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'REMARKETING',
      'LOGICAL',
      'EXTERNAL_REMARKETING',
      'RULE_BASED',
      'SIMILAR',
      'CRM_BASED',
    ]).annotate({
      description: 'Output only. Type of this list. This field is read-only.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A user list. This is a list of users a customer may target.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__UserList' })

export type GoogleAdsSearchads360V0ResourcesUserList = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesUserListSchema
>

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A webpage view.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Resources__WebpageView' })

export type GoogleAdsSearchads360V0ResourcesWebpageView = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ResourcesWebpageViewSchema
>

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The custom column ID.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user defined name of the custom column.' }),
  ),
  referencesMetrics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True when the custom column references metrics.' }),
  ),
})
  .annotate({ description: 'Message for custom column header.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__CustomColumnHeader' })

export type GoogleAdsSearchads360V0ServicesCustomColumnHeader = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema
>

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = Schema.Struct({
  customColumns: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ResourcesCustomColumnSchema).annotate({
      description: 'The CustomColumns owned by the provided customer.',
    }),
  ),
})
  .annotate({
    description: 'Response message for fetching all custom columns associated with a customer.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__ListCustomColumnsResponse' })

export type GoogleAdsSearchads360V0ServicesListCustomColumnsResponse = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = Schema.Struct({
  adGroup: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupSchema.annotate({
      description: 'The ad group referenced in the query.',
    }),
  ),
  adGroupAd: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupAdSchema.annotate({
      description: 'The ad referenced in the query.',
    }),
  ),
  adGroupAdLabel: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema.annotate({
      description: 'The ad group ad label referenced in the query.',
    }),
  ),
  adGroupAudienceView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema.annotate({
      description: 'The ad group audience view referenced in the query.',
    }),
  ),
  adGroupBidModifier: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema.annotate({
      description: 'The bid modifier referenced in the query.',
    }),
  ),
  adGroupCriterion: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema.annotate({
      description: 'The criterion referenced in the query.',
    }),
  ),
  adGroupCriterionLabel: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema.annotate({
      description: 'The ad group criterion label referenced in the query.',
    }),
  ),
  adGroupLabel: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema.annotate({
      description: 'The ad group label referenced in the query.',
    }),
  ),
  ageRangeView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema.annotate({
      description: 'The age range view referenced in the query.',
    }),
  ),
  biddingStrategy: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesBiddingStrategySchema.annotate({
      description: 'The bidding strategy referenced in the query.',
    }),
  ),
  campaign: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignSchema.annotate({
      description: 'The campaign referenced in the query.',
    }),
  ),
  campaignAudienceView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema.annotate({
      description: 'The campaign audience view referenced in the query.',
    }),
  ),
  campaignBudget: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema.annotate({
      description: 'The campaign budget referenced in the query.',
    }),
  ),
  campaignCriterion: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema.annotate({
      description: 'The campaign criterion referenced in the query.',
    }),
  ),
  campaignLabel: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCampaignLabelSchema.annotate({
      description: 'The campaign label referenced in the query.',
    }),
  ),
  conversionAction: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesConversionActionSchema.annotate({
      description: 'The conversion action referenced in the query.',
    }),
  ),
  customColumns: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0CommonValueSchema).annotate({
      description: 'The custom columns.',
    }),
  ),
  customer: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCustomerSchema.annotate({
      description: 'The customer referenced in the query.',
    }),
  ),
  customerClient: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCustomerClientSchema.annotate({
      description: 'The CustomerClient referenced in the query.',
    }),
  ),
  customerManagerLink: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema.annotate({
      description: 'The CustomerManagerLink referenced in the query.',
    }),
  ),
  dynamicSearchAdsSearchTermView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema.annotate({
      description: 'The dynamic search ads search term view referenced in the query.',
    }),
  ),
  genderView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesGenderViewSchema.annotate({
      description: 'The gender view referenced in the query.',
    }),
  ),
  keywordView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesKeywordViewSchema.annotate({
      description: 'The keyword view referenced in the query.',
    }),
  ),
  label: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesLabelSchema.annotate({
      description: 'The label referenced in the query.',
    }),
  ),
  locationView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesLocationViewSchema.annotate({
      description: 'The location view referenced in the query.',
    }),
  ),
  metrics: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonMetricsSchema.annotate({ description: 'The metrics.' }),
  ),
  productGroupView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesProductGroupViewSchema.annotate({
      description: 'The product group view referenced in the query.',
    }),
  ),
  segments: Schema.optionalKey(
    GoogleAdsSearchads360V0CommonSegmentsSchema.annotate({ description: 'The segments.' }),
  ),
  userList: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesUserListSchema.annotate({
      description: 'The user list referenced in the query.',
    }),
  ),
  webpageView: Schema.optionalKey(
    GoogleAdsSearchads360V0ResourcesWebpageViewSchema.annotate({
      description: 'The webpage view referenced in the query.',
    }),
  ),
})
  .annotate({ description: 'A returned row from the query.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchAds360Row' })

export type GoogleAdsSearchads360V0ServicesSearchAds360Row = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchAds360RowSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
    }),
  ),
  query: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The query string.' })),
})
  .annotate({
    description: 'Request message for SearchAds360FieldService.SearchSearchAds360Fields.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema).annotate({
      description: 'The list of fields that matched the query.',
    }),
  ),
  totalResultsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of results that match the query ignoring the LIMIT clause.',
    }),
  ),
})
  .annotate({
    description: 'Response message for SearchAds360FieldService.SearchSearchAds360Fields.',
  })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
    }),
  ),
  query: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The query string.' })),
  returnTotalResultsCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
    }),
  ),
  summaryRowSetting: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'NO_SUMMARY_ROW',
      'SUMMARY_ROW_WITH_RESULTS',
      'SUMMARY_ROW_ONLY',
    ]).annotate({
      description:
        'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the request is validated but not executed.' }),
  ),
})
  .annotate({ description: 'Request message for SearchAds360Service.Search.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Request' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Request = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = Schema.Struct({
  customColumnHeaders: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema).annotate({
      description: 'The headers of the custom columns in the results.',
    }),
  ),
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'FieldMask that represents what fields were requested by the user.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema).annotate({
      description: 'The list of rows that matched the query.',
    }),
  ),
  summaryRow: Schema.optionalKey(
    GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.annotate({
      description:
        'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
    }),
  ),
  totalResultsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of results that match the query ignoring the LIMIT clause.',
    }),
  ),
})
  .annotate({ description: 'Response message for SearchAds360Service.Search.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Response' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Response = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = Schema.Struct({
  batchSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
    }),
  ),
  query: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The query string.' })),
  summaryRowSetting: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'UNKNOWN',
      'NO_SUMMARY_ROW',
      'SUMMARY_ROW_WITH_RESULTS',
      'SUMMARY_ROW_ONLY',
    ]).annotate({
      description:
        'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
    }),
  ),
})
  .annotate({ description: 'Request message for SearchAds360Service.SearchStream.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = Schema.Struct({
  customColumnHeaders: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema).annotate({
      description: 'The headers of the custom columns in the results.',
    }),
  ),
  fieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'FieldMask that represents what fields were requested by the user.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id of the request that is used for debugging purposes.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema).annotate({
      description: 'The list of rows that matched the query.',
    }),
  ),
  summaryRow: Schema.optionalKey(
    GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.annotate({
      description:
        'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
    }),
  ),
})
  .annotate({ description: 'Response message for SearchAds360Service.SearchStream.' })
  .annotate({ identifier: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse = Schema.Schema.Type<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/doubleclicksearch':
          'View and manage your advertising data in DoubleClick Search',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/doubleclicksearch':
          'View and manage your advertising data in DoubleClick Search',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
