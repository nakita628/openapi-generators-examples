import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = type({
  'type?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'AGE_RANGE_18_24' | 'AGE_RANGE_25_34' | 'AGE_RANGE_35_44' | 'AGE_RANGE_45_54' | 'AGE_RANGE_55_64' | 'AGE_RANGE_65_UP' | 'AGE_RANGE_UNDETERMINED'",
  ).describe('Type of the age range.'),
})
  .describe('An age range criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__AgeRangeInfo' })

export type GoogleAdsSearchads360V0CommonAgeRangeInfo =
  typeof GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.infer

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = type({
  'key?': type('string').describe('The key matching the parameter tag name.'),
  'value?': type('string').describe('The value to be substituted.'),
})
  .describe(
    'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__CustomParameter' })

export type GoogleAdsSearchads360V0CommonCustomParameter =
  typeof GoogleAdsSearchads360V0CommonCustomParameterSchema.infer

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = type({
  'type?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'MOBILE' | 'TABLET' | 'DESKTOP' | 'CONNECTED_TV' | 'OTHER'",
  ).describe('Type of the device.'),
})
  .describe('A device criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__DeviceInfo' })

export type GoogleAdsSearchads360V0CommonDeviceInfo =
  typeof GoogleAdsSearchads360V0CommonDeviceInfoSchema.infer

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = type({})
  .describe(
    'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__EnhancedCpc' })

export type GoogleAdsSearchads360V0CommonEnhancedCpc =
  typeof GoogleAdsSearchads360V0CommonEnhancedCpcSchema.infer

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = type({})
  .describe(
    'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__FrequencyCapEntry' })

export type GoogleAdsSearchads360V0CommonFrequencyCapEntry =
  typeof GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema.infer

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = type({
  'type?': type("'UNSPECIFIED' | 'UNKNOWN' | 'MALE' | 'FEMALE' | 'UNDETERMINED'").describe(
    'Type of the gender.',
  ),
})
  .describe('A gender criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__GenderInfo' })

export type GoogleAdsSearchads360V0CommonGenderInfo =
  typeof GoogleAdsSearchads360V0CommonGenderInfoSchema.infer

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = type({
  'matchType?': type("'UNSPECIFIED' | 'UNKNOWN' | 'EXACT' | 'PHRASE' | 'BROAD'").describe(
    'The match type of the keyword.',
  ),
  'text?': type('string').describe('The text of the keyword (at most 80 characters and 10 words).'),
})
  .describe('A keyword criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__KeywordInfo' })

export type GoogleAdsSearchads360V0CommonKeywordInfo =
  typeof GoogleAdsSearchads360V0CommonKeywordInfoSchema.infer

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = type({
  'languageConstant?': type('string').describe('The language constant resource name.'),
})
  .describe('A language criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__LanguageInfo' })

export type GoogleAdsSearchads360V0CommonLanguageInfo =
  typeof GoogleAdsSearchads360V0CommonLanguageInfoSchema.infer

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = type({
  'type?': type("'UNSPECIFIED' | 'UNKNOWN' | 'SUBDIVISION' | 'UNIT'").describe(
    'Type of the listing group.',
  ),
})
  .describe('A listing group criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__ListingGroupInfo' })

export type GoogleAdsSearchads360V0CommonListingGroupInfo =
  typeof GoogleAdsSearchads360V0CommonListingGroupInfoSchema.infer

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = type({
  'feedItemSets?': type('string[]').describe(
    'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
  ),
  'geoTargetConstants?': type('string[]').describe(
    'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
  ),
  'radius?': type('string').describe(
    'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
  ),
  'radiusUnits?': type("'UNSPECIFIED' | 'UNKNOWN' | 'METERS' | 'MILES' | 'MILLI_MILES'").describe(
    'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
  ),
})
  .describe('A radius around a list of locations specified through a feed.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__LocationGroupInfo' })

export type GoogleAdsSearchads360V0CommonLocationGroupInfo =
  typeof GoogleAdsSearchads360V0CommonLocationGroupInfoSchema.infer

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = type({
  'geoTargetConstant?': type('string').describe('The geo target constant resource name.'),
})
  .describe('A location criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__LocationInfo' })

export type GoogleAdsSearchads360V0CommonLocationInfo =
  typeof GoogleAdsSearchads360V0CommonLocationInfoSchema.infer

export const GoogleAdsSearchads360V0CommonManualCpaSchema = type({})
  .describe(
    'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__ManualCpa' })

export type GoogleAdsSearchads360V0CommonManualCpa =
  typeof GoogleAdsSearchads360V0CommonManualCpaSchema.infer

export const GoogleAdsSearchads360V0CommonManualCpcSchema = type({
  'enhancedCpcEnabled?': type('boolean').describe(
    'Whether bids are to be enhanced based on conversion optimizer data.',
  ),
})
  .describe('Manual click-based bidding where user pays per click.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__ManualCpc' })

export type GoogleAdsSearchads360V0CommonManualCpc =
  typeof GoogleAdsSearchads360V0CommonManualCpcSchema.infer

export const GoogleAdsSearchads360V0CommonManualCpmSchema = type({})
  .describe('Manual impression-based bidding where user pays per thousand impressions.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__ManualCpm' })

export type GoogleAdsSearchads360V0CommonManualCpm =
  typeof GoogleAdsSearchads360V0CommonManualCpmSchema.infer

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
  ),
  'cpcBidFloorMicros?': type('string').describe(
    'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
  ),
  'targetRoas?': type('number').describe(
    'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
  ),
})
  .describe(
    'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversionValue' })

export type GoogleAdsSearchads360V0CommonMaximizeConversionValue =
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.infer

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
  ),
  'cpcBidFloorMicros?': type('string').describe(
    'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
  ),
  'targetCpaMicros?': type('string').describe(
    "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
  ),
})
  .describe(
    'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversions' })

export type GoogleAdsSearchads360V0CommonMaximizeConversions =
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.infer

export const GoogleAdsSearchads360V0CommonMetricsSchema = type({
  'absoluteTopImpressionPercentage?': type('number').describe(
    'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
  ),
  'allConversions?': type('number').describe(
    'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
  ),
  'allConversionsByConversionDate?': type('number').describe(
    'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
  ),
  'allConversionsFromClickToCall?': type('number').describe(
    'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
  ),
  'allConversionsFromDirections?': type('number').describe(
    'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
  ),
  'allConversionsFromInteractionsRate?': type('number').describe(
    'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
  ),
  'allConversionsFromInteractionsValuePerInteraction?': type('number').describe(
    'The value of all conversions from interactions divided by the total number of interactions.',
  ),
  'allConversionsFromMenu?': type('number').describe(
    "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
  ),
  'allConversionsFromOrder?': type('number').describe(
    'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
  ),
  'allConversionsFromOtherEngagement?': type('number').describe(
    'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
  ),
  'allConversionsFromStoreVisit?': type('number').describe(
    'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
  ),
  'allConversionsFromStoreWebsite?': type('number').describe(
    "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
  ),
  'allConversionsValue?': type('number').describe('The value of all conversions.'),
  'allConversionsValueByConversionDate?': type('number').describe(
    'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
  ),
  'allConversionsValuePerCost?': type('number').describe(
    'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
  ),
  'averageCost?': type('number').describe(
    'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
  ),
  'averageCpc?': type('number').describe(
    'The total cost of all clicks divided by the total number of clicks received.',
  ),
  'averageCpm?': type('number').describe('Average cost-per-thousand impressions (CPM).'),
  'clicks?': type('string').describe('The number of clicks.'),
  'clientAccountConversions?': type('number').describe(
    'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
  ),
  'clientAccountConversionsValue?': type('number').describe(
    'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
  ),
  'clientAccountViewThroughConversions?': type('string').describe(
    'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
  ),
  'contentBudgetLostImpressionShare?': type('number').describe(
    "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'contentImpressionShare?': type('number').describe(
    "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
  ),
  'contentRankLostImpressionShare?': type('number').describe(
    "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'conversions?': type('number').describe(
    'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
  ),
  'conversionsByConversionDate?': type('number').describe(
    'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
  ),
  'conversionsFromInteractionsRate?': type('number').describe(
    'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
  ),
  'conversionsFromInteractionsValuePerInteraction?': type('number').describe(
    'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
  ),
  'conversionsValue?': type('number').describe(
    'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
  ),
  'conversionsValueByConversionDate?': type('number').describe(
    'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
  ),
  'conversionsValuePerCost?': type('number').describe(
    'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
  ),
  'costMicros?': type('string').describe(
    'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
  ),
  'costPerAllConversions?': type('number').describe(
    'The cost of ad interactions divided by all conversions.',
  ),
  'costPerConversion?': type('number').describe(
    'Average conversion eligible cost per biddable conversion.',
  ),
  'costPerCurrentModelAttributedConversion?': type('number').describe(
    'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
  ),
  'crossDeviceConversions?': type('number').describe(
    'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
  ),
  'crossDeviceConversionsValue?': type('number').describe(
    'The sum of the value of cross-device conversions.',
  ),
  'ctr?': type('number').describe(
    'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
  ),
  'historicalCreativeQualityScore?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'BELOW_AVERAGE' | 'AVERAGE' | 'ABOVE_AVERAGE'",
  ).describe('The creative historical quality score.'),
  'historicalLandingPageQualityScore?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'BELOW_AVERAGE' | 'AVERAGE' | 'ABOVE_AVERAGE'",
  ).describe('The quality of historical landing page experience.'),
  'historicalQualityScore?': type('string').describe('The historical quality score.'),
  'historicalSearchPredictedCtr?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'BELOW_AVERAGE' | 'AVERAGE' | 'ABOVE_AVERAGE'",
  ).describe('The historical search predicted click through rate (CTR).'),
  'impressions?': type('string').describe(
    'Count of how often your ad has appeared on a search results page or website on the Google Network.',
  ),
  'interactionEventTypes?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'CLICK' | 'ENGAGEMENT' | 'VIDEO_VIEW' | 'NONE'",
  )
    .array()
    .describe('The types of payable and free interactions.'),
  'interactionRate?': type('number').describe(
    'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
  ),
  'interactions?': type('string').describe(
    'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
  ),
  'invalidClickRate?': type('number').describe(
    'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
  ),
  'invalidClicks?': type('string').describe(
    "Number of clicks Google considers illegitimate and doesn't charge you for.",
  ),
  'mobileFriendlyClicksPercentage?': type('number').describe(
    'The percentage of mobile clicks that go to a mobile-friendly page.',
  ),
  'searchAbsoluteTopImpressionShare?': type('number').describe(
    "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
  ),
  'searchBudgetLostAbsoluteTopImpressionShare?': type('number').describe(
    "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchBudgetLostImpressionShare?': type('number').describe(
    "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchBudgetLostTopImpressionShare?': type('number').describe(
    "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchClickShare?': type('number').describe(
    "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
  ),
  'searchExactMatchImpressionShare?': type('number').describe(
    "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
  ),
  'searchImpressionShare?': type('number').describe(
    "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
  ),
  'searchRankLostAbsoluteTopImpressionShare?': type('number').describe(
    "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchRankLostImpressionShare?': type('number').describe(
    "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchRankLostTopImpressionShare?': type('number').describe(
    "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
  ),
  'searchTopImpressionShare?': type('number').describe(
    "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
  ),
  'topImpressionPercentage?': type('number').describe(
    'The percent of your ad impressions that are shown anywhere above the organic search results.',
  ),
  'valuePerAllConversions?': type('number').describe(
    'The value of all conversions divided by the number of all conversions.',
  ),
  'valuePerAllConversionsByConversionDate?': type('number').describe(
    'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
  ),
  'valuePerConversion?': type('number').describe(
    'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
  ),
  'valuePerConversionsByConversionDate?': type('number').describe(
    'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
  ),
  'visits?': type('number').describe(
    "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
  ),
})
  .describe('Metrics data.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__Metrics' })

export type GoogleAdsSearchads360V0CommonMetrics =
  typeof GoogleAdsSearchads360V0CommonMetricsSchema.infer

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
  ),
  'enhancedCpcEnabled?': type('boolean').describe(
    'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
  ),
})
  .describe(
    'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__PercentCpc' })

export type GoogleAdsSearchads360V0CommonPercentCpc =
  typeof GoogleAdsSearchads360V0CommonPercentCpcSchema.infer

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = type({
  'optIn?': type('boolean').describe('Whether the campaign is opted in to real-time bidding.'),
})
  .describe(
    'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__RealTimeBiddingSetting' })

export type GoogleAdsSearchads360V0CommonRealTimeBiddingSetting =
  typeof GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema.infer

export const GoogleAdsSearchads360V0CommonSegmentsSchema = type({
  'conversionAction?': type('string').describe('Resource name of the conversion action.'),
  'conversionActionCategory?': type
    .enumerated(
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
    )
    .describe('Conversion action category.'),
  'conversionActionName?': type('string').describe('Conversion action name.'),
  'date?': type('string').describe(
    'Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.',
  ),
  'dayOfWeek?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Day of the week, for example, MONDAY.'),
  'device?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'MOBILE' | 'TABLET' | 'DESKTOP' | 'CONNECTED_TV' | 'OTHER'",
  ).describe('Device to which metrics apply.'),
  'month?': type('string').describe(
    'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
  ),
  'quarter?': type('string').describe(
    'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
  ),
  'week?': type('string').describe(
    'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year, formatted as yyyy.',
  ),
})
  .describe('Segment only fields.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__Segments' })

export type GoogleAdsSearchads360V0CommonSegments =
  typeof GoogleAdsSearchads360V0CommonSegmentsSchema.infer

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
  ),
  'cpcBidFloorMicros?': type('string').describe(
    'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
  ),
  'targetCpaMicros?': type('string').describe(
    'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
  ),
})
  .describe(
    'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetCpa' })

export type GoogleAdsSearchads360V0CommonTargetCpa =
  typeof GoogleAdsSearchads360V0CommonTargetCpaSchema.infer

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = type({})
  .describe(
    'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetCpm' })

export type GoogleAdsSearchads360V0CommonTargetCpm =
  typeof GoogleAdsSearchads360V0CommonTargetCpmSchema.infer

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
  ),
  'location?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'ANYWHERE_ON_PAGE' | 'TOP_OF_PAGE' | 'ABSOLUTE_TOP_OF_PAGE'",
  ).describe('The targeted location on the search results page.'),
  'locationFractionMicros?': type('string').describe(
    'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
  ),
})
  .describe(
    'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetImpressionShare' })

export type GoogleAdsSearchads360V0CommonTargetImpressionShare =
  typeof GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.infer

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
  ),
})
  .describe(
    'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetOutrankShare' })

export type GoogleAdsSearchads360V0CommonTargetOutrankShare =
  typeof GoogleAdsSearchads360V0CommonTargetOutrankShareSchema.infer

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = type({
  'bidOnly?': type('boolean').describe(
    'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
  ),
  'targetingDimension?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'KEYWORD' | 'AUDIENCE' | 'TOPIC' | 'GENDER' | 'AGE_RANGE' | 'PLACEMENT' | 'PARENTAL_STATUS' | 'INCOME_RANGE'",
  ).describe('The targeting dimension that these settings apply to.'),
})
  .describe('The list of per-targeting-dimension targeting settings.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetRestriction' })

export type GoogleAdsSearchads360V0CommonTargetRestriction =
  typeof GoogleAdsSearchads360V0CommonTargetRestrictionSchema.infer

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
  ),
  'cpcBidFloorMicros?': type('string').describe(
    'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
  ),
  'targetRoas?': type('number').describe(
    'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
  ),
})
  .describe(
    'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetRoas' })

export type GoogleAdsSearchads360V0CommonTargetRoas =
  typeof GoogleAdsSearchads360V0CommonTargetRoasSchema.infer

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = type({
  'cpcBidCeilingMicros?': type('string').describe(
    'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
  ),
  'targetSpendMicros?': type('string').describe(
    'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
  ),
})
  .describe(
    'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetSpend' })

export type GoogleAdsSearchads360V0CommonTargetSpend =
  typeof GoogleAdsSearchads360V0CommonTargetSpendSchema.infer

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = type({
  'targetRestrictions?': type(GoogleAdsSearchads360V0CommonTargetRestrictionSchema)
    .array()
    .describe(
      'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
    ),
})
  .describe(
    'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TargetingSetting' })

export type GoogleAdsSearchads360V0CommonTargetingSetting =
  typeof GoogleAdsSearchads360V0CommonTargetingSettingSchema.infer

export const GoogleAdsSearchads360V0CommonTextLabelSchema = type({
  'backgroundColor?': type('string').describe(
    "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
  ),
  'description?': type('string').describe(
    'A short description of the label. The length must be no more than 200 characters.',
  ),
})
  .describe('A type of label displaying text on a colored background.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__TextLabel' })

export type GoogleAdsSearchads360V0CommonTextLabel =
  typeof GoogleAdsSearchads360V0CommonTextLabelSchema.infer

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = type({
  'userList?': type('string').describe('The User List resource name.'),
})
  .describe(
    'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Common__UserListInfo' })

export type GoogleAdsSearchads360V0CommonUserListInfo =
  typeof GoogleAdsSearchads360V0CommonUserListInfoSchema.infer

export const GoogleAdsSearchads360V0CommonValueSchema = type({
  'booleanValue?': type('boolean').describe('A boolean.'),
  'doubleValue?': type('number').describe('A double.'),
  'floatValue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('A float.'),
  'int64Value?': type('string').describe('An int64.'),
  'stringValue?': type('string').describe('A string.'),
})
  .describe('A generic data container.')
  .configure({ ref: 'GoogleAdsSearchads360V0Common__Value' })

export type GoogleAdsSearchads360V0CommonValue =
  typeof GoogleAdsSearchads360V0CommonValueSchema.infer

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = type({
  'argument?': type('string').describe('Argument of webpage targeting condition.'),
  'operand?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'URL' | 'CATEGORY' | 'PAGE_TITLE' | 'PAGE_CONTENT' | 'CUSTOM_LABEL'",
  ).describe('Operand of webpage targeting condition.'),
  'operator?': type("'UNSPECIFIED' | 'UNKNOWN' | 'EQUALS' | 'CONTAINS'").describe(
    'Operator of webpage targeting condition.',
  ),
})
  .describe("Logical expression for targeting webpages of an advertiser's website.")
  .configure({ ref: 'GoogleAdsSearchads360V0Common__WebpageConditionInfo' })

export type GoogleAdsSearchads360V0CommonWebpageConditionInfo =
  typeof GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema.infer

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = type({
  'conditions?': type(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema)
    .array()
    .describe(
      "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
    ),
  'coveragePercentage?': type('number').describe(
    'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
  ),
  'criterionName?': type('string').describe(
    'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
  ),
})
  .describe("Represents a criterion for targeting webpages of an advertiser's website.")
  .configure({ ref: 'GoogleAdsSearchads360V0Common__WebpageInfo' })

export type GoogleAdsSearchads360V0CommonWebpageInfo =
  typeof GoogleAdsSearchads360V0CommonWebpageInfoSchema.infer

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = type({
  'fieldName?': type('string').describe('The name of a field or a oneof'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If field_name is a repeated field, this is the element that failed',
  ),
})
  .describe('A part of a field path.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors_ErrorLocation_FieldPathElement' })

export type GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElement =
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema.infer

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = type({
  'authenticationError?': type
    .enumerated(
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
    )
    .describe('Indicates failure to properly authenticate user.'),
  'authorizationError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'USER_PERMISSION_DENIED' | 'PROJECT_DISABLED' | 'AUTHORIZATION_ERROR' | 'ACTION_NOT_PERMITTED' | 'INCOMPLETE_SIGNUP' | 'CUSTOMER_NOT_ENABLED' | 'MISSING_TOS' | 'INVALID_LOGIN_CUSTOMER_ID_SERVING_CUSTOMER_ID_COMBINATION' | 'SERVICE_ACCESS_DENIED' | 'ACCESS_DENIED_FOR_ACCOUNT_TYPE' | 'METRIC_ACCESS_DENIED'",
  ).describe('An error encountered when trying to authorize a user.'),
  'dateError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'INVALID_FIELD_VALUES_IN_DATE' | 'INVALID_FIELD_VALUES_IN_DATE_TIME' | 'INVALID_STRING_DATE' | 'INVALID_STRING_DATE_TIME_MICROS' | 'INVALID_STRING_DATE_TIME_SECONDS' | 'INVALID_STRING_DATE_TIME_SECONDS_WITH_OFFSET' | 'EARLIER_THAN_MINIMUM_DATE' | 'LATER_THAN_MAXIMUM_DATE' | 'DATE_RANGE_MINIMUM_DATE_LATER_THAN_MAXIMUM_DATE' | 'DATE_RANGE_MINIMUM_AND_MAXIMUM_DATES_BOTH_NULL'",
  ).describe('The reasons for the date error'),
  'dateRangeError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'INVALID_DATE' | 'START_DATE_AFTER_END_DATE' | 'CANNOT_SET_DATE_TO_PAST' | 'AFTER_MAXIMUM_ALLOWABLE_DATE' | 'CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED'",
  ).describe('The reasons for the date range error'),
  'distinctError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'DUPLICATE_ELEMENT' | 'DUPLICATE_TYPE'",
  ).describe('The reasons for the distinct error'),
  'headerError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'INVALID_USER_SELECTED_CUSTOMER_ID' | 'INVALID_LOGIN_CUSTOMER_ID'",
  ).describe('The reasons for the header error.'),
  'internalError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'INTERNAL_ERROR' | 'ERROR_CODE_NOT_PUBLISHED' | 'TRANSIENT_ERROR' | 'DEADLINE_EXCEEDED'",
  ).describe('An unexpected server-side error.'),
  'queryError?': type
    .enumerated(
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
    )
    .describe('An error with the query'),
  'quotaError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'RESOURCE_EXHAUSTED' | 'RESOURCE_TEMPORARILY_EXHAUSTED'",
  ).describe('An error with the amonut of quota remaining.'),
  'requestError?': type
    .enumerated(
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
    )
    .describe('An error caused by the request'),
  'sizeLimitError?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'REQUEST_SIZE_LIMIT_EXCEEDED' | 'RESPONSE_SIZE_LIMIT_EXCEEDED'",
  ).describe('The reasons for the size limit error'),
})
  .describe('The error reason represented by type and enum.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__ErrorCode' })

export type GoogleAdsSearchads360V0ErrorsErrorCode =
  typeof GoogleAdsSearchads360V0ErrorsErrorCodeSchema.infer

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = type({
  'rateName?': type('string').describe(
    'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
  ),
  'rateScope?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ACCOUNT' | 'DEVELOPER'").describe(
    'The rate scope of the quota limit.',
  ),
  'retryDelay?': type('string').describe(
    'Backoff period that customers should wait before sending next request.',
  ),
})
  .describe('Additional quota error details when there is QuotaError.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__QuotaErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsQuotaErrorDetails =
  typeof GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema.infer

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = type({
  'quotaErrorDetails?': GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema.describe(
    'Details on the quota error, including the scope (account or developer), the rate bucket name and the retry delay.',
  ),
  'unpublishedErrorCode?': type('string').describe(
    "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
  ),
})
  .describe('Additional error details.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__ErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsErrorDetails =
  typeof GoogleAdsSearchads360V0ErrorsErrorDetailsSchema.infer

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = type({
  'fieldPathElements?': type(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema)
    .array()
    .describe('A field path that indicates which field was invalid in the request.'),
})
  .describe('Describes the part of the request proto that caused the error.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__ErrorLocation' })

export type GoogleAdsSearchads360V0ErrorsErrorLocation =
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationSchema.infer

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = type({
  'details?': GoogleAdsSearchads360V0ErrorsErrorDetailsSchema.describe(
    'Additional error details, which are returned by certain error codes. Most error codes do not include details.',
  ),
  'errorCode?': GoogleAdsSearchads360V0ErrorsErrorCodeSchema.describe(
    'An enum value that indicates which error occurred.',
  ),
  'location?': GoogleAdsSearchads360V0ErrorsErrorLocationSchema.describe(
    'Describes the part of the request proto that caused the error.',
  ),
  'message?': type('string').describe('A human-readable description of the error.'),
  'trigger?': GoogleAdsSearchads360V0CommonValueSchema.describe(
    'The value that triggered the error.',
  ),
})
  .describe('SearchAds360-specific error.')
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Error' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Error =
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema.infer

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = type({
  'errors?': type(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema)
    .array()
    .describe('The list of errors that occurred.'),
  'requestId?': type('string').describe(
    'The unique ID of the request that is used for debugging purposes.',
  ),
})
  .describe(
    "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Failure' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Failure =
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = type({
  'qualityScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
  ),
})
  .describe('A container for ad group criterion quality information.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_AdGroupCriterion_QualityInfo' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = type({
  'domainName?': type('string').describe(
    'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
  ),
  'languageCode?': type('string').describe(
    'Required. The language code specifying the language of the domain, for example, "en".',
  ),
  'useSuppliedUrlsOnly?': type('boolean').describe(
    'Whether the campaign uses advertiser supplied URLs exclusively.',
  ),
})
  .describe('The setting for controlling Dynamic Search Ads (DSA).')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_DynamicSearchAdsSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting =
  typeof GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = type({
  'negativeGeoTargetType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'PRESENCE_OR_INTEREST' | 'PRESENCE'",
  ).describe('The setting used for negative geotargeting in this particular campaign.'),
  'positiveGeoTargetType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'PRESENCE_OR_INTEREST' | 'SEARCH_INTEREST' | 'PRESENCE'",
  ).describe('The setting used for positive geotargeting in this particular campaign.'),
})
  .describe('Represents a collection of settings related to ads geotargeting.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_GeoTargetTypeSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting =
  typeof GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = type({
  'targetContentNetwork?': type('boolean').describe(
    'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
  ),
  'targetGoogleSearch?': type('boolean').describe(
    'Whether ads will be served with google.com search results.',
  ),
  'targetPartnerSearchNetwork?': type('boolean').describe(
    'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
  ),
  'targetSearchNetwork?': type('boolean').describe(
    'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
  ),
})
  .describe('The network settings for the campaign.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_NetworkSettings' })

export type GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings =
  typeof GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = type({
  'optimizationGoalTypes?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'CALL_CLICKS' | 'DRIVING_DIRECTIONS' | 'APP_PRE_REGISTRATION'",
  )
    .array()
    .describe('The list of optimization goal types.'),
})
  .describe(
    'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_OptimizationGoalSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting =
  typeof GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = type({
  'conversionActions?': type('string[]').describe(
    'The selected set of conversion actions for optimizing this campaign.',
  ),
})
  .describe(
    'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_SelectiveOptimization' })

export type GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization =
  typeof GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = type({
  'campaignPriority?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
  ),
  'enableLocal?': type('boolean').describe('Whether to include local products.'),
  'feedLabel?': type('string').describe(
    "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
  ),
  'merchantId?': type('string').describe(
    'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
  ),
  'salesCountry?': type('string').describe(
    'Sales country of products to include in the campaign. ',
  ),
  'useVehicleInventory?': type('boolean').describe(
    'Immutable. Whether to target Vehicle Listing inventory.',
  ),
})
  .describe(
    'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_ShoppingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting =
  typeof GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = type({
  'trackingUrl?': type('string').describe('Output only. The url used for dynamic tracking.'),
})
  .describe('Campaign-level settings for tracking information.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_TrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting =
  typeof GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema = type({
  'attributionModel?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'EXTERNAL' | 'GOOGLE_ADS_LAST_CLICK' | 'GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK' | 'GOOGLE_SEARCH_ATTRIBUTION_LINEAR' | 'GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY' | 'GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED' | 'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN'",
  ).describe('The attribution model type of this conversion action.'),
  'dataDrivenModelStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'AVAILABLE' | 'STALE' | 'EXPIRED' | 'NEVER_GENERATED'",
  ).describe(
    'Output only. The status of the data-driven attribution model for the conversion action.',
  ),
})
  .describe("Settings related to this conversion action's attribution model.")
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_AttributionModelSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings =
  typeof GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema.infer

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema = type({
  'activityGroupTag?': type('string').describe(
    'Output only. String used to identify a Floodlight activity group when reporting conversions.',
  ),
  'activityId?': type('string').describe(
    'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
  ),
  'activityTag?': type('string').describe(
    'Output only. String used to identify a Floodlight activity when reporting conversions.',
  ),
})
  .describe('Settings related to a Floodlight conversion action.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_FloodlightSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings =
  typeof GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema.infer

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = type({
  'alwaysUseDefaultValue?': type('boolean').describe(
    'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
  ),
  'defaultCurrencyCode?': type('string').describe(
    'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
  ),
  'defaultValue?': type('number').describe(
    'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
  ),
})
  .describe(
    'Settings related to the value for conversion events associated with this conversion action.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_ValueSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionValueSettings =
  typeof GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdSchema = type({
  'displayUrl?': type('string').describe(
    'The URL that appears in the ad description for some ad formats.',
  ),
  'finalUrls?': type('string[]').describe(
    'The list of possible final URLs after all cross-domain redirects for the ad.',
  ),
  'id?': type('string').describe('Output only. The ID of the ad.'),
  'name?': type('string').describe(
    'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Output only. The type of ad.'),
})
  .describe('An ad.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__Ad' })

export type GoogleAdsSearchads360V0ResourcesAd =
  typeof GoogleAdsSearchads360V0ResourcesAdSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = type({
  'adRotationMode?': type("'UNSPECIFIED' | 'UNKNOWN' | 'OPTIMIZE' | 'ROTATE_FOREVER'").describe(
    'The ad rotation mode of the ad group.',
  ),
  'cpcBidMicros?': type('string').describe('The maximum CPC (cost-per-click) bid.'),
  'creationTime?': type('string').describe(
    'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
  ),
  'endDate?': type('string').describe(
    "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
  ),
  'engineId?': type('string').describe(
    'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
  ),
  'engineStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'AD_GROUP_ELIGIBLE' | 'AD_GROUP_EXPIRED' | 'AD_GROUP_REMOVED' | 'AD_GROUP_DRAFT' | 'AD_GROUP_PAUSED' | 'AD_GROUP_SERVING' | 'AD_GROUP_SUBMITTED' | 'CAMPAIGN_PAUSED' | 'ACCOUNT_PAUSED'",
  ).describe('Output only. The Engine Status for ad group.'),
  'id?': type('string').describe('Output only. The ID of the ad group.'),
  'labels?': type('string[]').describe(
    'Output only. The resource names of labels attached to this ad group.',
  ),
  'languageCode?': type('string').describe(
    'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'name?': type('string').describe(
    'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
  ),
  'startDate?': type('string').describe(
    "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'REMOVED'").describe(
    'The status of the ad group.',
  ),
  'targetingSetting?': GoogleAdsSearchads360V0CommonTargetingSettingSchema.describe(
    'Setting for targeting related features.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Immutable. The type of the ad group.'),
})
  .describe('An ad group.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroup' })

export type GoogleAdsSearchads360V0ResourcesAdGroup =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = type({
  'ad?': GoogleAdsSearchads360V0ResourcesAdSchema.describe('Immutable. The ad.'),
  'creationTime?': type('string').describe(
    'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'engineId?': type('string').describe(
    'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
  ),
  'engineStatus?': type
    .enumerated(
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
    )
    .describe(
      'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
    ),
  'labels?': type('string[]').describe(
    'Output only. The resource names of labels attached to this ad group ad.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'REMOVED'").describe(
    'The status of the ad.',
  ),
})
  .describe('An ad group ad.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAd' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAd =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = type({
  'adGroupAd?': type('string').describe(
    'Immutable. The ad group ad to which the label is attached.',
  ),
  'label?': type('string').describe('Immutable. The label assigned to the ad group ad.'),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
  ),
})
  .describe('A relationship between an ad group ad and a label.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAdLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAdLabel =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe(
    'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAudienceView' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAudienceView =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = type({
  'bidModifier?': type('number').describe(
    'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
  ),
  'device?': GoogleAdsSearchads360V0CommonDeviceInfoSchema.describe(
    'Immutable. A device criterion.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('Represents an ad group bid modifier.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupBidModifier' })

export type GoogleAdsSearchads360V0ResourcesAdGroupBidModifier =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = type({
  'adGroup?': type('string').describe('Immutable. The ad group to which the criterion belongs.'),
  'ageRange?': GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.describe('Immutable. Age range.'),
  'bidModifier?': type('number').describe(
    'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
  ),
  'cpcBidMicros?': type('string').describe('The CPC (cost-per-click) bid.'),
  'creationTime?': type('string').describe(
    'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
  ),
  'criterionId?': type('string').describe('Output only. The ID of the criterion.'),
  'effectiveCpcBidMicros?': type('string').describe(
    'Output only. The effective CPC (cost-per-click) bid.',
  ),
  'engineId?': type('string').describe(
    'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
  ),
  'engineStatus?': type
    .enumerated(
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
    )
    .describe('Output only. The Engine Status for ad group criterion.'),
  'finalUrlSuffix?': type('string').describe('URL template for appending params to final URL.'),
  'finalUrls?': type('string[]').describe(
    'The list of possible final URLs after all cross-domain redirects for the ad.',
  ),
  'gender?': GoogleAdsSearchads360V0CommonGenderInfoSchema.describe('Immutable. Gender.'),
  'keyword?': GoogleAdsSearchads360V0CommonKeywordInfoSchema.describe('Immutable. Keyword.'),
  'labels?': type('string[]').describe(
    'Output only. The resource names of labels attached to this ad group criterion.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'listingGroup?': GoogleAdsSearchads360V0CommonListingGroupInfoSchema.describe(
    'Immutable. Listing group.',
  ),
  'location?': GoogleAdsSearchads360V0CommonLocationInfoSchema.describe('Immutable. Location.'),
  'negative?': type('boolean').describe(
    'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
  ),
  'qualityInfo?': GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema.describe(
    'Output only. Information regarding the quality of the criterion.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'REMOVED'").describe(
    'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
  ),
  'trackingUrlTemplate?': type('string').describe(
    'The URL template for constructing a tracking URL.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Output only. The type of the criterion.'),
  'userList?': GoogleAdsSearchads360V0CommonUserListInfoSchema.describe(
    'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
  ),
  'webpage?': GoogleAdsSearchads360V0CommonWebpageInfoSchema.describe('Immutable. Webpage'),
})
  .describe('An ad group criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterion' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterion =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = type({
  'adGroupCriterion?': type('string').describe(
    'Immutable. The ad group criterion to which the label is attached.',
  ),
  'label?': type('string').describe('Immutable. The label assigned to the ad group criterion.'),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
  ),
})
  .describe('A relationship between an ad group criterion and a label.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterionLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema.infer

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = type({
  'adGroup?': type('string').describe('Immutable. The ad group to which the label is attached.'),
  'label?': type('string').describe('Immutable. The label assigned to the ad group.'),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
  ),
})
  .describe('A relationship between an ad group and a label.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupLabel =
  typeof GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema.infer

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('An age range view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__AgeRangeView' })

export type GoogleAdsSearchads360V0ResourcesAgeRangeView =
  typeof GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = type({
  'campaignCount?': type('string').describe(
    'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
  ),
  'currencyCode?': type('string').describe(
    "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
  ),
  'effectiveCurrencyCode?': type('string').describe(
    "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
  ),
  'enhancedCpc?': GoogleAdsSearchads360V0CommonEnhancedCpcSchema.describe(
    'A bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely.',
  ),
  'id?': type('string').describe('Output only. The ID of the bidding strategy.'),
  'maximizeConversionValue?': GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.describe(
    'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  ),
  'maximizeConversions?': GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.describe(
    'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  ),
  'name?': type('string').describe(
    'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
  ),
  'nonRemovedCampaignCount?': type('string').describe(
    'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'REMOVED'").describe(
    'Output only. The status of the bidding strategy. This field is read-only.',
  ),
  'targetCpa?': GoogleAdsSearchads360V0CommonTargetCpaSchema.describe(
    'A bidding strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  ),
  'targetImpressionShare?': GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.describe(
    'A bidding strategy that automatically optimizes towards a chosen percentage of impressions.',
  ),
  'targetOutrankShare?': GoogleAdsSearchads360V0CommonTargetOutrankShareSchema.describe(
    'A bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This field is deprecated. Creating a new bidding strategy with this field or attaching bidding strategies with this field to a campaign will fail. Mutates to strategies that already have this scheme populated are allowed.',
  ),
  'targetRoas?': GoogleAdsSearchads360V0CommonTargetRoasSchema.describe(
    'A bidding strategy that helps you maximize revenue while averaging a specific target Return On Ad Spend (ROAS).',
  ),
  'targetSpend?': GoogleAdsSearchads360V0CommonTargetSpendSchema.describe(
    'A bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
    ),
})
  .describe('A bidding strategy.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__BiddingStrategy' })

export type GoogleAdsSearchads360V0ResourcesBiddingStrategy =
  typeof GoogleAdsSearchads360V0ResourcesBiddingStrategySchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = type({
  'adServingOptimizationStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'OPTIMIZE' | 'CONVERSION_OPTIMIZE' | 'ROTATE' | 'ROTATE_INDEFINITELY' | 'UNAVAILABLE'",
  ).describe('The ad serving optimization status of the campaign.'),
  'advertisingChannelSubType?': type
    .enumerated(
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
    )
    .describe(
      'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
    ),
  'advertisingChannelType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'SEARCH' | 'DISPLAY' | 'SHOPPING' | 'HOTEL' | 'VIDEO' | 'MULTI_CHANNEL' | 'LOCAL' | 'SMART' | 'PERFORMANCE_MAX' | 'LOCAL_SERVICES' | 'DISCOVERY' | 'TRAVEL'",
  ).describe(
    'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
  ),
  'biddingStrategy?': type('string').describe('Portfolio bidding strategy used by campaign.'),
  'biddingStrategySystemStatus?': type
    .enumerated(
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
    )
    .describe("Output only. The system status of the campaign's bidding strategy."),
  'biddingStrategyType?': type
    .enumerated(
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
    )
    .describe(
      'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
    ),
  'campaignBudget?': type('string').describe('The budget of the campaign.'),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
  ),
  'creationTime?': type('string').describe(
    'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
  ),
  'dynamicSearchAdsSetting?':
    GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema.describe(
      'The setting for controlling Dynamic Search Ads (DSA).',
    ),
  'endDate?': type('string').describe(
    "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
  ),
  'engineId?': type('string').describe(
    'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
  ),
  'excludedParentAssetFieldTypes?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
    ),
  'finalUrlSuffix?': type('string').describe(
    'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
  ),
  'frequencyCaps?': type(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema)
    .array()
    .describe("A list that limits how often each user will see this campaign's ads."),
  'geoTargetTypeSetting?':
    GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema.describe(
      'The setting for ads geotargeting.',
    ),
  'id?': type('string').describe('Output only. The ID of the campaign.'),
  'labels?': type('string[]').describe(
    'Output only. The resource names of labels attached to this campaign.',
  ),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'manualCpa?': GoogleAdsSearchads360V0CommonManualCpaSchema.describe(
    'Standard Manual CPA bidding strategy. Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. Supported only for Local Services campaigns.',
  ),
  'manualCpc?': GoogleAdsSearchads360V0CommonManualCpcSchema.describe(
    'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click.',
  ),
  'manualCpm?': GoogleAdsSearchads360V0CommonManualCpmSchema.describe(
    'Standard Manual CPM bidding strategy. Manual impression-based bidding where user pays per thousand impressions.',
  ),
  'maximizeConversionValue?': GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.describe(
    'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget.',
  ),
  'maximizeConversions?': GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.describe(
    'Standard Maximize Conversions bidding strategy that automatically maximizes number of conversions while spending your budget.',
  ),
  'name?': type('string').describe(
    'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
  ),
  'networkSettings?': GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema.describe(
    'The network settings for the campaign.',
  ),
  'optimizationGoalSetting?':
    GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema.describe(
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
    ),
  'percentCpc?': GoogleAdsSearchads360V0CommonPercentCpcSchema.describe(
    'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service.',
  ),
  'realTimeBiddingSetting?': GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema.describe(
    'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
  ),
  'selectiveOptimization?':
    GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema.describe(
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
    ),
  'servingStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'SERVING' | 'NONE' | 'ENDED' | 'PENDING' | 'SUSPENDED'",
  ).describe('Output only. The ad serving status of the campaign.'),
  'shoppingSetting?': GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema.describe(
    'The setting for controlling Shopping campaigns.',
  ),
  'startDate?': type('string').describe(
    "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'REMOVED'").describe(
    'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
  ),
  'targetCpa?': GoogleAdsSearchads360V0CommonTargetCpaSchema.describe(
    'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  ),
  'targetCpm?': GoogleAdsSearchads360V0CommonTargetCpmSchema.describe(
    'A bidding strategy that automatically optimizes cost per thousand impressions.',
  ),
  'targetImpressionShare?': GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.describe(
    'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions.',
  ),
  'targetRoas?': GoogleAdsSearchads360V0CommonTargetRoasSchema.describe(
    'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS).',
  ),
  'targetSpend?': GoogleAdsSearchads360V0CommonTargetSpendSchema.describe(
    'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget.',
  ),
  'trackingSetting?': GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema.describe(
    'Output only. Campaign-level settings for tracking information.',
  ),
  'trackingUrlTemplate?': type('string').describe(
    'The URL template for constructing a tracking URL.',
  ),
  'urlCustomParameters?': type(GoogleAdsSearchads360V0CommonCustomParameterSchema)
    .array()
    .describe(
      'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
    ),
  'urlExpansionOptOut?': type('boolean').describe(
    "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
  ),
})
  .describe('A campaign.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__Campaign' })

export type GoogleAdsSearchads360V0ResourcesCampaign =
  typeof GoogleAdsSearchads360V0ResourcesCampaignSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
  ),
})
  .describe(
    'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CampaignAudienceView' })

export type GoogleAdsSearchads360V0ResourcesCampaignAudienceView =
  typeof GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = type({
  'amountMicros?': type('string').describe(
    'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
  ),
  'deliveryMethod?': type("'UNSPECIFIED' | 'UNKNOWN' | 'STANDARD' | 'ACCELERATED'").describe(
    'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
  ),
  'period?': type("'UNSPECIFIED' | 'UNKNOWN' | 'DAILY' | 'FIXED_DAILY' | 'CUSTOM_PERIOD'").describe(
    'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
  ),
})
  .describe('A campaign budget.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CampaignBudget' })

export type GoogleAdsSearchads360V0ResourcesCampaignBudget =
  typeof GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = type({
  'ageRange?': GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.describe('Immutable. Age range.'),
  'bidModifier?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
    ),
  'criterionId?': type('string').describe(
    'Output only. The ID of the criterion. This field is ignored during mutate.',
  ),
  'device?': GoogleAdsSearchads360V0CommonDeviceInfoSchema.describe('Immutable. Device.'),
  'displayName?': type('string').describe(
    'Output only. The display name of the criterion. This field is ignored for mutates.',
  ),
  'gender?': GoogleAdsSearchads360V0CommonGenderInfoSchema.describe('Immutable. Gender.'),
  'keyword?': GoogleAdsSearchads360V0CommonKeywordInfoSchema.describe('Immutable. Keyword.'),
  'language?': GoogleAdsSearchads360V0CommonLanguageInfoSchema.describe('Immutable. Language.'),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'location?': GoogleAdsSearchads360V0CommonLocationInfoSchema.describe('Immutable. Location.'),
  'locationGroup?': GoogleAdsSearchads360V0CommonLocationGroupInfoSchema.describe(
    'Immutable. Location Group',
  ),
  'negative?': type('boolean').describe(
    'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'REMOVED'").describe(
    'The status of the criterion.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Output only. The type of the criterion.'),
  'userList?': GoogleAdsSearchads360V0CommonUserListInfoSchema.describe(
    'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
  ),
  'webpage?': GoogleAdsSearchads360V0CommonWebpageInfoSchema.describe('Immutable. Webpage.'),
})
  .describe('A campaign criterion.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CampaignCriterion' })

export type GoogleAdsSearchads360V0ResourcesCampaignCriterion =
  typeof GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema.infer

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = type({
  'campaign?': type('string').describe('Immutable. The campaign to which the label is attached.'),
  'label?': type('string').describe('Immutable. The label assigned to the campaign.'),
  'resourceName?': type('string').describe(
    'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
  ),
})
  .describe('Represents a relationship between a campaign and a label.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CampaignLabel' })

export type GoogleAdsSearchads360V0ResourcesCampaignLabel =
  typeof GoogleAdsSearchads360V0ResourcesCampaignLabelSchema.infer

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = type({
  'appId?': type('string').describe('App ID for an app conversion action.'),
  'attributionModelSettings?':
    GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema.describe(
      "Settings related to this conversion action's attribution model.",
    ),
  'category?': type
    .enumerated(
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
    )
    .describe('The category of conversions reported for this conversion action.'),
  'clickThroughLookbackWindowDays?': type('string').describe(
    'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
  ),
  'creationTime?': type('string').describe(
    "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
  ),
  'floodlightSettings?':
    GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema.describe(
      'Output only. Floodlight settings for Floodlight conversion types.',
    ),
  'id?': type('string').describe('Output only. The ID of the conversion action.'),
  'includeInClientAccountConversionsMetric?': type('boolean').describe(
    'Whether this conversion action should be included in the "client_account_conversions" metric.',
  ),
  'includeInConversionsMetric?': type('boolean').describe(
    'Output only. Whether this conversion action should be included in the "conversions" metric.',
  ),
  'name?': type('string').describe(
    'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
  ),
  'ownerCustomer?': type('string').describe(
    'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
  ),
  'primaryForGoal?': type('boolean').describe(
    "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'REMOVED' | 'HIDDEN'").describe(
    'The status of this conversion action for conversion event accrual.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Immutable. The type of this conversion action.'),
  'valueSettings?': GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema.describe(
    'Settings related to the value for conversion events associated with this conversion action.',
  ),
})
  .describe('A conversion action.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__ConversionAction' })

export type GoogleAdsSearchads360V0ResourcesConversionAction =
  typeof GoogleAdsSearchads360V0ResourcesConversionActionSchema.infer

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = type({
  'acceptedCustomerDataTerms?': type('boolean').describe(
    'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
  ),
  'conversionTrackingId?': type('string').describe(
    "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
  ),
  'conversionTrackingStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'NOT_CONVERSION_TRACKED' | 'CONVERSION_TRACKING_MANAGED_BY_SELF' | 'CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER' | 'CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER'",
  ).describe(
    'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
  ),
  'crossAccountConversionTrackingId?': type('string').describe(
    "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
  ),
  'enhancedConversionsForLeadsEnabled?': type('boolean').describe(
    'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
  ),
  'googleAdsConversionCustomer?': type('string').describe(
    'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
  ),
  'googleAdsCrossAccountConversionTrackingId?': type('string').describe(
    "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
  ),
})
  .describe('A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__ConversionTrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesConversionTrackingSetting =
  typeof GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = type({
  'description?': type('string').describe(
    'Output only. User-defined description of the custom column.',
  ),
  'id?': type('string').describe('Output only. ID of the custom column.'),
  'name?': type('string').describe('Output only. User-defined name of the custom column.'),
  'queryable?': type('boolean').describe(
    'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
  ),
  'referencedSystemColumns?': type('string[]').describe(
    'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
  ),
  'referencesAttributes?': type('boolean').describe(
    'Output only. True when the custom column is referring to one or more attributes.',
  ),
  'referencesMetrics?': type('boolean').describe(
    'Output only. True when the custom column is referring to one or more metrics.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
  ),
  'valueType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'STRING' | 'INT64' | 'DOUBLE' | 'BOOLEAN'",
  ).describe('Output only. The type of the result value of the custom column.'),
})
  .describe(
    'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CustomColumn' })

export type GoogleAdsSearchads360V0ResourcesCustomColumn =
  typeof GoogleAdsSearchads360V0ResourcesCustomColumnSchema.infer

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema = type({
  'advertiserId?': type('string').describe(
    'Output only. ID of the Campaign Manager advertiser associated with this customer.',
  ),
  'networkId?': type('string').describe(
    'Output only. ID of the Campaign Manager network associated with this customer.',
  ),
  'timeZone?': type('string').describe(
    'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
  ),
})
  .describe('DoubleClick Campaign Manager (DCM) setting for a manager customer.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__DoubleClickCampaignManagerSetting' })

export type GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting =
  typeof GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema.infer

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = type({
  'accountStatus?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'PAUSED' | 'SUSPENDED' | 'REMOVED' | 'DRAFT'",
  ).describe('Output only. Account status, for example, Enabled, Paused, Removed, etc.'),
  'accountType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'BAIDU' | 'ENGINE_TRACK' | 'FACEBOOK' | 'FACEBOOK_GATEWAY' | 'GOOGLE_ADS' | 'MICROSOFT' | 'SEARCH_ADS_360' | 'YAHOO_JAPAN'",
  ).describe(
    'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
  ),
  'autoTaggingEnabled?': type('boolean').describe(
    'Whether auto-tagging is enabled for the customer.',
  ),
  'conversionTrackingSetting?':
    GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema.describe(
      'Output only. Conversion tracking setting for a customer.',
    ),
  'creationTime?': type('string').describe(
    'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
  ),
  'currencyCode?': type('string').describe(
    'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
  ),
  'descriptiveName?': type('string').describe(
    'Optional, non-unique descriptive name of the customer.',
  ),
  'doubleClickCampaignManagerSetting?':
    GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema.describe(
      'Output only. DoubleClick Campaign Manager (DCM) setting for a manager customer.',
    ),
  'engineId?': type('string').describe(
    'Output only. ID of the account in the external engine account.',
  ),
  'finalUrlSuffix?': type('string').describe(
    'The URL template for appending params to the final URL.',
  ),
  'id?': type('string').describe('Output only. The ID of the customer.'),
  'lastModifiedTime?': type('string').describe(
    'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
  ),
  'manager?': type('boolean').describe('Output only. Whether the customer is a manager.'),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
  ),
  'status?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'CANCELED' | 'SUSPENDED' | 'CLOSED'",
  ).describe('Output only. The status of the customer.'),
  'timeZone?': type('string').describe('Immutable. The local timezone ID of the customer.'),
  'trackingUrlTemplate?': type('string').describe(
    'The URL template for constructing a tracking URL out of parameters.',
  ),
})
  .describe('A customer.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__Customer' })

export type GoogleAdsSearchads360V0ResourcesCustomer =
  typeof GoogleAdsSearchads360V0ResourcesCustomerSchema.infer

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = type({
  'appliedLabels?': type('string[]').describe(
    'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
  ),
  'clientCustomer?': type('string').describe(
    'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
  ),
  'currencyCode?': type('string').describe(
    "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
  ),
  'descriptiveName?': type('string').describe(
    'Output only. Descriptive name for the client. Read only.',
  ),
  'hidden?': type('boolean').describe(
    'Output only. Specifies whether this is a hidden account. Read only.',
  ),
  'id?': type('string').describe('Output only. The ID of the client customer. Read only.'),
  'level?': type('string').describe(
    'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
  ),
  'manager?': type('boolean').describe(
    'Output only. Identifies if the client is a manager. Read only.',
  ),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
  ),
  'status?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'CANCELED' | 'SUSPENDED' | 'CLOSED'",
  ).describe('Output only. The status of the client customer. Read only.'),
  'testAccount?': type('boolean').describe(
    'Output only. Identifies if the client is a test account. Read only.',
  ),
  'timeZone?': type('string').describe(
    'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
  ),
})
  .describe(
    'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
  )
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CustomerClient' })

export type GoogleAdsSearchads360V0ResourcesCustomerClient =
  typeof GoogleAdsSearchads360V0ResourcesCustomerClientSchema.infer

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = type({
  'managerCustomer?': type('string').describe(
    'Output only. The manager customer linked to the customer.',
  ),
  'managerLinkId?': type('string').describe(
    'Output only. ID of the customer-manager link. This field is read only.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
  ),
  'status?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'REFUSED' | 'CANCELED'",
  ).describe('Status of the link between the customer and the manager.'),
})
  .describe('Represents customer-manager link relationship.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__CustomerManagerLink' })

export type GoogleAdsSearchads360V0ResourcesCustomerManagerLink =
  typeof GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema.infer

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = type({
  'landingPage?': type('string').describe(
    'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
  ),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
  ),
})
  .describe('A dynamic search ads search term view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__DynamicSearchAdsSearchTermView' })

export type GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView =
  typeof GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('A gender view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__GenderView' })

export type GoogleAdsSearchads360V0ResourcesGenderView =
  typeof GoogleAdsSearchads360V0ResourcesGenderViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('A keyword view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__KeywordView' })

export type GoogleAdsSearchads360V0ResourcesKeywordView =
  typeof GoogleAdsSearchads360V0ResourcesKeywordViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesLabelSchema = type({
  'id?': type('string').describe('Output only. ID of the label. Read only.'),
  'name?': type('string').describe(
    'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
  ),
  'resourceName?': type('string').describe(
    'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
  ),
  'status?': type("'UNSPECIFIED' | 'UNKNOWN' | 'ENABLED' | 'REMOVED'").describe(
    'Output only. Status of the label. Read only.',
  ),
  'textLabel?': GoogleAdsSearchads360V0CommonTextLabelSchema.describe(
    'A type of label displaying text on a colored background.',
  ),
})
  .describe('A label.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__Label' })

export type GoogleAdsSearchads360V0ResourcesLabel =
  typeof GoogleAdsSearchads360V0ResourcesLabelSchema.infer

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
  ),
})
  .describe('A location view summarizes the performance of campaigns by Location criteria.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__LocationView' })

export type GoogleAdsSearchads360V0ResourcesLocationView =
  typeof GoogleAdsSearchads360V0ResourcesLocationViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('A product group view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__ProductGroupView' })

export type GoogleAdsSearchads360V0ResourcesProductGroupView =
  typeof GoogleAdsSearchads360V0ResourcesProductGroupViewSchema.infer

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = type({
  'attributeResources?': type('string[]').describe(
    'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
  ),
  'category?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'RESOURCE' | 'ATTRIBUTE' | 'SEGMENT' | 'METRIC'",
  ).describe('Output only. The category of the artifact.'),
  'dataType?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'BOOLEAN' | 'DATE' | 'DOUBLE' | 'ENUM' | 'FLOAT' | 'INT32' | 'INT64' | 'MESSAGE' | 'RESOURCE_NAME' | 'STRING' | 'UINT64'",
  ).describe(
    'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
  ),
  'enumValues?': type('string[]').describe(
    'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
  ),
  'filterable?': type('boolean').describe(
    'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
  ),
  'isRepeated?': type('boolean').describe('Output only. Whether the field artifact is repeated.'),
  'metrics?': type('string[]').describe(
    'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
  ),
  'name?': type('string').describe('Output only. The name of the artifact.'),
  'resourceName?': type('string').describe(
    'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
  ),
  'segments?': type('string[]').describe(
    'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
  ),
  'selectable?': type('boolean').describe(
    'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
  ),
  'selectableWith?': type('string[]').describe(
    'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
  ),
  'sortable?': type('boolean').describe(
    'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
  ),
  'typeUrl?': type('string').describe(
    "Output only. The URL of proto describing the artifact's data type.",
  ),
})
  .describe('A field or resource (artifact) used by SearchAds360Service.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__SearchAds360Field' })

export type GoogleAdsSearchads360V0ResourcesSearchAds360Field =
  typeof GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema.infer

export const GoogleAdsSearchads360V0ResourcesUserListSchema = type({
  'id?': type('string').describe('Output only. Id of the user list.'),
  'name?': type('string').describe(
    'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
  ),
  'resourceName?': type('string').describe(
    'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
  ),
  'type?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'REMARKETING' | 'LOGICAL' | 'EXTERNAL_REMARKETING' | 'RULE_BASED' | 'SIMILAR' | 'CRM_BASED'",
  ).describe('Output only. Type of this list. This field is read-only.'),
})
  .describe('A user list. This is a list of users a customer may target.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__UserList' })

export type GoogleAdsSearchads360V0ResourcesUserList =
  typeof GoogleAdsSearchads360V0ResourcesUserListSchema.infer

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = type({
  'resourceName?': type('string').describe(
    'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
  ),
})
  .describe('A webpage view.')
  .configure({ ref: 'GoogleAdsSearchads360V0Resources__WebpageView' })

export type GoogleAdsSearchads360V0ResourcesWebpageView =
  typeof GoogleAdsSearchads360V0ResourcesWebpageViewSchema.infer

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = type({
  'id?': type('string').describe('The custom column ID.'),
  'name?': type('string').describe('The user defined name of the custom column.'),
  'referencesMetrics?': type('boolean').describe('True when the custom column references metrics.'),
})
  .describe('Message for custom column header.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__CustomColumnHeader' })

export type GoogleAdsSearchads360V0ServicesCustomColumnHeader =
  typeof GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema.infer

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = type({
  'customColumns?': type(GoogleAdsSearchads360V0ResourcesCustomColumnSchema)
    .array()
    .describe('The CustomColumns owned by the provided customer.'),
})
  .describe('Response message for fetching all custom columns associated with a customer.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__ListCustomColumnsResponse' })

export type GoogleAdsSearchads360V0ServicesListCustomColumnsResponse =
  typeof GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = type({
  'adGroup?': GoogleAdsSearchads360V0ResourcesAdGroupSchema.describe(
    'The ad group referenced in the query.',
  ),
  'adGroupAd?': GoogleAdsSearchads360V0ResourcesAdGroupAdSchema.describe(
    'The ad referenced in the query.',
  ),
  'adGroupAdLabel?': GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema.describe(
    'The ad group ad label referenced in the query.',
  ),
  'adGroupAudienceView?': GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema.describe(
    'The ad group audience view referenced in the query.',
  ),
  'adGroupBidModifier?': GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema.describe(
    'The bid modifier referenced in the query.',
  ),
  'adGroupCriterion?': GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema.describe(
    'The criterion referenced in the query.',
  ),
  'adGroupCriterionLabel?': GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema.describe(
    'The ad group criterion label referenced in the query.',
  ),
  'adGroupLabel?': GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema.describe(
    'The ad group label referenced in the query.',
  ),
  'ageRangeView?': GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema.describe(
    'The age range view referenced in the query.',
  ),
  'biddingStrategy?': GoogleAdsSearchads360V0ResourcesBiddingStrategySchema.describe(
    'The bidding strategy referenced in the query.',
  ),
  'campaign?': GoogleAdsSearchads360V0ResourcesCampaignSchema.describe(
    'The campaign referenced in the query.',
  ),
  'campaignAudienceView?': GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema.describe(
    'The campaign audience view referenced in the query.',
  ),
  'campaignBudget?': GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema.describe(
    'The campaign budget referenced in the query.',
  ),
  'campaignCriterion?': GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema.describe(
    'The campaign criterion referenced in the query.',
  ),
  'campaignLabel?': GoogleAdsSearchads360V0ResourcesCampaignLabelSchema.describe(
    'The campaign label referenced in the query.',
  ),
  'conversionAction?': GoogleAdsSearchads360V0ResourcesConversionActionSchema.describe(
    'The conversion action referenced in the query.',
  ),
  'customColumns?': type(GoogleAdsSearchads360V0CommonValueSchema)
    .array()
    .describe('The custom columns.'),
  'customer?': GoogleAdsSearchads360V0ResourcesCustomerSchema.describe(
    'The customer referenced in the query.',
  ),
  'customerClient?': GoogleAdsSearchads360V0ResourcesCustomerClientSchema.describe(
    'The CustomerClient referenced in the query.',
  ),
  'customerManagerLink?': GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema.describe(
    'The CustomerManagerLink referenced in the query.',
  ),
  'dynamicSearchAdsSearchTermView?':
    GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema.describe(
      'The dynamic search ads search term view referenced in the query.',
    ),
  'genderView?': GoogleAdsSearchads360V0ResourcesGenderViewSchema.describe(
    'The gender view referenced in the query.',
  ),
  'keywordView?': GoogleAdsSearchads360V0ResourcesKeywordViewSchema.describe(
    'The keyword view referenced in the query.',
  ),
  'label?': GoogleAdsSearchads360V0ResourcesLabelSchema.describe(
    'The label referenced in the query.',
  ),
  'locationView?': GoogleAdsSearchads360V0ResourcesLocationViewSchema.describe(
    'The location view referenced in the query.',
  ),
  'metrics?': GoogleAdsSearchads360V0CommonMetricsSchema.describe('The metrics.'),
  'productGroupView?': GoogleAdsSearchads360V0ResourcesProductGroupViewSchema.describe(
    'The product group view referenced in the query.',
  ),
  'segments?': GoogleAdsSearchads360V0CommonSegmentsSchema.describe('The segments.'),
  'userList?': GoogleAdsSearchads360V0ResourcesUserListSchema.describe(
    'The user list referenced in the query.',
  ),
  'webpageView?': GoogleAdsSearchads360V0ResourcesWebpageViewSchema.describe(
    'The webpage view referenced in the query.',
  ),
})
  .describe('A returned row from the query.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchAds360Row' })

export type GoogleAdsSearchads360V0ServicesSearchAds360Row =
  typeof GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
  ),
  'pageToken?': type('string').describe(
    'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
  ),
  'query?': type('string').describe('Required. The query string.'),
})
  .describe('Request message for SearchAds360FieldService.SearchSearchAds360Fields.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
  ),
  'results?': type(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
    .array()
    .describe('The list of fields that matched the query.'),
  'totalResultsCount?': type('string').describe(
    'Total number of results that match the query ignoring the LIMIT clause.',
  ),
})
  .describe('Response message for SearchAds360FieldService.SearchSearchAds360Fields.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
  ),
  'pageToken?': type('string').describe(
    'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
  ),
  'query?': type('string').describe('Required. The query string.'),
  'returnTotalResultsCount?': type('boolean').describe(
    'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
  ),
  'summaryRowSetting?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
  ).describe(
    'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
  ),
  'validateOnly?': type('boolean').describe('If true, the request is validated but not executed.'),
})
  .describe('Request message for SearchAds360Service.Search.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Request' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Request =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = type({
  'customColumnHeaders?': type(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema)
    .array()
    .describe('The headers of the custom columns in the results.'),
  'fieldMask?': type('string').describe(
    'FieldMask that represents what fields were requested by the user.',
  ),
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
  ),
  'results?': type(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema)
    .array()
    .describe('The list of rows that matched the query.'),
  'summaryRow?': GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.describe(
    'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
  ),
  'totalResultsCount?': type('string').describe(
    'Total number of results that match the query ignoring the LIMIT clause.',
  ),
})
  .describe('Response message for SearchAds360Service.Search.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Response' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Response =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = type({
  'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
  ),
  'query?': type('string').describe('Required. The query string.'),
  'summaryRowSetting?': type(
    "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
  ).describe(
    'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
  ),
})
  .describe('Request message for SearchAds360Service.SearchStream.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema.infer

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = type({
  'customColumnHeaders?': type(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema)
    .array()
    .describe('The headers of the custom columns in the results.'),
  'fieldMask?': type('string').describe(
    'FieldMask that represents what fields were requested by the user.',
  ),
  'requestId?': type('string').describe(
    'The unique id of the request that is used for debugging purposes.',
  ),
  'results?': type(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema)
    .array()
    .describe('The list of rows that matched the query.'),
  'summaryRow?': GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.describe(
    'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
  ),
})
  .describe('Response message for SearchAds360Service.SearchStream.')
  .configure({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse =
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
