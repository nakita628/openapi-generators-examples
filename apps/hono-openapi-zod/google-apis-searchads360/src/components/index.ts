import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = z
  .object({
    type: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'AGE_RANGE_18_24',
        'AGE_RANGE_25_34',
        'AGE_RANGE_35_44',
        'AGE_RANGE_45_54',
        'AGE_RANGE_55_64',
        'AGE_RANGE_65_UP',
        'AGE_RANGE_UNDETERMINED',
      ])
      .meta({ description: 'Type of the age range.' })
      .exactOptional(),
  })
  .meta({ description: 'An age range criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__AgeRangeInfo' })

export type GoogleAdsSearchads360V0CommonAgeRangeInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonAgeRangeInfoSchema
>

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The key matching the parameter tag name.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value to be substituted.' }).exactOptional(),
  })
  .meta({
    description:
      'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__CustomParameter' })

export type GoogleAdsSearchads360V0CommonCustomParameter = z.infer<
  typeof GoogleAdsSearchads360V0CommonCustomParameterSchema
>

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'MOBILE', 'TABLET', 'DESKTOP', 'CONNECTED_TV', 'OTHER'])
      .meta({ description: 'Type of the device.' })
      .exactOptional(),
  })
  .meta({ description: 'A device criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__DeviceInfo' })

export type GoogleAdsSearchads360V0CommonDeviceInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonDeviceInfoSchema
>

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = z
  .object({})
  .meta({
    description:
      'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__EnhancedCpc' })

export type GoogleAdsSearchads360V0CommonEnhancedCpc = z.infer<
  typeof GoogleAdsSearchads360V0CommonEnhancedCpcSchema
>

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = z
  .object({})
  .meta({
    description:
      'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__FrequencyCapEntry' })

export type GoogleAdsSearchads360V0CommonFrequencyCapEntry = z.infer<
  typeof GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema
>

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'MALE', 'FEMALE', 'UNDETERMINED'])
      .meta({ description: 'Type of the gender.' })
      .exactOptional(),
  })
  .meta({ description: 'A gender criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__GenderInfo' })

export type GoogleAdsSearchads360V0CommonGenderInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonGenderInfoSchema
>

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = z
  .object({
    matchType: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'EXACT', 'PHRASE', 'BROAD'])
      .meta({ description: 'The match type of the keyword.' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text of the keyword (at most 80 characters and 10 words).' })
      .exactOptional(),
  })
  .meta({ description: 'A keyword criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__KeywordInfo' })

export type GoogleAdsSearchads360V0CommonKeywordInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonKeywordInfoSchema
>

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = z
  .object({
    languageConstant: z
      .string()
      .meta({ description: 'The language constant resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'A language criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__LanguageInfo' })

export type GoogleAdsSearchads360V0CommonLanguageInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonLanguageInfoSchema
>

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'SUBDIVISION', 'UNIT'])
      .meta({ description: 'Type of the listing group.' })
      .exactOptional(),
  })
  .meta({ description: 'A listing group criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__ListingGroupInfo' })

export type GoogleAdsSearchads360V0CommonListingGroupInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonListingGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = z
  .object({
    feedItemSets: z
      .array(z.string())
      .meta({
        description:
          'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
      })
      .exactOptional(),
    geoTargetConstants: z
      .array(z.string())
      .meta({
        description:
          'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
      })
      .exactOptional(),
    radius: z
      .string()
      .meta({
        description:
          'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
      })
      .exactOptional(),
    radiusUnits: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'METERS', 'MILES', 'MILLI_MILES'])
      .meta({
        description:
          'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A radius around a list of locations specified through a feed.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__LocationGroupInfo' })

export type GoogleAdsSearchads360V0CommonLocationGroupInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonLocationGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = z
  .object({
    geoTargetConstant: z
      .string()
      .meta({ description: 'The geo target constant resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'A location criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__LocationInfo' })

export type GoogleAdsSearchads360V0CommonLocationInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonLocationInfoSchema
>

export const GoogleAdsSearchads360V0CommonManualCpaSchema = z
  .object({})
  .meta({
    description:
      'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__ManualCpa' })

export type GoogleAdsSearchads360V0CommonManualCpa = z.infer<
  typeof GoogleAdsSearchads360V0CommonManualCpaSchema
>

export const GoogleAdsSearchads360V0CommonManualCpcSchema = z
  .object({
    enhancedCpcEnabled: z
      .boolean()
      .meta({ description: 'Whether bids are to be enhanced based on conversion optimizer data.' })
      .exactOptional(),
  })
  .meta({ description: 'Manual click-based bidding where user pays per click.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__ManualCpc' })

export type GoogleAdsSearchads360V0CommonManualCpc = z.infer<
  typeof GoogleAdsSearchads360V0CommonManualCpcSchema
>

export const GoogleAdsSearchads360V0CommonManualCpmSchema = z
  .object({})
  .meta({
    description: 'Manual impression-based bidding where user pays per thousand impressions.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__ManualCpm' })

export type GoogleAdsSearchads360V0CommonManualCpm = z.infer<
  typeof GoogleAdsSearchads360V0CommonManualCpmSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      })
      .exactOptional(),
    cpcBidFloorMicros: z
      .string()
      .meta({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      })
      .exactOptional(),
    targetRoas: z
      .number()
      .meta({
        description:
          'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversionValue' })

export type GoogleAdsSearchads360V0CommonMaximizeConversionValue = z.infer<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      })
      .exactOptional(),
    cpcBidFloorMicros: z
      .string()
      .meta({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      })
      .exactOptional(),
    targetCpaMicros: z
      .string()
      .meta({
        description:
          "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversions' })

export type GoogleAdsSearchads360V0CommonMaximizeConversions = z.infer<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionsSchema
>

export const GoogleAdsSearchads360V0CommonMetricsSchema = z
  .object({
    absoluteTopImpressionPercentage: z
      .number()
      .meta({
        description:
          'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
      })
      .exactOptional(),
    allConversions: z
      .number()
      .meta({
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
      })
      .exactOptional(),
    allConversionsByConversionDate: z
      .number()
      .meta({
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      })
      .exactOptional(),
    allConversionsFromClickToCall: z
      .number()
      .meta({
        description:
          'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
      })
      .exactOptional(),
    allConversionsFromDirections: z
      .number()
      .meta({
        description:
          'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
      })
      .exactOptional(),
    allConversionsFromInteractionsRate: z
      .number()
      .meta({
        description:
          'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
      })
      .exactOptional(),
    allConversionsFromInteractionsValuePerInteraction: z
      .number()
      .meta({
        description:
          'The value of all conversions from interactions divided by the total number of interactions.',
      })
      .exactOptional(),
    allConversionsFromMenu: z
      .number()
      .meta({
        description:
          "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
      })
      .exactOptional(),
    allConversionsFromOrder: z
      .number()
      .meta({
        description:
          'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
      })
      .exactOptional(),
    allConversionsFromOtherEngagement: z
      .number()
      .meta({
        description:
          'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
      })
      .exactOptional(),
    allConversionsFromStoreVisit: z
      .number()
      .meta({
        description:
          'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
      })
      .exactOptional(),
    allConversionsFromStoreWebsite: z
      .number()
      .meta({
        description:
          "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
      })
      .exactOptional(),
    allConversionsValue: z
      .number()
      .meta({ description: 'The value of all conversions.' })
      .exactOptional(),
    allConversionsValueByConversionDate: z
      .number()
      .meta({
        description:
          'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      })
      .exactOptional(),
    allConversionsValuePerCost: z
      .number()
      .meta({
        description:
          'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
      })
      .exactOptional(),
    averageCost: z
      .number()
      .meta({
        description:
          'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
      })
      .exactOptional(),
    averageCpc: z
      .number()
      .meta({
        description: 'The total cost of all clicks divided by the total number of clicks received.',
      })
      .exactOptional(),
    averageCpm: z
      .number()
      .meta({ description: 'Average cost-per-thousand impressions (CPM).' })
      .exactOptional(),
    clicks: z.string().meta({ description: 'The number of clicks.' }).exactOptional(),
    clientAccountConversions: z
      .number()
      .meta({
        description:
          'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      })
      .exactOptional(),
    clientAccountConversionsValue: z
      .number()
      .meta({
        description:
          'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      })
      .exactOptional(),
    clientAccountViewThroughConversions: z
      .string()
      .meta({
        description:
          'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
      })
      .exactOptional(),
    contentBudgetLostImpressionShare: z
      .number()
      .meta({
        description:
          "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    contentImpressionShare: z
      .number()
      .meta({
        description:
          "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    contentRankLostImpressionShare: z
      .number()
      .meta({
        description:
          "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    conversions: z
      .number()
      .meta({
        description:
          'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      })
      .exactOptional(),
    conversionsByConversionDate: z
      .number()
      .meta({
        description:
          'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
      })
      .exactOptional(),
    conversionsFromInteractionsRate: z
      .number()
      .meta({
        description:
          'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
      })
      .exactOptional(),
    conversionsFromInteractionsValuePerInteraction: z
      .number()
      .meta({
        description:
          'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      })
      .exactOptional(),
    conversionsValue: z
      .number()
      .meta({
        description:
          'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
      })
      .exactOptional(),
    conversionsValueByConversionDate: z
      .number()
      .meta({
        description:
          'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
      })
      .exactOptional(),
    conversionsValuePerCost: z
      .number()
      .meta({
        description:
          'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
      })
      .exactOptional(),
    costMicros: z
      .string()
      .meta({
        description:
          'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
      })
      .exactOptional(),
    costPerAllConversions: z
      .number()
      .meta({ description: 'The cost of ad interactions divided by all conversions.' })
      .exactOptional(),
    costPerConversion: z
      .number()
      .meta({ description: 'Average conversion eligible cost per biddable conversion.' })
      .exactOptional(),
    costPerCurrentModelAttributedConversion: z
      .number()
      .meta({
        description:
          'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      })
      .exactOptional(),
    crossDeviceConversions: z
      .number()
      .meta({
        description:
          'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
      })
      .exactOptional(),
    crossDeviceConversionsValue: z
      .number()
      .meta({ description: 'The sum of the value of cross-device conversions.' })
      .exactOptional(),
    ctr: z
      .number()
      .meta({
        description:
          'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
      })
      .exactOptional(),
    historicalCreativeQualityScore: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'])
      .meta({ description: 'The creative historical quality score.' })
      .exactOptional(),
    historicalLandingPageQualityScore: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'])
      .meta({ description: 'The quality of historical landing page experience.' })
      .exactOptional(),
    historicalQualityScore: z
      .string()
      .meta({ description: 'The historical quality score.' })
      .exactOptional(),
    historicalSearchPredictedCtr: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'])
      .meta({ description: 'The historical search predicted click through rate (CTR).' })
      .exactOptional(),
    impressions: z
      .string()
      .meta({
        description:
          'Count of how often your ad has appeared on a search results page or website on the Google Network.',
      })
      .exactOptional(),
    interactionEventTypes: z
      .array(z.enum(['UNSPECIFIED', 'UNKNOWN', 'CLICK', 'ENGAGEMENT', 'VIDEO_VIEW', 'NONE']))
      .meta({ description: 'The types of payable and free interactions.' })
      .exactOptional(),
    interactionRate: z
      .number()
      .meta({
        description:
          'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
      })
      .exactOptional(),
    interactions: z
      .string()
      .meta({
        description:
          'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
      })
      .exactOptional(),
    invalidClickRate: z
      .number()
      .meta({
        description:
          'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
      })
      .exactOptional(),
    invalidClicks: z
      .string()
      .meta({
        description: "Number of clicks Google considers illegitimate and doesn't charge you for.",
      })
      .exactOptional(),
    mobileFriendlyClicksPercentage: z
      .number()
      .meta({ description: 'The percentage of mobile clicks that go to a mobile-friendly page.' })
      .exactOptional(),
    searchAbsoluteTopImpressionShare: z
      .number()
      .meta({
        description:
          "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    searchBudgetLostAbsoluteTopImpressionShare: z
      .number()
      .meta({
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchBudgetLostImpressionShare: z
      .number()
      .meta({
        description:
          "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchBudgetLostTopImpressionShare: z
      .number()
      .meta({
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchClickShare: z
      .number()
      .meta({
        description:
          "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    searchExactMatchImpressionShare: z
      .number()
      .meta({
        description:
          "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    searchImpressionShare: z
      .number()
      .meta({
        description:
          "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    searchRankLostAbsoluteTopImpressionShare: z
      .number()
      .meta({
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchRankLostImpressionShare: z
      .number()
      .meta({
        description:
          "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchRankLostTopImpressionShare: z
      .number()
      .meta({
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      })
      .exactOptional(),
    searchTopImpressionShare: z
      .number()
      .meta({
        description:
          "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      })
      .exactOptional(),
    topImpressionPercentage: z
      .number()
      .meta({
        description:
          'The percent of your ad impressions that are shown anywhere above the organic search results.',
      })
      .exactOptional(),
    valuePerAllConversions: z
      .number()
      .meta({
        description: 'The value of all conversions divided by the number of all conversions.',
      })
      .exactOptional(),
    valuePerAllConversionsByConversionDate: z
      .number()
      .meta({
        description:
          'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      })
      .exactOptional(),
    valuePerConversion: z
      .number()
      .meta({
        description:
          'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
      })
      .exactOptional(),
    valuePerConversionsByConversionDate: z
      .number()
      .meta({
        description:
          'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
      })
      .exactOptional(),
    visits: z
      .number()
      .meta({
        description:
          "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metrics data.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__Metrics' })

export type GoogleAdsSearchads360V0CommonMetrics = z.infer<
  typeof GoogleAdsSearchads360V0CommonMetricsSchema
>

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
      })
      .exactOptional(),
    enhancedCpcEnabled: z
      .boolean()
      .meta({
        description:
          'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__PercentCpc' })

export type GoogleAdsSearchads360V0CommonPercentCpc = z.infer<
  typeof GoogleAdsSearchads360V0CommonPercentCpcSchema
>

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = z
  .object({
    optIn: z
      .boolean()
      .meta({ description: 'Whether the campaign is opted in to real-time bidding.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__RealTimeBiddingSetting' })

export type GoogleAdsSearchads360V0CommonRealTimeBiddingSetting = z.infer<
  typeof GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema
>

export const GoogleAdsSearchads360V0CommonSegmentsSchema = z
  .object({
    conversionAction: z
      .string()
      .meta({ description: 'Resource name of the conversion action.' })
      .exactOptional(),
    conversionActionCategory: z
      .enum([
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
      ])
      .meta({ description: 'Conversion action category.' })
      .exactOptional(),
    conversionActionName: z
      .string()
      .meta({ description: 'Conversion action name.' })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description: 'Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.',
      })
      .exactOptional(),
    dayOfWeek: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Day of the week, for example, MONDAY.' })
      .exactOptional(),
    device: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'MOBILE', 'TABLET', 'DESKTOP', 'CONNECTED_TV', 'OTHER'])
      .meta({ description: 'Device to which metrics apply.' })
      .exactOptional(),
    month: z
      .string()
      .meta({
        description:
          'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
      })
      .exactOptional(),
    quarter: z
      .string()
      .meta({
        description:
          'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
      })
      .exactOptional(),
    week: z
      .string()
      .meta({
        description:
          'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
      })
      .exactOptional(),
    year: z.int32().meta({ description: 'Year, formatted as yyyy.' }).exactOptional(),
  })
  .meta({ description: 'Segment only fields.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__Segments' })

export type GoogleAdsSearchads360V0CommonSegments = z.infer<
  typeof GoogleAdsSearchads360V0CommonSegmentsSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      })
      .exactOptional(),
    cpcBidFloorMicros: z
      .string()
      .meta({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      })
      .exactOptional(),
    targetCpaMicros: z
      .string()
      .meta({
        description:
          'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetCpa' })

export type GoogleAdsSearchads360V0CommonTargetCpa = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetCpaSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = z
  .object({})
  .meta({
    description:
      'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetCpm' })

export type GoogleAdsSearchads360V0CommonTargetCpm = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetCpmSchema
>

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
      })
      .exactOptional(),
    location: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ANYWHERE_ON_PAGE', 'TOP_OF_PAGE', 'ABSOLUTE_TOP_OF_PAGE'])
      .meta({ description: 'The targeted location on the search results page.' })
      .exactOptional(),
    locationFractionMicros: z
      .string()
      .meta({
        description:
          'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetImpressionShare' })

export type GoogleAdsSearchads360V0CommonTargetImpressionShare = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetImpressionShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetOutrankShare' })

export type GoogleAdsSearchads360V0CommonTargetOutrankShare = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetOutrankShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = z
  .object({
    bidOnly: z
      .boolean()
      .meta({
        description:
          'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
      })
      .exactOptional(),
    targetingDimension: z
      .enum([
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
      ])
      .meta({ description: 'The targeting dimension that these settings apply to.' })
      .exactOptional(),
  })
  .meta({ description: 'The list of per-targeting-dimension targeting settings.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetRestriction' })

export type GoogleAdsSearchads360V0CommonTargetRestriction = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetRestrictionSchema
>

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      })
      .exactOptional(),
    cpcBidFloorMicros: z
      .string()
      .meta({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      })
      .exactOptional(),
    targetRoas: z
      .number()
      .meta({
        description:
          'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetRoas' })

export type GoogleAdsSearchads360V0CommonTargetRoas = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetRoasSchema
>

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = z
  .object({
    cpcBidCeilingMicros: z
      .string()
      .meta({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      })
      .exactOptional(),
    targetSpendMicros: z
      .string()
      .meta({
        description:
          'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetSpend' })

export type GoogleAdsSearchads360V0CommonTargetSpend = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetSpendSchema
>

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = z
  .object({
    targetRestrictions: z
      .array(GoogleAdsSearchads360V0CommonTargetRestrictionSchema)
      .meta({
        description:
          'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TargetingSetting' })

export type GoogleAdsSearchads360V0CommonTargetingSetting = z.infer<
  typeof GoogleAdsSearchads360V0CommonTargetingSettingSchema
>

export const GoogleAdsSearchads360V0CommonTextLabelSchema = z
  .object({
    backgroundColor: z
      .string()
      .meta({
        description:
          "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short description of the label. The length must be no more than 200 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A type of label displaying text on a colored background.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__TextLabel' })

export type GoogleAdsSearchads360V0CommonTextLabel = z.infer<
  typeof GoogleAdsSearchads360V0CommonTextLabelSchema
>

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = z
  .object({
    userList: z.string().meta({ description: 'The User List resource name.' }).exactOptional(),
  })
  .meta({
    description:
      'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__UserListInfo' })

export type GoogleAdsSearchads360V0CommonUserListInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonUserListInfoSchema
>

export const GoogleAdsSearchads360V0CommonValueSchema = z
  .object({
    booleanValue: z.boolean().meta({ description: 'A boolean.' }).exactOptional(),
    doubleValue: z.number().meta({ description: 'A double.' }).exactOptional(),
    floatValue: z.float32().meta({ description: 'A float.' }).exactOptional(),
    int64Value: z.string().meta({ description: 'An int64.' }).exactOptional(),
    stringValue: z.string().meta({ description: 'A string.' }).exactOptional(),
  })
  .meta({ description: 'A generic data container.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__Value' })

export type GoogleAdsSearchads360V0CommonValue = z.infer<
  typeof GoogleAdsSearchads360V0CommonValueSchema
>

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = z
  .object({
    argument: z
      .string()
      .meta({ description: 'Argument of webpage targeting condition.' })
      .exactOptional(),
    operand: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'URL',
        'CATEGORY',
        'PAGE_TITLE',
        'PAGE_CONTENT',
        'CUSTOM_LABEL',
      ])
      .meta({ description: 'Operand of webpage targeting condition.' })
      .exactOptional(),
    operator: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'EQUALS', 'CONTAINS'])
      .meta({ description: 'Operator of webpage targeting condition.' })
      .exactOptional(),
  })
  .meta({ description: "Logical expression for targeting webpages of an advertiser's website." })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__WebpageConditionInfo' })

export type GoogleAdsSearchads360V0CommonWebpageConditionInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema
>

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = z
  .object({
    conditions: z
      .array(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema)
      .meta({
        description:
          "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
      })
      .exactOptional(),
    coveragePercentage: z
      .number()
      .meta({
        description:
          'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
      })
      .exactOptional(),
    criterionName: z
      .string()
      .meta({
        description:
          'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
      })
      .exactOptional(),
  })
  .meta({
    description: "Represents a criterion for targeting webpages of an advertiser's website.",
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Common__WebpageInfo' })

export type GoogleAdsSearchads360V0CommonWebpageInfo = z.infer<
  typeof GoogleAdsSearchads360V0CommonWebpageInfoSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = z
  .object({
    fieldName: z.string().meta({ description: 'The name of a field or a oneof' }).exactOptional(),
    index: z
      .int32()
      .meta({ description: 'If field_name is a repeated field, this is the element that failed' })
      .exactOptional(),
  })
  .meta({ description: 'A part of a field path.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors_ErrorLocation_FieldPathElement' })

export type GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElement = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = z
  .object({
    authenticationError: z
      .enum([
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
      ])
      .meta({ description: 'Indicates failure to properly authenticate user.' })
      .exactOptional(),
    authorizationError: z
      .enum([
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
      ])
      .meta({ description: 'An error encountered when trying to authorize a user.' })
      .exactOptional(),
    dateError: z
      .enum([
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
      ])
      .meta({ description: 'The reasons for the date error' })
      .exactOptional(),
    dateRangeError: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'INVALID_DATE',
        'START_DATE_AFTER_END_DATE',
        'CANNOT_SET_DATE_TO_PAST',
        'AFTER_MAXIMUM_ALLOWABLE_DATE',
        'CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED',
      ])
      .meta({ description: 'The reasons for the date range error' })
      .exactOptional(),
    distinctError: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'DUPLICATE_ELEMENT', 'DUPLICATE_TYPE'])
      .meta({ description: 'The reasons for the distinct error' })
      .exactOptional(),
    headerError: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'INVALID_USER_SELECTED_CUSTOMER_ID',
        'INVALID_LOGIN_CUSTOMER_ID',
      ])
      .meta({ description: 'The reasons for the header error.' })
      .exactOptional(),
    internalError: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'INTERNAL_ERROR',
        'ERROR_CODE_NOT_PUBLISHED',
        'TRANSIENT_ERROR',
        'DEADLINE_EXCEEDED',
      ])
      .meta({ description: 'An unexpected server-side error.' })
      .exactOptional(),
    queryError: z
      .enum([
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
      ])
      .meta({ description: 'An error with the query' })
      .exactOptional(),
    quotaError: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'RESOURCE_EXHAUSTED', 'RESOURCE_TEMPORARILY_EXHAUSTED'])
      .meta({ description: 'An error with the amonut of quota remaining.' })
      .exactOptional(),
    requestError: z
      .enum([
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
      ])
      .meta({ description: 'An error caused by the request' })
      .exactOptional(),
    sizeLimitError: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'REQUEST_SIZE_LIMIT_EXCEEDED',
        'RESPONSE_SIZE_LIMIT_EXCEEDED',
      ])
      .meta({ description: 'The reasons for the size limit error' })
      .exactOptional(),
  })
  .meta({ description: 'The error reason represented by type and enum.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__ErrorCode' })

export type GoogleAdsSearchads360V0ErrorsErrorCode = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsErrorCodeSchema
>

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = z
  .object({
    rateName: z
      .string()
      .meta({
        description:
          'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
      })
      .exactOptional(),
    rateScope: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ACCOUNT', 'DEVELOPER'])
      .meta({ description: 'The rate scope of the quota limit.' })
      .exactOptional(),
    retryDelay: z
      .string()
      .meta({
        description: 'Backoff period that customers should wait before sending next request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional quota error details when there is QuotaError.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__QuotaErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsQuotaErrorDetails = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = z
  .object({
    quotaErrorDetails: GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema.meta({
      description:
        'Details on the quota error, including the scope (account or developer), the rate bucket name and the retry delay.',
    }).exactOptional(),
    unpublishedErrorCode: z
      .string()
      .meta({
        description:
          "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional error details.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__ErrorDetails' })

export type GoogleAdsSearchads360V0ErrorsErrorDetails = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = z
  .object({
    fieldPathElements: z
      .array(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema)
      .meta({ description: 'A field path that indicates which field was invalid in the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the part of the request proto that caused the error.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__ErrorLocation' })

export type GoogleAdsSearchads360V0ErrorsErrorLocation = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = z
  .object({
    details: GoogleAdsSearchads360V0ErrorsErrorDetailsSchema.meta({
      description:
        'Additional error details, which are returned by certain error codes. Most error codes do not include details.',
    }).exactOptional(),
    errorCode: GoogleAdsSearchads360V0ErrorsErrorCodeSchema.meta({
      description: 'An enum value that indicates which error occurred.',
    }).exactOptional(),
    location: GoogleAdsSearchads360V0ErrorsErrorLocationSchema.meta({
      description: 'Describes the part of the request proto that caused the error.',
    }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'A human-readable description of the error.' })
      .exactOptional(),
    trigger: GoogleAdsSearchads360V0CommonValueSchema.meta({
      description: 'The value that triggered the error.',
    }).exactOptional(),
  })
  .meta({ description: 'SearchAds360-specific error.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Error' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Error = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = z
  .object({
    errors: z
      .array(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema)
      .meta({ description: 'The list of errors that occurred.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique ID of the request that is used for debugging purposes.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Failure' })

export type GoogleAdsSearchads360V0ErrorsSearchAds360Failure = z.infer<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = z
  .object({
    qualityScore: z
      .int32()
      .meta({
        description:
          'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A container for ad group criterion quality information.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_AdGroupCriterion_QualityInfo' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = z
  .object({
    domainName: z
      .string()
      .meta({
        description:
          'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language code specifying the language of the domain, for example, "en".',
      })
      .exactOptional(),
    useSuppliedUrlsOnly: z
      .boolean()
      .meta({ description: 'Whether the campaign uses advertiser supplied URLs exclusively.' })
      .exactOptional(),
  })
  .meta({ description: 'The setting for controlling Dynamic Search Ads (DSA).' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_DynamicSearchAdsSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = z
  .object({
    negativeGeoTargetType: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'PRESENCE'])
      .meta({
        description: 'The setting used for negative geotargeting in this particular campaign.',
      })
      .exactOptional(),
    positiveGeoTargetType: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'SEARCH_INTEREST', 'PRESENCE'])
      .meta({
        description: 'The setting used for positive geotargeting in this particular campaign.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of settings related to ads geotargeting.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_GeoTargetTypeSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = z
  .object({
    targetContentNetwork: z
      .boolean()
      .meta({
        description:
          'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
      })
      .exactOptional(),
    targetGoogleSearch: z
      .boolean()
      .meta({ description: 'Whether ads will be served with google.com search results.' })
      .exactOptional(),
    targetPartnerSearchNetwork: z
      .boolean()
      .meta({
        description:
          'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
      })
      .exactOptional(),
    targetSearchNetwork: z
      .boolean()
      .meta({
        description:
          'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The network settings for the campaign.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_NetworkSettings' })

export type GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = z
  .object({
    optimizationGoalTypes: z
      .array(
        z.enum([
          'UNSPECIFIED',
          'UNKNOWN',
          'CALL_CLICKS',
          'DRIVING_DIRECTIONS',
          'APP_PRE_REGISTRATION',
        ]),
      )
      .meta({ description: 'The list of optimization goal types.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_OptimizationGoalSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = z
  .object({
    conversionActions: z
      .array(z.string())
      .meta({ description: 'The selected set of conversion actions for optimizing this campaign.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_SelectiveOptimization' })

export type GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = z
  .object({
    campaignPriority: z
      .int32()
      .meta({
        description:
          'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
      })
      .exactOptional(),
    enableLocal: z
      .boolean()
      .meta({ description: 'Whether to include local products.' })
      .exactOptional(),
    feedLabel: z
      .string()
      .meta({
        description:
          "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
      })
      .exactOptional(),
    merchantId: z
      .string()
      .meta({
        description:
          'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
      })
      .exactOptional(),
    salesCountry: z
      .string()
      .meta({ description: 'Sales country of products to include in the campaign. ' })
      .exactOptional(),
    useVehicleInventory: z
      .boolean()
      .meta({ description: 'Immutable. Whether to target Vehicle Listing inventory.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_ShoppingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = z
  .object({
    trackingUrl: z
      .string()
      .meta({ description: 'Output only. The url used for dynamic tracking.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Campaign-level settings for tracking information.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_TrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema = z
  .object({
    attributionModel: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'EXTERNAL',
        'GOOGLE_ADS_LAST_CLICK',
        'GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK',
        'GOOGLE_SEARCH_ATTRIBUTION_LINEAR',
        'GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY',
        'GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED',
        'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN',
      ])
      .meta({ description: 'The attribution model type of this conversion action.' })
      .exactOptional(),
    dataDrivenModelStatus: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'AVAILABLE', 'STALE', 'EXPIRED', 'NEVER_GENERATED'])
      .meta({
        description:
          'Output only. The status of the data-driven attribution model for the conversion action.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "Settings related to this conversion action's attribution model." })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_AttributionModelSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema = z
  .object({
    activityGroupTag: z
      .string()
      .meta({
        description:
          'Output only. String used to identify a Floodlight activity group when reporting conversions.',
        readOnly: true,
      })
      .exactOptional(),
    activityId: z
      .string()
      .meta({
        description:
          'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
        readOnly: true,
      })
      .exactOptional(),
    activityTag: z
      .string()
      .meta({
        description:
          'Output only. String used to identify a Floodlight activity when reporting conversions.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings related to a Floodlight conversion action.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_FloodlightSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = z
  .object({
    alwaysUseDefaultValue: z
      .boolean()
      .meta({
        description:
          'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
      })
      .exactOptional(),
    defaultCurrencyCode: z
      .string()
      .meta({
        description:
          'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
      })
      .exactOptional(),
    defaultValue: z
      .number()
      .meta({
        description:
          'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to the value for conversion events associated with this conversion action.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_ValueSettings' })

export type GoogleAdsSearchads360V0ResourcesConversionActionValueSettings = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesAdSchema = z
  .object({
    displayUrl: z
      .string()
      .meta({ description: 'The URL that appears in the ad description for some ad formats.' })
      .exactOptional(),
    finalUrls: z
      .array(z.string())
      .meta({
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the ad.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of ad.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An ad.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__Ad' })

export type GoogleAdsSearchads360V0ResourcesAd = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = z
  .object({
    adRotationMode: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'OPTIMIZE', 'ROTATE_FOREVER'])
      .meta({ description: 'The ad rotation mode of the ad group.' })
      .exactOptional(),
    cpcBidMicros: z
      .string()
      .meta({ description: 'The maximum CPC (cost-per-click) bid.' })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      })
      .exactOptional(),
    engineId: z
      .string()
      .meta({
        description:
          'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
        readOnly: true,
      })
      .exactOptional(),
    engineStatus: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The Engine Status for ad group.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the ad group.', readOnly: true })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description: 'Output only. The resource names of labels attached to this ad group.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'])
      .meta({ description: 'The status of the ad group.' })
      .exactOptional(),
    targetingSetting: GoogleAdsSearchads360V0CommonTargetingSettingSchema.meta({
      description: 'Setting for targeting related features.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Immutable. The type of the ad group.' })
      .exactOptional(),
  })
  .meta({ description: 'An ad group.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroup' })

export type GoogleAdsSearchads360V0ResourcesAdGroup = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = z
  .object({
    ad: GoogleAdsSearchads360V0ResourcesAdSchema.meta({
      description: 'Immutable. The ad.',
    }).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    engineId: z
      .string()
      .meta({
        description:
          'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
        readOnly: true,
      })
      .exactOptional(),
    engineStatus: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description: 'Output only. The resource names of labels attached to this ad group ad.',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'])
      .meta({ description: 'The status of the ad.' })
      .exactOptional(),
  })
  .meta({ description: 'An ad group ad.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAd' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAd = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = z
  .object({
    adGroupAd: z
      .string()
      .meta({ description: 'Immutable. The ad group ad to which the label is attached.' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Immutable. The label assigned to the ad group ad.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A relationship between an ad group ad and a label.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAdLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAdLabel = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAudienceView' })

export type GoogleAdsSearchads360V0ResourcesAdGroupAudienceView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = z
  .object({
    bidModifier: z
      .number()
      .meta({
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
      })
      .exactOptional(),
    device: GoogleAdsSearchads360V0CommonDeviceInfoSchema.meta({
      description: 'Immutable. A device criterion.',
    }).exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an ad group bid modifier.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupBidModifier' })

export type GoogleAdsSearchads360V0ResourcesAdGroupBidModifier = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = z
  .object({
    adGroup: z
      .string()
      .meta({ description: 'Immutable. The ad group to which the criterion belongs.' })
      .exactOptional(),
    ageRange: GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.meta({
      description: 'Immutable. Age range.',
    }).exactOptional(),
    bidModifier: z
      .number()
      .meta({
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
      })
      .exactOptional(),
    cpcBidMicros: z.string().meta({ description: 'The CPC (cost-per-click) bid.' }).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      })
      .exactOptional(),
    criterionId: z
      .string()
      .meta({ description: 'Output only. The ID of the criterion.', readOnly: true })
      .exactOptional(),
    effectiveCpcBidMicros: z
      .string()
      .meta({ description: 'Output only. The effective CPC (cost-per-click) bid.', readOnly: true })
      .exactOptional(),
    engineId: z
      .string()
      .meta({
        description:
          'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
        readOnly: true,
      })
      .exactOptional(),
    engineStatus: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. The Engine Status for ad group criterion.',
        readOnly: true,
      })
      .exactOptional(),
    finalUrlSuffix: z
      .string()
      .meta({ description: 'URL template for appending params to final URL.' })
      .exactOptional(),
    finalUrls: z
      .array(z.string())
      .meta({
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      })
      .exactOptional(),
    gender: GoogleAdsSearchads360V0CommonGenderInfoSchema.meta({
      description: 'Immutable. Gender.',
    }).exactOptional(),
    keyword: GoogleAdsSearchads360V0CommonKeywordInfoSchema.meta({
      description: 'Immutable. Keyword.',
    }).exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description:
          'Output only. The resource names of labels attached to this ad group criterion.',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    listingGroup: GoogleAdsSearchads360V0CommonListingGroupInfoSchema.meta({
      description: 'Immutable. Listing group.',
    }).exactOptional(),
    location: GoogleAdsSearchads360V0CommonLocationInfoSchema.meta({
      description: 'Immutable. Location.',
    }).exactOptional(),
    negative: z
      .boolean()
      .meta({
        description:
          'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
      })
      .exactOptional(),
    qualityInfo: GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema.meta({
      description: 'Output only. Information regarding the quality of the criterion.',
      readOnly: true,
    }).exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'])
      .meta({
        description:
          'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
      })
      .exactOptional(),
    trackingUrlTemplate: z
      .string()
      .meta({ description: 'The URL template for constructing a tracking URL.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of the criterion.', readOnly: true })
      .exactOptional(),
    userList: GoogleAdsSearchads360V0CommonUserListInfoSchema.meta({
      description:
        'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
    }).exactOptional(),
    webpage: GoogleAdsSearchads360V0CommonWebpageInfoSchema.meta({
      description: 'Immutable. Webpage',
    }).exactOptional(),
  })
  .meta({ description: 'An ad group criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterion' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterion = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = z
  .object({
    adGroupCriterion: z
      .string()
      .meta({ description: 'Immutable. The ad group criterion to which the label is attached.' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Immutable. The label assigned to the ad group criterion.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A relationship between an ad group criterion and a label.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterionLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = z
  .object({
    adGroup: z
      .string()
      .meta({ description: 'Immutable. The ad group to which the label is attached.' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Immutable. The label assigned to the ad group.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A relationship between an ad group and a label.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupLabel' })

export type GoogleAdsSearchads360V0ResourcesAdGroupLabel = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An age range view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__AgeRangeView' })

export type GoogleAdsSearchads360V0ResourcesAgeRangeView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema
>

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = z
  .object({
    campaignCount: z
      .string()
      .meta({
        description:
          'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
      })
      .exactOptional(),
    effectiveCurrencyCode: z
      .string()
      .meta({
        description:
          "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
        readOnly: true,
      })
      .exactOptional(),
    enhancedCpc: GoogleAdsSearchads360V0CommonEnhancedCpcSchema.meta({
      description:
        'A bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the bidding strategy.', readOnly: true })
      .exactOptional(),
    maximizeConversionValue: GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.meta({
      description:
        'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
    }).exactOptional(),
    maximizeConversions: GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.meta({
      description:
        'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
      })
      .exactOptional(),
    nonRemovedCampaignCount: z
      .string()
      .meta({
        description:
          'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED'])
      .meta({
        description: 'Output only. The status of the bidding strategy. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    targetCpa: GoogleAdsSearchads360V0CommonTargetCpaSchema.meta({
      description:
        'A bidding strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
    }).exactOptional(),
    targetImpressionShare: GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.meta({
      description:
        'A bidding strategy that automatically optimizes towards a chosen percentage of impressions.',
    }).exactOptional(),
    targetOutrankShare: GoogleAdsSearchads360V0CommonTargetOutrankShareSchema.meta({
      description:
        'A bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This field is deprecated. Creating a new bidding strategy with this field or attaching bidding strategies with this field to a campaign will fail. Mutates to strategies that already have this scheme populated are allowed.',
    }).exactOptional(),
    targetRoas: GoogleAdsSearchads360V0CommonTargetRoasSchema.meta({
      description:
        'A bidding strategy that helps you maximize revenue while averaging a specific target Return On Ad Spend (ROAS).',
    }).exactOptional(),
    targetSpend: GoogleAdsSearchads360V0CommonTargetSpendSchema.meta({
      description:
        'A bid strategy that sets your bids to help get as many clicks as possible within your budget.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A bidding strategy.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__BiddingStrategy' })

export type GoogleAdsSearchads360V0ResourcesBiddingStrategy = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesBiddingStrategySchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = z
  .object({
    adServingOptimizationStatus: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'OPTIMIZE',
        'CONVERSION_OPTIMIZE',
        'ROTATE',
        'ROTATE_INDEFINITELY',
        'UNAVAILABLE',
      ])
      .meta({ description: 'The ad serving optimization status of the campaign.' })
      .exactOptional(),
    advertisingChannelSubType: z
      .enum([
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
      ])
      .meta({
        description:
          'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
      })
      .exactOptional(),
    advertisingChannelType: z
      .enum([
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
      ])
      .meta({
        description:
          'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
      })
      .exactOptional(),
    biddingStrategy: z
      .string()
      .meta({ description: 'Portfolio bidding strategy used by campaign.' })
      .exactOptional(),
    biddingStrategySystemStatus: z
      .enum([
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
      ])
      .meta({
        description: "Output only. The system status of the campaign's bidding strategy.",
        readOnly: true,
      })
      .exactOptional(),
    biddingStrategyType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    campaignBudget: z.string().meta({ description: 'The budget of the campaign.' }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
        readOnly: true,
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      })
      .exactOptional(),
    dynamicSearchAdsSetting:
      GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema.meta({
        description: 'The setting for controlling Dynamic Search Ads (DSA).',
      }).exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
      })
      .exactOptional(),
    engineId: z
      .string()
      .meta({
        description:
          'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
        readOnly: true,
      })
      .exactOptional(),
    excludedParentAssetFieldTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
      })
      .exactOptional(),
    finalUrlSuffix: z
      .string()
      .meta({
        description:
          'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
      })
      .exactOptional(),
    frequencyCaps: z
      .array(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema)
      .meta({ description: "A list that limits how often each user will see this campaign's ads." })
      .exactOptional(),
    geoTargetTypeSetting: GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema.meta({
      description: 'The setting for ads geotargeting.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the campaign.', readOnly: true })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({
        description: 'Output only. The resource names of labels attached to this campaign.',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    manualCpa: GoogleAdsSearchads360V0CommonManualCpaSchema.meta({
      description:
        'Standard Manual CPA bidding strategy. Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. Supported only for Local Services campaigns.',
    }).exactOptional(),
    manualCpc: GoogleAdsSearchads360V0CommonManualCpcSchema.meta({
      description:
        'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click.',
    }).exactOptional(),
    manualCpm: GoogleAdsSearchads360V0CommonManualCpmSchema.meta({
      description:
        'Standard Manual CPM bidding strategy. Manual impression-based bidding where user pays per thousand impressions.',
    }).exactOptional(),
    maximizeConversionValue: GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema.meta({
      description:
        'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget.',
    }).exactOptional(),
    maximizeConversions: GoogleAdsSearchads360V0CommonMaximizeConversionsSchema.meta({
      description:
        'Standard Maximize Conversions bidding strategy that automatically maximizes number of conversions while spending your budget.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      })
      .exactOptional(),
    networkSettings: GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema.meta({
      description: 'The network settings for the campaign.',
    }).exactOptional(),
    optimizationGoalSetting:
      GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema.meta({
        description:
          'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
      }).exactOptional(),
    percentCpc: GoogleAdsSearchads360V0CommonPercentCpcSchema.meta({
      description:
        'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service.',
    }).exactOptional(),
    realTimeBiddingSetting: GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema.meta({
      description:
        'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
    }).exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
      })
      .exactOptional(),
    selectiveOptimization: GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema.meta(
      {
        description:
          'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
      },
    ).exactOptional(),
    servingStatus: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'SERVING', 'NONE', 'ENDED', 'PENDING', 'SUSPENDED'])
      .meta({ description: 'Output only. The ad serving status of the campaign.', readOnly: true })
      .exactOptional(),
    shoppingSetting: GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema.meta({
      description: 'The setting for controlling Shopping campaigns.',
    }).exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'])
      .meta({
        description:
          'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
      })
      .exactOptional(),
    targetCpa: GoogleAdsSearchads360V0CommonTargetCpaSchema.meta({
      description:
        'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
    }).exactOptional(),
    targetCpm: GoogleAdsSearchads360V0CommonTargetCpmSchema.meta({
      description: 'A bidding strategy that automatically optimizes cost per thousand impressions.',
    }).exactOptional(),
    targetImpressionShare: GoogleAdsSearchads360V0CommonTargetImpressionShareSchema.meta({
      description:
        'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions.',
    }).exactOptional(),
    targetRoas: GoogleAdsSearchads360V0CommonTargetRoasSchema.meta({
      description:
        'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS).',
    }).exactOptional(),
    targetSpend: GoogleAdsSearchads360V0CommonTargetSpendSchema.meta({
      description:
        'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget.',
    }).exactOptional(),
    trackingSetting: GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema.meta({
      description: 'Output only. Campaign-level settings for tracking information.',
      readOnly: true,
    }).exactOptional(),
    trackingUrlTemplate: z
      .string()
      .meta({ description: 'The URL template for constructing a tracking URL.' })
      .exactOptional(),
    urlCustomParameters: z
      .array(GoogleAdsSearchads360V0CommonCustomParameterSchema)
      .meta({
        description:
          'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
      })
      .exactOptional(),
    urlExpansionOptOut: z
      .boolean()
      .meta({
        description:
          "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A campaign.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__Campaign' })

export type GoogleAdsSearchads360V0ResourcesCampaign = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CampaignAudienceView' })

export type GoogleAdsSearchads360V0ResourcesCampaignAudienceView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = z
  .object({
    amountMicros: z
      .string()
      .meta({
        description:
          'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
      })
      .exactOptional(),
    deliveryMethod: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'STANDARD', 'ACCELERATED'])
      .meta({
        description:
          'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
      })
      .exactOptional(),
    period: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'DAILY', 'FIXED_DAILY', 'CUSTOM_PERIOD'])
      .meta({
        description:
          'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A campaign budget.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CampaignBudget' })

export type GoogleAdsSearchads360V0ResourcesCampaignBudget = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = z
  .object({
    ageRange: GoogleAdsSearchads360V0CommonAgeRangeInfoSchema.meta({
      description: 'Immutable. Age range.',
    }).exactOptional(),
    bidModifier: z
      .float32()
      .meta({
        description:
          'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
      })
      .exactOptional(),
    criterionId: z
      .string()
      .meta({
        description: 'Output only. The ID of the criterion. This field is ignored during mutate.',
        readOnly: true,
      })
      .exactOptional(),
    device: GoogleAdsSearchads360V0CommonDeviceInfoSchema.meta({
      description: 'Immutable. Device.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of the criterion. This field is ignored for mutates.',
        readOnly: true,
      })
      .exactOptional(),
    gender: GoogleAdsSearchads360V0CommonGenderInfoSchema.meta({
      description: 'Immutable. Gender.',
    }).exactOptional(),
    keyword: GoogleAdsSearchads360V0CommonKeywordInfoSchema.meta({
      description: 'Immutable. Keyword.',
    }).exactOptional(),
    language: GoogleAdsSearchads360V0CommonLanguageInfoSchema.meta({
      description: 'Immutable. Language.',
    }).exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    location: GoogleAdsSearchads360V0CommonLocationInfoSchema.meta({
      description: 'Immutable. Location.',
    }).exactOptional(),
    locationGroup: GoogleAdsSearchads360V0CommonLocationGroupInfoSchema.meta({
      description: 'Immutable. Location Group',
    }).exactOptional(),
    negative: z
      .boolean()
      .meta({
        description: 'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'])
      .meta({ description: 'The status of the criterion.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The type of the criterion.', readOnly: true })
      .exactOptional(),
    userList: GoogleAdsSearchads360V0CommonUserListInfoSchema.meta({
      description:
        'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
    }).exactOptional(),
    webpage: GoogleAdsSearchads360V0CommonWebpageInfoSchema.meta({
      description: 'Immutable. Webpage.',
    }).exactOptional(),
  })
  .meta({ description: 'A campaign criterion.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CampaignCriterion' })

export type GoogleAdsSearchads360V0ResourcesCampaignCriterion = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = z
  .object({
    campaign: z
      .string()
      .meta({ description: 'Immutable. The campaign to which the label is attached.' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Immutable. The label assigned to the campaign.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a relationship between a campaign and a label.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CampaignLabel' })

export type GoogleAdsSearchads360V0ResourcesCampaignLabel = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCampaignLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = z
  .object({
    appId: z.string().meta({ description: 'App ID for an app conversion action.' }).exactOptional(),
    attributionModelSettings:
      GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema.meta({
        description: "Settings related to this conversion action's attribution model.",
      }).exactOptional(),
    category: z
      .enum([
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
      ])
      .meta({ description: 'The category of conversions reported for this conversion action.' })
      .exactOptional(),
    clickThroughLookbackWindowDays: z
      .string()
      .meta({
        description:
          'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
        readOnly: true,
      })
      .exactOptional(),
    floodlightSettings:
      GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema.meta({
        description: 'Output only. Floodlight settings for Floodlight conversion types.',
        readOnly: true,
      }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the conversion action.', readOnly: true })
      .exactOptional(),
    includeInClientAccountConversionsMetric: z
      .boolean()
      .meta({
        description:
          'Whether this conversion action should be included in the "client_account_conversions" metric.',
      })
      .exactOptional(),
    includeInConversionsMetric: z
      .boolean()
      .meta({
        description:
          'Output only. Whether this conversion action should be included in the "conversions" metric.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
      })
      .exactOptional(),
    ownerCustomer: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
        readOnly: true,
      })
      .exactOptional(),
    primaryForGoal: z
      .boolean()
      .meta({
        description:
          "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED', 'HIDDEN'])
      .meta({ description: 'The status of this conversion action for conversion event accrual.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Immutable. The type of this conversion action.' })
      .exactOptional(),
    valueSettings: GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema.meta({
      description:
        'Settings related to the value for conversion events associated with this conversion action.',
    }).exactOptional(),
  })
  .meta({ description: 'A conversion action.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__ConversionAction' })

export type GoogleAdsSearchads360V0ResourcesConversionAction = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = z
  .object({
    acceptedCustomerDataTerms: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
        readOnly: true,
      })
      .exactOptional(),
    conversionTrackingId: z
      .string()
      .meta({
        description:
          "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
        readOnly: true,
      })
      .exactOptional(),
    conversionTrackingStatus: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'NOT_CONVERSION_TRACKED',
        'CONVERSION_TRACKING_MANAGED_BY_SELF',
        'CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER',
        'CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER',
      ])
      .meta({
        description:
          'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
        readOnly: true,
      })
      .exactOptional(),
    crossAccountConversionTrackingId: z
      .string()
      .meta({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
        readOnly: true,
      })
      .exactOptional(),
    enhancedConversionsForLeadsEnabled: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    googleAdsConversionCustomer: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    googleAdsCrossAccountConversionTrackingId: z
      .string()
      .meta({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__ConversionTrackingSetting' })

export type GoogleAdsSearchads360V0ResourcesConversionTrackingSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Output only. User-defined description of the custom column.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. ID of the custom column.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. User-defined name of the custom column.', readOnly: true })
      .exactOptional(),
    queryable: z
      .boolean()
      .meta({
        description:
          'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
        readOnly: true,
      })
      .exactOptional(),
    referencedSystemColumns: z
      .array(z.string())
      .meta({
        description:
          'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
        readOnly: true,
      })
      .exactOptional(),
    referencesAttributes: z
      .boolean()
      .meta({
        description:
          'Output only. True when the custom column is referring to one or more attributes.',
        readOnly: true,
      })
      .exactOptional(),
    referencesMetrics: z
      .boolean()
      .meta({
        description:
          'Output only. True when the custom column is referring to one or more metrics.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
      })
      .exactOptional(),
    valueType: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'STRING', 'INT64', 'DOUBLE', 'BOOLEAN'])
      .meta({
        description: 'Output only. The type of the result value of the custom column.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CustomColumn' })

export type GoogleAdsSearchads360V0ResourcesCustomColumn = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCustomColumnSchema
>

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema = z
  .object({
    advertiserId: z
      .string()
      .meta({
        description:
          'Output only. ID of the Campaign Manager advertiser associated with this customer.',
        readOnly: true,
      })
      .exactOptional(),
    networkId: z
      .string()
      .meta({
        description:
          'Output only. ID of the Campaign Manager network associated with this customer.',
        readOnly: true,
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'DoubleClick Campaign Manager (DCM) setting for a manager customer.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__DoubleClickCampaignManagerSetting' })

export type GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = z
  .object({
    accountStatus: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'SUSPENDED', 'REMOVED', 'DRAFT'])
      .meta({
        description: 'Output only. Account status, for example, Enabled, Paused, Removed, etc.',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
        readOnly: true,
      })
      .exactOptional(),
    autoTaggingEnabled: z
      .boolean()
      .meta({ description: 'Whether auto-tagging is enabled for the customer.' })
      .exactOptional(),
    conversionTrackingSetting: GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema.meta(
      { description: 'Output only. Conversion tracking setting for a customer.', readOnly: true },
    ).exactOptional(),
    creationTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
      })
      .exactOptional(),
    descriptiveName: z
      .string()
      .meta({ description: 'Optional, non-unique descriptive name of the customer.' })
      .exactOptional(),
    doubleClickCampaignManagerSetting:
      GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema.meta({
        description:
          'Output only. DoubleClick Campaign Manager (DCM) setting for a manager customer.',
        readOnly: true,
      }).exactOptional(),
    engineId: z
      .string()
      .meta({
        description: 'Output only. ID of the account in the external engine account.',
        readOnly: true,
      })
      .exactOptional(),
    finalUrlSuffix: z
      .string()
      .meta({ description: 'The URL template for appending params to the final URL.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The ID of the customer.', readOnly: true })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({
        description:
          'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      })
      .exactOptional(),
    manager: z
      .boolean()
      .meta({ description: 'Output only. Whether the customer is a manager.', readOnly: true })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED'])
      .meta({ description: 'Output only. The status of the customer.', readOnly: true })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({ description: 'Immutable. The local timezone ID of the customer.' })
      .exactOptional(),
    trackingUrlTemplate: z
      .string()
      .meta({ description: 'The URL template for constructing a tracking URL out of parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'A customer.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__Customer' })

export type GoogleAdsSearchads360V0ResourcesCustomer = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCustomerSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = z
  .object({
    appliedLabels: z
      .array(z.string())
      .meta({
        description:
          'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
        readOnly: true,
      })
      .exactOptional(),
    clientCustomer: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
        readOnly: true,
      })
      .exactOptional(),
    descriptiveName: z
      .string()
      .meta({
        description: 'Output only. Descriptive name for the client. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description: 'Output only. Specifies whether this is a hidden account. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. The ID of the client customer. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    level: z
      .string()
      .meta({
        description:
          'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    manager: z
      .boolean()
      .meta({
        description: 'Output only. Identifies if the client is a manager. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED'])
      .meta({
        description: 'Output only. The status of the client customer. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    testAccount: z
      .boolean()
      .meta({
        description: 'Output only. Identifies if the client is a test account. Read only.',
        readOnly: true,
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CustomerClient' })

export type GoogleAdsSearchads360V0ResourcesCustomerClient = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCustomerClientSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = z
  .object({
    managerCustomer: z
      .string()
      .meta({
        description: 'Output only. The manager customer linked to the customer.',
        readOnly: true,
      })
      .exactOptional(),
    managerLinkId: z
      .string()
      .meta({
        description: 'Output only. ID of the customer-manager link. This field is read only.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ACTIVE', 'INACTIVE', 'PENDING', 'REFUSED', 'CANCELED'])
      .meta({ description: 'Status of the link between the customer and the manager.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents customer-manager link relationship.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__CustomerManagerLink' })

export type GoogleAdsSearchads360V0ResourcesCustomerManagerLink = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema
>

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = z
  .object({
    landingPage: z
      .string()
      .meta({
        description:
          'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A dynamic search ads search term view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__DynamicSearchAdsSearchTermView' })

export type GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema
>

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A gender view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__GenderView' })

export type GoogleAdsSearchads360V0ResourcesGenderView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesGenderViewSchema
>

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A keyword view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__KeywordView' })

export type GoogleAdsSearchads360V0ResourcesKeywordView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesKeywordViewSchema
>

export const GoogleAdsSearchads360V0ResourcesLabelSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Output only. ID of the label. Read only.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
      })
      .exactOptional(),
    status: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED'])
      .meta({ description: 'Output only. Status of the label. Read only.', readOnly: true })
      .exactOptional(),
    textLabel: GoogleAdsSearchads360V0CommonTextLabelSchema.meta({
      description: 'A type of label displaying text on a colored background.',
    }).exactOptional(),
  })
  .meta({ description: 'A label.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__Label' })

export type GoogleAdsSearchads360V0ResourcesLabel = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A location view summarizes the performance of campaigns by Location criteria.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__LocationView' })

export type GoogleAdsSearchads360V0ResourcesLocationView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesLocationViewSchema
>

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A product group view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__ProductGroupView' })

export type GoogleAdsSearchads360V0ResourcesProductGroupView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesProductGroupViewSchema
>

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = z
  .object({
    attributeResources: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .enum(['UNSPECIFIED', 'UNKNOWN', 'RESOURCE', 'ATTRIBUTE', 'SEGMENT', 'METRIC'])
      .meta({ description: 'Output only. The category of the artifact.', readOnly: true })
      .exactOptional(),
    dataType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
        readOnly: true,
      })
      .exactOptional(),
    enumValues: z
      .array(z.string())
      .meta({
        description:
          'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
        readOnly: true,
      })
      .exactOptional(),
    filterable: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
        readOnly: true,
      })
      .exactOptional(),
    isRepeated: z
      .boolean()
      .meta({ description: 'Output only. Whether the field artifact is repeated.', readOnly: true })
      .exactOptional(),
    metrics: z
      .array(z.string())
      .meta({
        description:
          'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the artifact.', readOnly: true })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
        readOnly: true,
      })
      .exactOptional(),
    segments: z
      .array(z.string())
      .meta({
        description:
          'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      })
      .exactOptional(),
    selectable: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
        readOnly: true,
      })
      .exactOptional(),
    selectableWith: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
        readOnly: true,
      })
      .exactOptional(),
    sortable: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
        readOnly: true,
      })
      .exactOptional(),
    typeUrl: z
      .string()
      .meta({
        description: "Output only. The URL of proto describing the artifact's data type.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A field or resource (artifact) used by SearchAds360Service.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__SearchAds360Field' })

export type GoogleAdsSearchads360V0ResourcesSearchAds360Field = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema
>

export const GoogleAdsSearchads360V0ResourcesUserListSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Output only. Id of the user list.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
      })
      .exactOptional(),
    type: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'REMARKETING',
        'LOGICAL',
        'EXTERNAL_REMARKETING',
        'RULE_BASED',
        'SIMILAR',
        'CRM_BASED',
      ])
      .meta({
        description: 'Output only. Type of this list. This field is read-only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A user list. This is a list of users a customer may target.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__UserList' })

export type GoogleAdsSearchads360V0ResourcesUserList = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesUserListSchema
>

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = z
  .object({
    resourceName: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A webpage view.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Resources__WebpageView' })

export type GoogleAdsSearchads360V0ResourcesWebpageView = z.infer<
  typeof GoogleAdsSearchads360V0ResourcesWebpageViewSchema
>

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = z
  .object({
    id: z.string().meta({ description: 'The custom column ID.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The user defined name of the custom column.' })
      .exactOptional(),
    referencesMetrics: z
      .boolean()
      .meta({ description: 'True when the custom column references metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for custom column header.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__CustomColumnHeader' })

export type GoogleAdsSearchads360V0ServicesCustomColumnHeader = z.infer<
  typeof GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema
>

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = z
  .object({
    customColumns: z
      .array(GoogleAdsSearchads360V0ResourcesCustomColumnSchema)
      .meta({ description: 'The CustomColumns owned by the provided customer.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for fetching all custom columns associated with a customer.',
  })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__ListCustomColumnsResponse' })

export type GoogleAdsSearchads360V0ServicesListCustomColumnsResponse = z.infer<
  typeof GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = z
  .object({
    adGroup: GoogleAdsSearchads360V0ResourcesAdGroupSchema.meta({
      description: 'The ad group referenced in the query.',
    }).exactOptional(),
    adGroupAd: GoogleAdsSearchads360V0ResourcesAdGroupAdSchema.meta({
      description: 'The ad referenced in the query.',
    }).exactOptional(),
    adGroupAdLabel: GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema.meta({
      description: 'The ad group ad label referenced in the query.',
    }).exactOptional(),
    adGroupAudienceView: GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema.meta({
      description: 'The ad group audience view referenced in the query.',
    }).exactOptional(),
    adGroupBidModifier: GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema.meta({
      description: 'The bid modifier referenced in the query.',
    }).exactOptional(),
    adGroupCriterion: GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema.meta({
      description: 'The criterion referenced in the query.',
    }).exactOptional(),
    adGroupCriterionLabel: GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema.meta({
      description: 'The ad group criterion label referenced in the query.',
    }).exactOptional(),
    adGroupLabel: GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema.meta({
      description: 'The ad group label referenced in the query.',
    }).exactOptional(),
    ageRangeView: GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema.meta({
      description: 'The age range view referenced in the query.',
    }).exactOptional(),
    biddingStrategy: GoogleAdsSearchads360V0ResourcesBiddingStrategySchema.meta({
      description: 'The bidding strategy referenced in the query.',
    }).exactOptional(),
    campaign: GoogleAdsSearchads360V0ResourcesCampaignSchema.meta({
      description: 'The campaign referenced in the query.',
    }).exactOptional(),
    campaignAudienceView: GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema.meta({
      description: 'The campaign audience view referenced in the query.',
    }).exactOptional(),
    campaignBudget: GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema.meta({
      description: 'The campaign budget referenced in the query.',
    }).exactOptional(),
    campaignCriterion: GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema.meta({
      description: 'The campaign criterion referenced in the query.',
    }).exactOptional(),
    campaignLabel: GoogleAdsSearchads360V0ResourcesCampaignLabelSchema.meta({
      description: 'The campaign label referenced in the query.',
    }).exactOptional(),
    conversionAction: GoogleAdsSearchads360V0ResourcesConversionActionSchema.meta({
      description: 'The conversion action referenced in the query.',
    }).exactOptional(),
    customColumns: z
      .array(GoogleAdsSearchads360V0CommonValueSchema)
      .meta({ description: 'The custom columns.' })
      .exactOptional(),
    customer: GoogleAdsSearchads360V0ResourcesCustomerSchema.meta({
      description: 'The customer referenced in the query.',
    }).exactOptional(),
    customerClient: GoogleAdsSearchads360V0ResourcesCustomerClientSchema.meta({
      description: 'The CustomerClient referenced in the query.',
    }).exactOptional(),
    customerManagerLink: GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema.meta({
      description: 'The CustomerManagerLink referenced in the query.',
    }).exactOptional(),
    dynamicSearchAdsSearchTermView:
      GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema.meta({
        description: 'The dynamic search ads search term view referenced in the query.',
      }).exactOptional(),
    genderView: GoogleAdsSearchads360V0ResourcesGenderViewSchema.meta({
      description: 'The gender view referenced in the query.',
    }).exactOptional(),
    keywordView: GoogleAdsSearchads360V0ResourcesKeywordViewSchema.meta({
      description: 'The keyword view referenced in the query.',
    }).exactOptional(),
    label: GoogleAdsSearchads360V0ResourcesLabelSchema.meta({
      description: 'The label referenced in the query.',
    }).exactOptional(),
    locationView: GoogleAdsSearchads360V0ResourcesLocationViewSchema.meta({
      description: 'The location view referenced in the query.',
    }).exactOptional(),
    metrics: GoogleAdsSearchads360V0CommonMetricsSchema.meta({
      description: 'The metrics.',
    }).exactOptional(),
    productGroupView: GoogleAdsSearchads360V0ResourcesProductGroupViewSchema.meta({
      description: 'The product group view referenced in the query.',
    }).exactOptional(),
    segments: GoogleAdsSearchads360V0CommonSegmentsSchema.meta({
      description: 'The segments.',
    }).exactOptional(),
    userList: GoogleAdsSearchads360V0ResourcesUserListSchema.meta({
      description: 'The user list referenced in the query.',
    }).exactOptional(),
    webpageView: GoogleAdsSearchads360V0ResourcesWebpageViewSchema.meta({
      description: 'The webpage view referenced in the query.',
    }).exactOptional(),
  })
  .meta({ description: 'A returned row from the query.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchAds360Row' })

export type GoogleAdsSearchads360V0ServicesSearchAds360Row = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchAds360RowSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
  })
  .meta({ description: 'Request message for SearchAds360FieldService.SearchSearchAds360Fields.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      })
      .exactOptional(),
    results: z
      .array(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
      .meta({ description: 'The list of fields that matched the query.' })
      .exactOptional(),
    totalResultsCount: z
      .string()
      .meta({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchAds360FieldService.SearchSearchAds360Fields.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
    returnTotalResultsCount: z
      .boolean()
      .meta({
        description:
          'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
      })
      .exactOptional(),
    summaryRowSetting: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'NO_SUMMARY_ROW',
        'SUMMARY_ROW_WITH_RESULTS',
        'SUMMARY_ROW_ONLY',
      ])
      .meta({
        description:
          'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'If true, the request is validated but not executed.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SearchAds360Service.Search.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Request' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Request = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = z
  .object({
    customColumnHeaders: z
      .array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema)
      .meta({ description: 'The headers of the custom columns in the results.' })
      .exactOptional(),
    fieldMask: z
      .string()
      .meta({ description: 'FieldMask that represents what fields were requested by the user.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      })
      .exactOptional(),
    results: z
      .array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema)
      .meta({ description: 'The list of rows that matched the query.' })
      .exactOptional(),
    summaryRow: GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.meta({
      description:
        'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
    }).exactOptional(),
    totalResultsCount: z
      .string()
      .meta({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchAds360Service.Search.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Response' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Response = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = z
  .object({
    batchSize: z
      .int32()
      .meta({
        description:
          'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'Required. The query string.' }).exactOptional(),
    summaryRowSetting: z
      .enum([
        'UNSPECIFIED',
        'UNKNOWN',
        'NO_SUMMARY_ROW',
        'SUMMARY_ROW_WITH_RESULTS',
        'SUMMARY_ROW_ONLY',
      ])
      .meta({
        description:
          'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SearchAds360Service.SearchStream.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamRequest' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = z
  .object({
    customColumnHeaders: z
      .array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema)
      .meta({ description: 'The headers of the custom columns in the results.' })
      .exactOptional(),
    fieldMask: z
      .string()
      .meta({ description: 'FieldMask that represents what fields were requested by the user.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique id of the request that is used for debugging purposes.' })
      .exactOptional(),
    results: z
      .array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema)
      .meta({ description: 'The list of rows that matched the query.' })
      .exactOptional(),
    summaryRow: GoogleAdsSearchads360V0ServicesSearchAds360RowSchema.meta({
      description:
        'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for SearchAds360Service.SearchStream.' })
  .meta({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamResponse' })

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse = z.infer<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema
>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
