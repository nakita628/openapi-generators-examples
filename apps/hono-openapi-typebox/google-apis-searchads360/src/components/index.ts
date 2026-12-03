import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AGE_RANGE_18_24'),
          Type.Literal('AGE_RANGE_25_34'),
          Type.Literal('AGE_RANGE_35_44'),
          Type.Literal('AGE_RANGE_45_54'),
          Type.Literal('AGE_RANGE_55_64'),
          Type.Literal('AGE_RANGE_65_UP'),
          Type.Literal('AGE_RANGE_UNDETERMINED'),
        ],
        { description: 'Type of the age range.' },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__AgeRangeInfo', description: 'An age range criterion.' },
)

export type GoogleAdsSearchads360V0CommonAgeRangeInfo = Static<
  typeof GoogleAdsSearchads360V0CommonAgeRangeInfoSchema
>

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key matching the parameter tag name.' })),
    value: Type.Optional(Type.String({ description: 'The value to be substituted.' })),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__CustomParameter',
    description:
      'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
  },
)

export type GoogleAdsSearchads360V0CommonCustomParameter = Static<
  typeof GoogleAdsSearchads360V0CommonCustomParameterSchema
>

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
          Type.Literal('DESKTOP'),
          Type.Literal('CONNECTED_TV'),
          Type.Literal('OTHER'),
        ],
        { description: 'Type of the device.' },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__DeviceInfo', description: 'A device criterion.' },
)

export type GoogleAdsSearchads360V0CommonDeviceInfo = Static<
  typeof GoogleAdsSearchads360V0CommonDeviceInfoSchema
>

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = Type.Object(
  {},
  {
    ref: 'GoogleAdsSearchads360V0Common__EnhancedCpc',
    description:
      'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
  },
)

export type GoogleAdsSearchads360V0CommonEnhancedCpc = Static<
  typeof GoogleAdsSearchads360V0CommonEnhancedCpcSchema
>

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = Type.Object(
  {},
  {
    ref: 'GoogleAdsSearchads360V0Common__FrequencyCapEntry',
    description:
      'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
  },
)

export type GoogleAdsSearchads360V0CommonFrequencyCapEntry = Static<
  typeof GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema
>

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('MALE'),
          Type.Literal('FEMALE'),
          Type.Literal('UNDETERMINED'),
        ],
        { description: 'Type of the gender.' },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__GenderInfo', description: 'A gender criterion.' },
)

export type GoogleAdsSearchads360V0CommonGenderInfo = Static<
  typeof GoogleAdsSearchads360V0CommonGenderInfoSchema
>

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = Type.Object(
  {
    matchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('EXACT'),
          Type.Literal('PHRASE'),
          Type.Literal('BROAD'),
        ],
        { description: 'The match type of the keyword.' },
      ),
    ),
    text: Type.Optional(
      Type.String({ description: 'The text of the keyword (at most 80 characters and 10 words).' }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__KeywordInfo', description: 'A keyword criterion.' },
)

export type GoogleAdsSearchads360V0CommonKeywordInfo = Static<
  typeof GoogleAdsSearchads360V0CommonKeywordInfoSchema
>

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = Type.Object(
  {
    languageConstant: Type.Optional(
      Type.String({ description: 'The language constant resource name.' }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__LanguageInfo', description: 'A language criterion.' },
)

export type GoogleAdsSearchads360V0CommonLanguageInfo = Static<
  typeof GoogleAdsSearchads360V0CommonLanguageInfoSchema
>

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('SUBDIVISION'),
          Type.Literal('UNIT'),
        ],
        { description: 'Type of the listing group.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__ListingGroupInfo',
    description: 'A listing group criterion.',
  },
)

export type GoogleAdsSearchads360V0CommonListingGroupInfo = Static<
  typeof GoogleAdsSearchads360V0CommonListingGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = Type.Object(
  {
    feedItemSets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
      }),
    ),
    geoTargetConstants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
      }),
    ),
    radius: Type.Optional(
      Type.String({
        description:
          'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
      }),
    ),
    radiusUnits: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('METERS'),
          Type.Literal('MILES'),
          Type.Literal('MILLI_MILES'),
        ],
        {
          description:
            'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__LocationGroupInfo',
    description: 'A radius around a list of locations specified through a feed.',
  },
)

export type GoogleAdsSearchads360V0CommonLocationGroupInfo = Static<
  typeof GoogleAdsSearchads360V0CommonLocationGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = Type.Object(
  {
    geoTargetConstant: Type.Optional(
      Type.String({ description: 'The geo target constant resource name.' }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__LocationInfo', description: 'A location criterion.' },
)

export type GoogleAdsSearchads360V0CommonLocationInfo = Static<
  typeof GoogleAdsSearchads360V0CommonLocationInfoSchema
>

export const GoogleAdsSearchads360V0CommonManualCpaSchema = Type.Object(
  {},
  {
    ref: 'GoogleAdsSearchads360V0Common__ManualCpa',
    description:
      'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
  },
)

export type GoogleAdsSearchads360V0CommonManualCpa = Static<
  typeof GoogleAdsSearchads360V0CommonManualCpaSchema
>

export const GoogleAdsSearchads360V0CommonManualCpcSchema = Type.Object(
  {
    enhancedCpcEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether bids are to be enhanced based on conversion optimizer data.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__ManualCpc',
    description: 'Manual click-based bidding where user pays per click.',
  },
)

export type GoogleAdsSearchads360V0CommonManualCpc = Static<
  typeof GoogleAdsSearchads360V0CommonManualCpcSchema
>

export const GoogleAdsSearchads360V0CommonManualCpmSchema = Type.Object(
  {},
  {
    ref: 'GoogleAdsSearchads360V0Common__ManualCpm',
    description: 'Manual impression-based bidding where user pays per thousand impressions.',
  },
)

export type GoogleAdsSearchads360V0CommonManualCpm = Static<
  typeof GoogleAdsSearchads360V0CommonManualCpmSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    cpcBidFloorMicros: Type.Optional(
      Type.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    targetRoas: Type.Optional(
      Type.Number({
        description:
          'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__MaximizeConversionValue',
    description:
      'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  },
)

export type GoogleAdsSearchads360V0CommonMaximizeConversionValue = Static<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    cpcBidFloorMicros: Type.Optional(
      Type.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    targetCpaMicros: Type.Optional(
      Type.String({
        description:
          "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__MaximizeConversions',
    description:
      'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  },
)

export type GoogleAdsSearchads360V0CommonMaximizeConversions = Static<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionsSchema
>

export const GoogleAdsSearchads360V0CommonMetricsSchema = Type.Object(
  {
    absoluteTopImpressionPercentage: Type.Optional(
      Type.Number({
        description:
          'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
      }),
    ),
    allConversions: Type.Optional(
      Type.Number({
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
      }),
    ),
    allConversionsByConversionDate: Type.Optional(
      Type.Number({
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    allConversionsFromClickToCall: Type.Optional(
      Type.Number({
        description:
          'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromDirections: Type.Optional(
      Type.Number({
        description:
          'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromInteractionsRate: Type.Optional(
      Type.Number({
        description:
          'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
      }),
    ),
    allConversionsFromInteractionsValuePerInteraction: Type.Optional(
      Type.Number({
        description:
          'The value of all conversions from interactions divided by the total number of interactions.',
      }),
    ),
    allConversionsFromMenu: Type.Optional(
      Type.Number({
        description:
          "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
      }),
    ),
    allConversionsFromOrder: Type.Optional(
      Type.Number({
        description:
          'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromOtherEngagement: Type.Optional(
      Type.Number({
        description:
          'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromStoreVisit: Type.Optional(
      Type.Number({
        description:
          'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromStoreWebsite: Type.Optional(
      Type.Number({
        description:
          "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
      }),
    ),
    allConversionsValue: Type.Optional(
      Type.Number({ description: 'The value of all conversions.' }),
    ),
    allConversionsValueByConversionDate: Type.Optional(
      Type.Number({
        description:
          'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    allConversionsValuePerCost: Type.Optional(
      Type.Number({
        description:
          'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
      }),
    ),
    averageCost: Type.Optional(
      Type.Number({
        description:
          'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
      }),
    ),
    averageCpc: Type.Optional(
      Type.Number({
        description: 'The total cost of all clicks divided by the total number of clicks received.',
      }),
    ),
    averageCpm: Type.Optional(
      Type.Number({ description: 'Average cost-per-thousand impressions (CPM).' }),
    ),
    clicks: Type.Optional(Type.String({ description: 'The number of clicks.' })),
    clientAccountConversions: Type.Optional(
      Type.Number({
        description:
          'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    clientAccountConversionsValue: Type.Optional(
      Type.Number({
        description:
          'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    clientAccountViewThroughConversions: Type.Optional(
      Type.String({
        description:
          'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
      }),
    ),
    contentBudgetLostImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    contentImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    contentRankLostImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    conversions: Type.Optional(
      Type.Number({
        description:
          'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    conversionsByConversionDate: Type.Optional(
      Type.Number({
        description:
          'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    conversionsFromInteractionsRate: Type.Optional(
      Type.Number({
        description:
          'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
      }),
    ),
    conversionsFromInteractionsValuePerInteraction: Type.Optional(
      Type.Number({
        description:
          'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    conversionsValue: Type.Optional(
      Type.Number({
        description:
          'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
      }),
    ),
    conversionsValueByConversionDate: Type.Optional(
      Type.Number({
        description:
          'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    conversionsValuePerCost: Type.Optional(
      Type.Number({
        description:
          'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
      }),
    ),
    costMicros: Type.Optional(
      Type.String({
        description:
          'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
      }),
    ),
    costPerAllConversions: Type.Optional(
      Type.Number({ description: 'The cost of ad interactions divided by all conversions.' }),
    ),
    costPerConversion: Type.Optional(
      Type.Number({ description: 'Average conversion eligible cost per biddable conversion.' }),
    ),
    costPerCurrentModelAttributedConversion: Type.Optional(
      Type.Number({
        description:
          'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    crossDeviceConversions: Type.Optional(
      Type.Number({
        description:
          'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
      }),
    ),
    crossDeviceConversionsValue: Type.Optional(
      Type.Number({ description: 'The sum of the value of cross-device conversions.' }),
    ),
    ctr: Type.Optional(
      Type.Number({
        description:
          'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
      }),
    ),
    historicalCreativeQualityScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('BELOW_AVERAGE'),
          Type.Literal('AVERAGE'),
          Type.Literal('ABOVE_AVERAGE'),
        ],
        { description: 'The creative historical quality score.' },
      ),
    ),
    historicalLandingPageQualityScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('BELOW_AVERAGE'),
          Type.Literal('AVERAGE'),
          Type.Literal('ABOVE_AVERAGE'),
        ],
        { description: 'The quality of historical landing page experience.' },
      ),
    ),
    historicalQualityScore: Type.Optional(
      Type.String({ description: 'The historical quality score.' }),
    ),
    historicalSearchPredictedCtr: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('BELOW_AVERAGE'),
          Type.Literal('AVERAGE'),
          Type.Literal('ABOVE_AVERAGE'),
        ],
        { description: 'The historical search predicted click through rate (CTR).' },
      ),
    ),
    impressions: Type.Optional(
      Type.String({
        description:
          'Count of how often your ad has appeared on a search results page or website on the Google Network.',
      }),
    ),
    interactionEventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('CLICK'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('VIDEO_VIEW'),
          Type.Literal('NONE'),
        ]),
        { description: 'The types of payable and free interactions.' },
      ),
    ),
    interactionRate: Type.Optional(
      Type.Number({
        description:
          'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
      }),
    ),
    interactions: Type.Optional(
      Type.String({
        description:
          'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
      }),
    ),
    invalidClickRate: Type.Optional(
      Type.Number({
        description:
          'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
      }),
    ),
    invalidClicks: Type.Optional(
      Type.String({
        description: "Number of clicks Google considers illegitimate and doesn't charge you for.",
      }),
    ),
    mobileFriendlyClicksPercentage: Type.Optional(
      Type.Number({
        description: 'The percentage of mobile clicks that go to a mobile-friendly page.',
      }),
    ),
    searchAbsoluteTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchBudgetLostAbsoluteTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchBudgetLostImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchBudgetLostTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchClickShare: Type.Optional(
      Type.Number({
        description:
          "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchExactMatchImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchRankLostAbsoluteTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchRankLostImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchRankLostTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchTopImpressionShare: Type.Optional(
      Type.Number({
        description:
          "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    topImpressionPercentage: Type.Optional(
      Type.Number({
        description:
          'The percent of your ad impressions that are shown anywhere above the organic search results.',
      }),
    ),
    valuePerAllConversions: Type.Optional(
      Type.Number({
        description: 'The value of all conversions divided by the number of all conversions.',
      }),
    ),
    valuePerAllConversionsByConversionDate: Type.Optional(
      Type.Number({
        description:
          'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    valuePerConversion: Type.Optional(
      Type.Number({
        description:
          'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
      }),
    ),
    valuePerConversionsByConversionDate: Type.Optional(
      Type.Number({
        description:
          'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    visits: Type.Optional(
      Type.Number({
        description:
          "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Common__Metrics', description: 'Metrics data.' },
)

export type GoogleAdsSearchads360V0CommonMetrics = Static<
  typeof GoogleAdsSearchads360V0CommonMetricsSchema
>

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
      }),
    ),
    enhancedCpcEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__PercentCpc',
    description:
      'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
  },
)

export type GoogleAdsSearchads360V0CommonPercentCpc = Static<
  typeof GoogleAdsSearchads360V0CommonPercentCpcSchema
>

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = Type.Object(
  {
    optIn: Type.Optional(
      Type.Boolean({ description: 'Whether the campaign is opted in to real-time bidding.' }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__RealTimeBiddingSetting',
    description:
      'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  },
)

export type GoogleAdsSearchads360V0CommonRealTimeBiddingSetting = Static<
  typeof GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema
>

export const GoogleAdsSearchads360V0CommonSegmentsSchema = Type.Object(
  {
    conversionAction: Type.Optional(
      Type.String({ description: 'Resource name of the conversion action.' }),
    ),
    conversionActionCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DEFAULT'),
          Type.Literal('PAGE_VIEW'),
          Type.Literal('PURCHASE'),
          Type.Literal('SIGNUP'),
          Type.Literal('LEAD'),
          Type.Literal('DOWNLOAD'),
          Type.Literal('ADD_TO_CART'),
          Type.Literal('BEGIN_CHECKOUT'),
          Type.Literal('SUBSCRIBE_PAID'),
          Type.Literal('PHONE_CALL_LEAD'),
          Type.Literal('IMPORTED_LEAD'),
          Type.Literal('SUBMIT_LEAD_FORM'),
          Type.Literal('BOOK_APPOINTMENT'),
          Type.Literal('REQUEST_QUOTE'),
          Type.Literal('GET_DIRECTIONS'),
          Type.Literal('OUTBOUND_CLICK'),
          Type.Literal('CONTACT'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('STORE_VISIT'),
          Type.Literal('STORE_SALE'),
          Type.Literal('QUALIFIED_LEAD'),
          Type.Literal('CONVERTED_LEAD'),
        ],
        { description: 'Conversion action category.' },
      ),
    ),
    conversionActionName: Type.Optional(Type.String({ description: 'Conversion action name.' })),
    date: Type.Optional(
      Type.String({
        description: 'Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.',
      }),
    ),
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Day of the week, for example, MONDAY.' },
      ),
    ),
    device: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
          Type.Literal('DESKTOP'),
          Type.Literal('CONNECTED_TV'),
          Type.Literal('OTHER'),
        ],
        { description: 'Device to which metrics apply.' },
      ),
    ),
    month: Type.Optional(
      Type.String({
        description:
          'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
      }),
    ),
    quarter: Type.Optional(
      Type.String({
        description:
          'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
      }),
    ),
    week: Type.Optional(
      Type.String({
        description:
          'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
      }),
    ),
    year: Type.Optional(Type.Integer({ description: 'Year, formatted as yyyy.' })),
  },
  { ref: 'GoogleAdsSearchads360V0Common__Segments', description: 'Segment only fields.' },
)

export type GoogleAdsSearchads360V0CommonSegments = Static<
  typeof GoogleAdsSearchads360V0CommonSegmentsSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    cpcBidFloorMicros: Type.Optional(
      Type.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    targetCpaMicros: Type.Optional(
      Type.String({
        description:
          'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetCpa',
    description:
      'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  },
)

export type GoogleAdsSearchads360V0CommonTargetCpa = Static<
  typeof GoogleAdsSearchads360V0CommonTargetCpaSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = Type.Object(
  {},
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetCpm',
    description:
      'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
  },
)

export type GoogleAdsSearchads360V0CommonTargetCpm = Static<
  typeof GoogleAdsSearchads360V0CommonTargetCpmSchema
>

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
      }),
    ),
    location: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ANYWHERE_ON_PAGE'),
          Type.Literal('TOP_OF_PAGE'),
          Type.Literal('ABSOLUTE_TOP_OF_PAGE'),
        ],
        { description: 'The targeted location on the search results page.' },
      ),
    ),
    locationFractionMicros: Type.Optional(
      Type.String({
        description:
          'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetImpressionShare',
    description:
      'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
  },
)

export type GoogleAdsSearchads360V0CommonTargetImpressionShare = Static<
  typeof GoogleAdsSearchads360V0CommonTargetImpressionShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetOutrankShare',
    description:
      'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
  },
)

export type GoogleAdsSearchads360V0CommonTargetOutrankShare = Static<
  typeof GoogleAdsSearchads360V0CommonTargetOutrankShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = Type.Object(
  {
    bidOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
      }),
    ),
    targetingDimension: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('KEYWORD'),
          Type.Literal('AUDIENCE'),
          Type.Literal('TOPIC'),
          Type.Literal('GENDER'),
          Type.Literal('AGE_RANGE'),
          Type.Literal('PLACEMENT'),
          Type.Literal('PARENTAL_STATUS'),
          Type.Literal('INCOME_RANGE'),
        ],
        { description: 'The targeting dimension that these settings apply to.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetRestriction',
    description: 'The list of per-targeting-dimension targeting settings.',
  },
)

export type GoogleAdsSearchads360V0CommonTargetRestriction = Static<
  typeof GoogleAdsSearchads360V0CommonTargetRestrictionSchema
>

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    cpcBidFloorMicros: Type.Optional(
      Type.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    targetRoas: Type.Optional(
      Type.Number({
        description:
          'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetRoas',
    description:
      'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
  },
)

export type GoogleAdsSearchads360V0CommonTargetRoas = Static<
  typeof GoogleAdsSearchads360V0CommonTargetRoasSchema
>

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = Type.Object(
  {
    cpcBidCeilingMicros: Type.Optional(
      Type.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      }),
    ),
    targetSpendMicros: Type.Optional(
      Type.String({
        description:
          'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetSpend',
    description:
      'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  },
)

export type GoogleAdsSearchads360V0CommonTargetSpend = Static<
  typeof GoogleAdsSearchads360V0CommonTargetSpendSchema
>

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = Type.Object(
  {
    targetRestrictions: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0CommonTargetRestrictionSchema, {
        description:
          'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TargetingSetting',
    description:
      'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
  },
)

export type GoogleAdsSearchads360V0CommonTargetingSetting = Static<
  typeof GoogleAdsSearchads360V0CommonTargetingSettingSchema
>

export const GoogleAdsSearchads360V0CommonTextLabelSchema = Type.Object(
  {
    backgroundColor: Type.Optional(
      Type.String({
        description:
          "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A short description of the label. The length must be no more than 200 characters.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__TextLabel',
    description: 'A type of label displaying text on a colored background.',
  },
)

export type GoogleAdsSearchads360V0CommonTextLabel = Static<
  typeof GoogleAdsSearchads360V0CommonTextLabelSchema
>

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = Type.Object(
  { userList: Type.Optional(Type.String({ description: 'The User List resource name.' })) },
  {
    ref: 'GoogleAdsSearchads360V0Common__UserListInfo',
    description:
      'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
  },
)

export type GoogleAdsSearchads360V0CommonUserListInfo = Static<
  typeof GoogleAdsSearchads360V0CommonUserListInfoSchema
>

export const GoogleAdsSearchads360V0CommonValueSchema = Type.Object(
  {
    booleanValue: Type.Optional(Type.Boolean({ description: 'A boolean.' })),
    doubleValue: Type.Optional(Type.Number({ description: 'A double.' })),
    floatValue: Type.Optional(Type.Number({ description: 'A float.' })),
    int64Value: Type.Optional(Type.String({ description: 'An int64.' })),
    stringValue: Type.Optional(Type.String({ description: 'A string.' })),
  },
  { ref: 'GoogleAdsSearchads360V0Common__Value', description: 'A generic data container.' },
)

export type GoogleAdsSearchads360V0CommonValue = Static<
  typeof GoogleAdsSearchads360V0CommonValueSchema
>

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.String({ description: 'Argument of webpage targeting condition.' }),
    ),
    operand: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('URL'),
          Type.Literal('CATEGORY'),
          Type.Literal('PAGE_TITLE'),
          Type.Literal('PAGE_CONTENT'),
          Type.Literal('CUSTOM_LABEL'),
        ],
        { description: 'Operand of webpage targeting condition.' },
      ),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('EQUALS'),
          Type.Literal('CONTAINS'),
        ],
        { description: 'Operator of webpage targeting condition.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__WebpageConditionInfo',
    description: "Logical expression for targeting webpages of an advertiser's website.",
  },
)

export type GoogleAdsSearchads360V0CommonWebpageConditionInfo = Static<
  typeof GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema
>

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema, {
        description:
          "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
      }),
    ),
    coveragePercentage: Type.Optional(
      Type.Number({
        description:
          'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
      }),
    ),
    criterionName: Type.Optional(
      Type.String({
        description:
          'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Common__WebpageInfo',
    description: "Represents a criterion for targeting webpages of an advertiser's website.",
  },
)

export type GoogleAdsSearchads360V0CommonWebpageInfo = Static<
  typeof GoogleAdsSearchads360V0CommonWebpageInfoSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = Type.Object(
  {
    fieldName: Type.Optional(Type.String({ description: 'The name of a field or a oneof' })),
    index: Type.Optional(
      Type.Integer({
        description: 'If field_name is a repeated field, this is the element that failed',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors_ErrorLocation_FieldPathElement',
    description: 'A part of a field path.',
  },
)

export type GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElement = Static<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = Type.Object(
  {
    authenticationError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AUTHENTICATION_ERROR'),
          Type.Literal('CLIENT_CUSTOMER_ID_INVALID'),
          Type.Literal('CUSTOMER_NOT_FOUND'),
          Type.Literal('GOOGLE_ACCOUNT_DELETED'),
          Type.Literal('GOOGLE_ACCOUNT_COOKIE_INVALID'),
          Type.Literal('GOOGLE_ACCOUNT_AUTHENTICATION_FAILED'),
          Type.Literal('GOOGLE_ACCOUNT_USER_AND_ADS_USER_MISMATCH'),
          Type.Literal('LOGIN_COOKIE_REQUIRED'),
          Type.Literal('NOT_ADS_USER'),
          Type.Literal('OAUTH_TOKEN_INVALID'),
          Type.Literal('OAUTH_TOKEN_EXPIRED'),
          Type.Literal('OAUTH_TOKEN_DISABLED'),
          Type.Literal('OAUTH_TOKEN_REVOKED'),
          Type.Literal('OAUTH_TOKEN_HEADER_INVALID'),
          Type.Literal('LOGIN_COOKIE_INVALID'),
          Type.Literal('USER_ID_INVALID'),
          Type.Literal('TWO_STEP_VERIFICATION_NOT_ENROLLED'),
          Type.Literal('ADVANCED_PROTECTION_NOT_ENROLLED'),
        ],
        { description: 'Indicates failure to properly authenticate user.' },
      ),
    ),
    authorizationError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('USER_PERMISSION_DENIED'),
          Type.Literal('PROJECT_DISABLED'),
          Type.Literal('AUTHORIZATION_ERROR'),
          Type.Literal('ACTION_NOT_PERMITTED'),
          Type.Literal('INCOMPLETE_SIGNUP'),
          Type.Literal('CUSTOMER_NOT_ENABLED'),
          Type.Literal('MISSING_TOS'),
          Type.Literal('INVALID_LOGIN_CUSTOMER_ID_SERVING_CUSTOMER_ID_COMBINATION'),
          Type.Literal('SERVICE_ACCESS_DENIED'),
          Type.Literal('ACCESS_DENIED_FOR_ACCOUNT_TYPE'),
          Type.Literal('METRIC_ACCESS_DENIED'),
        ],
        { description: 'An error encountered when trying to authorize a user.' },
      ),
    ),
    dateError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_FIELD_VALUES_IN_DATE'),
          Type.Literal('INVALID_FIELD_VALUES_IN_DATE_TIME'),
          Type.Literal('INVALID_STRING_DATE'),
          Type.Literal('INVALID_STRING_DATE_TIME_MICROS'),
          Type.Literal('INVALID_STRING_DATE_TIME_SECONDS'),
          Type.Literal('INVALID_STRING_DATE_TIME_SECONDS_WITH_OFFSET'),
          Type.Literal('EARLIER_THAN_MINIMUM_DATE'),
          Type.Literal('LATER_THAN_MAXIMUM_DATE'),
          Type.Literal('DATE_RANGE_MINIMUM_DATE_LATER_THAN_MAXIMUM_DATE'),
          Type.Literal('DATE_RANGE_MINIMUM_AND_MAXIMUM_DATES_BOTH_NULL'),
        ],
        { description: 'The reasons for the date error' },
      ),
    ),
    dateRangeError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_DATE'),
          Type.Literal('START_DATE_AFTER_END_DATE'),
          Type.Literal('CANNOT_SET_DATE_TO_PAST'),
          Type.Literal('AFTER_MAXIMUM_ALLOWABLE_DATE'),
          Type.Literal('CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED'),
        ],
        { description: 'The reasons for the date range error' },
      ),
    ),
    distinctError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DUPLICATE_ELEMENT'),
          Type.Literal('DUPLICATE_TYPE'),
        ],
        { description: 'The reasons for the distinct error' },
      ),
    ),
    headerError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_USER_SELECTED_CUSTOMER_ID'),
          Type.Literal('INVALID_LOGIN_CUSTOMER_ID'),
        ],
        { description: 'The reasons for the header error.' },
      ),
    ),
    internalError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('ERROR_CODE_NOT_PUBLISHED'),
          Type.Literal('TRANSIENT_ERROR'),
          Type.Literal('DEADLINE_EXCEEDED'),
        ],
        { description: 'An unexpected server-side error.' },
      ),
    ),
    queryError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('QUERY_ERROR'),
          Type.Literal('BAD_ENUM_CONSTANT'),
          Type.Literal('BAD_ESCAPE_SEQUENCE'),
          Type.Literal('BAD_FIELD_NAME'),
          Type.Literal('BAD_LIMIT_VALUE'),
          Type.Literal('BAD_NUMBER'),
          Type.Literal('BAD_OPERATOR'),
          Type.Literal('BAD_PARAMETER_NAME'),
          Type.Literal('BAD_PARAMETER_VALUE'),
          Type.Literal('BAD_RESOURCE_TYPE_IN_FROM_CLAUSE'),
          Type.Literal('BAD_SYMBOL'),
          Type.Literal('BAD_VALUE'),
          Type.Literal('DATE_RANGE_TOO_WIDE'),
          Type.Literal('DATE_RANGE_TOO_NARROW'),
          Type.Literal('EXPECTED_AND'),
          Type.Literal('EXPECTED_BY'),
          Type.Literal('EXPECTED_DIMENSION_FIELD_IN_SELECT_CLAUSE'),
          Type.Literal('EXPECTED_FILTERS_ON_DATE_RANGE'),
          Type.Literal('EXPECTED_FROM'),
          Type.Literal('EXPECTED_LIST'),
          Type.Literal('EXPECTED_REFERENCED_FIELD_IN_SELECT_CLAUSE'),
          Type.Literal('EXPECTED_SELECT'),
          Type.Literal('EXPECTED_SINGLE_VALUE'),
          Type.Literal('EXPECTED_VALUE_WITH_BETWEEN_OPERATOR'),
          Type.Literal('INVALID_DATE_FORMAT'),
          Type.Literal('MISALIGNED_DATE_FOR_FILTER'),
          Type.Literal('INVALID_STRING_VALUE'),
          Type.Literal('INVALID_VALUE_WITH_BETWEEN_OPERATOR'),
          Type.Literal('INVALID_VALUE_WITH_DURING_OPERATOR'),
          Type.Literal('INVALID_VALUE_WITH_LIKE_OPERATOR'),
          Type.Literal('OPERATOR_FIELD_MISMATCH'),
          Type.Literal('PROHIBITED_EMPTY_LIST_IN_CONDITION'),
          Type.Literal('PROHIBITED_ENUM_CONSTANT'),
          Type.Literal('PROHIBITED_FIELD_COMBINATION_IN_SELECT_CLAUSE'),
          Type.Literal('PROHIBITED_FIELD_IN_ORDER_BY_CLAUSE'),
          Type.Literal('PROHIBITED_FIELD_IN_SELECT_CLAUSE'),
          Type.Literal('PROHIBITED_FIELD_IN_WHERE_CLAUSE'),
          Type.Literal('PROHIBITED_RESOURCE_TYPE_IN_FROM_CLAUSE'),
          Type.Literal('PROHIBITED_RESOURCE_TYPE_IN_SELECT_CLAUSE'),
          Type.Literal('PROHIBITED_RESOURCE_TYPE_IN_WHERE_CLAUSE'),
          Type.Literal('PROHIBITED_METRIC_IN_SELECT_OR_WHERE_CLAUSE'),
          Type.Literal('PROHIBITED_SEGMENT_IN_SELECT_OR_WHERE_CLAUSE'),
          Type.Literal('PROHIBITED_SEGMENT_WITH_METRIC_IN_SELECT_OR_WHERE_CLAUSE'),
          Type.Literal('LIMIT_VALUE_TOO_LOW'),
          Type.Literal('PROHIBITED_NEWLINE_IN_STRING'),
          Type.Literal('PROHIBITED_VALUE_COMBINATION_IN_LIST'),
          Type.Literal('PROHIBITED_VALUE_COMBINATION_WITH_BETWEEN_OPERATOR'),
          Type.Literal('STRING_NOT_TERMINATED'),
          Type.Literal('TOO_MANY_SEGMENTS'),
          Type.Literal('UNEXPECTED_END_OF_QUERY'),
          Type.Literal('UNEXPECTED_FROM_CLAUSE'),
          Type.Literal('UNRECOGNIZED_FIELD'),
          Type.Literal('UNEXPECTED_INPUT'),
          Type.Literal('REQUESTED_METRICS_FOR_MANAGER'),
          Type.Literal('FILTER_HAS_TOO_MANY_VALUES'),
        ],
        { description: 'An error with the query' },
      ),
    ),
    quotaError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('RESOURCE_TEMPORARILY_EXHAUSTED'),
        ],
        { description: 'An error with the amonut of quota remaining.' },
      ),
    ),
    requestError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('RESOURCE_NAME_MISSING'),
          Type.Literal('RESOURCE_NAME_MALFORMED'),
          Type.Literal('BAD_RESOURCE_ID'),
          Type.Literal('INVALID_PRODUCT_NAME'),
          Type.Literal('INVALID_CUSTOMER_ID'),
          Type.Literal('OPERATION_REQUIRED'),
          Type.Literal('RESOURCE_NOT_FOUND'),
          Type.Literal('INVALID_PAGE_TOKEN'),
          Type.Literal('EXPIRED_PAGE_TOKEN'),
          Type.Literal('INVALID_PAGE_SIZE'),
          Type.Literal('REQUIRED_FIELD_MISSING'),
          Type.Literal('IMMUTABLE_FIELD'),
          Type.Literal('TOO_MANY_MUTATE_OPERATIONS'),
          Type.Literal('CANNOT_BE_EXECUTED_BY_MANAGER_ACCOUNT'),
          Type.Literal('CANNOT_MODIFY_FOREIGN_FIELD'),
          Type.Literal('INVALID_ENUM_VALUE'),
          Type.Literal('LOGIN_CUSTOMER_ID_PARAMETER_MISSING'),
          Type.Literal('LOGIN_OR_LINKED_CUSTOMER_ID_PARAMETER_REQUIRED'),
          Type.Literal('VALIDATE_ONLY_REQUEST_HAS_PAGE_TOKEN'),
          Type.Literal('CANNOT_RETURN_SUMMARY_ROW_FOR_REQUEST_WITHOUT_METRICS'),
          Type.Literal('CANNOT_RETURN_SUMMARY_ROW_FOR_VALIDATE_ONLY_REQUESTS'),
          Type.Literal('INCONSISTENT_RETURN_SUMMARY_ROW_VALUE'),
          Type.Literal('TOTAL_RESULTS_COUNT_NOT_ORIGINALLY_REQUESTED'),
          Type.Literal('RPC_DEADLINE_TOO_SHORT'),
          Type.Literal('PRODUCT_NOT_SUPPORTED'),
        ],
        { description: 'An error caused by the request' },
      ),
    ),
    sizeLimitError: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('REQUEST_SIZE_LIMIT_EXCEEDED'),
          Type.Literal('RESPONSE_SIZE_LIMIT_EXCEEDED'),
        ],
        { description: 'The reasons for the size limit error' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors__ErrorCode',
    description: 'The error reason represented by type and enum.',
  },
)

export type GoogleAdsSearchads360V0ErrorsErrorCode = Static<
  typeof GoogleAdsSearchads360V0ErrorsErrorCodeSchema
>

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = Type.Object(
  {
    rateName: Type.Optional(
      Type.String({
        description:
          'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
      }),
    ),
    rateScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ACCOUNT'),
          Type.Literal('DEVELOPER'),
        ],
        { description: 'The rate scope of the quota limit.' },
      ),
    ),
    retryDelay: Type.Optional(
      Type.String({
        description: 'Backoff period that customers should wait before sending next request.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors__QuotaErrorDetails',
    description: 'Additional quota error details when there is QuotaError.',
  },
)

export type GoogleAdsSearchads360V0ErrorsQuotaErrorDetails = Static<
  typeof GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = Type.Object(
  {
    quotaErrorDetails: Type.Optional(GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema),
    unpublishedErrorCode: Type.Optional(
      Type.String({
        description:
          "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Errors__ErrorDetails', description: 'Additional error details.' },
)

export type GoogleAdsSearchads360V0ErrorsErrorDetails = Static<
  typeof GoogleAdsSearchads360V0ErrorsErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = Type.Object(
  {
    fieldPathElements: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema, {
        description: 'A field path that indicates which field was invalid in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors__ErrorLocation',
    description: 'Describes the part of the request proto that caused the error.',
  },
)

export type GoogleAdsSearchads360V0ErrorsErrorLocation = Static<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = Type.Object(
  {
    details: Type.Optional(GoogleAdsSearchads360V0ErrorsErrorDetailsSchema),
    errorCode: Type.Optional(GoogleAdsSearchads360V0ErrorsErrorCodeSchema),
    location: Type.Optional(GoogleAdsSearchads360V0ErrorsErrorLocationSchema),
    message: Type.Optional(
      Type.String({ description: 'A human-readable description of the error.' }),
    ),
    trigger: Type.Optional(GoogleAdsSearchads360V0CommonValueSchema),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Error',
    description: 'SearchAds360-specific error.',
  },
)

export type GoogleAdsSearchads360V0ErrorsSearchAds360Error = Static<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema, {
        description: 'The list of errors that occurred.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'The unique ID of the request that is used for debugging purposes.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Failure',
    description:
      "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
  },
)

export type GoogleAdsSearchads360V0ErrorsSearchAds360Failure = Static<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = Type.Object(
  {
    qualityScore: Type.Optional(
      Type.Integer({
        description:
          'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_AdGroupCriterion_QualityInfo',
    description: 'A container for ad group criterion quality information.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({
        description:
          'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language code specifying the language of the domain, for example, "en".',
      }),
    ),
    useSuppliedUrlsOnly: Type.Optional(
      Type.Boolean({
        description: 'Whether the campaign uses advertiser supplied URLs exclusively.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_DynamicSearchAdsSetting',
    description: 'The setting for controlling Dynamic Search Ads (DSA).',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = Type.Object(
  {
    negativeGeoTargetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('PRESENCE_OR_INTEREST'),
          Type.Literal('PRESENCE'),
        ],
        { description: 'The setting used for negative geotargeting in this particular campaign.' },
      ),
    ),
    positiveGeoTargetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('PRESENCE_OR_INTEREST'),
          Type.Literal('SEARCH_INTEREST'),
          Type.Literal('PRESENCE'),
        ],
        { description: 'The setting used for positive geotargeting in this particular campaign.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_GeoTargetTypeSetting',
    description: 'Represents a collection of settings related to ads geotargeting.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = Type.Object(
  {
    targetContentNetwork: Type.Optional(
      Type.Boolean({
        description:
          'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
      }),
    ),
    targetGoogleSearch: Type.Optional(
      Type.Boolean({ description: 'Whether ads will be served with google.com search results.' }),
    ),
    targetPartnerSearchNetwork: Type.Optional(
      Type.Boolean({
        description:
          'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
      }),
    ),
    targetSearchNetwork: Type.Optional(
      Type.Boolean({
        description:
          'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_NetworkSettings',
    description: 'The network settings for the campaign.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = Type.Object(
  {
    optimizationGoalTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('CALL_CLICKS'),
          Type.Literal('DRIVING_DIRECTIONS'),
          Type.Literal('APP_PRE_REGISTRATION'),
        ]),
        { description: 'The list of optimization goal types.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_OptimizationGoalSetting',
    description:
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = Type.Object(
  {
    conversionActions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The selected set of conversion actions for optimizing this campaign.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_SelectiveOptimization',
    description:
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = Type.Object(
  {
    campaignPriority: Type.Optional(
      Type.Integer({
        description:
          'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
      }),
    ),
    enableLocal: Type.Optional(Type.Boolean({ description: 'Whether to include local products.' })),
    feedLabel: Type.Optional(
      Type.String({
        description:
          "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description:
          'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
      }),
    ),
    salesCountry: Type.Optional(
      Type.String({ description: 'Sales country of products to include in the campaign. ' }),
    ),
    useVehicleInventory: Type.Optional(
      Type.Boolean({ description: 'Immutable. Whether to target Vehicle Listing inventory.' }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_ShoppingSetting',
    description:
      'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = Type.Object(
  {
    trackingUrl: Type.Optional(
      Type.String({
        description: 'Output only. The url used for dynamic tracking.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_Campaign_TrackingSetting',
    description: 'Campaign-level settings for tracking information.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema =
  Type.Object(
    {
      attributionModel: Type.Optional(
        Type.Union(
          [
            Type.Literal('UNSPECIFIED'),
            Type.Literal('UNKNOWN'),
            Type.Literal('EXTERNAL'),
            Type.Literal('GOOGLE_ADS_LAST_CLICK'),
            Type.Literal('GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK'),
            Type.Literal('GOOGLE_SEARCH_ATTRIBUTION_LINEAR'),
            Type.Literal('GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY'),
            Type.Literal('GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED'),
            Type.Literal('GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN'),
          ],
          { description: 'The attribution model type of this conversion action.' },
        ),
      ),
      dataDrivenModelStatus: Type.Optional(
        Type.Union(
          [
            Type.Literal('UNSPECIFIED'),
            Type.Literal('UNKNOWN'),
            Type.Literal('AVAILABLE'),
            Type.Literal('STALE'),
            Type.Literal('EXPIRED'),
            Type.Literal('NEVER_GENERATED'),
          ],
          {
            description:
              'Output only. The status of the data-driven attribution model for the conversion action.',
            readOnly: true,
          },
        ),
      ),
    },
    {
      ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_AttributionModelSettings',
      description: "Settings related to this conversion action's attribution model.",
    },
  )

export type GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings = Static<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema = Type.Object(
  {
    activityGroupTag: Type.Optional(
      Type.String({
        description:
          'Output only. String used to identify a Floodlight activity group when reporting conversions.',
        readOnly: true,
      }),
    ),
    activityId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
        readOnly: true,
      }),
    ),
    activityTag: Type.Optional(
      Type.String({
        description:
          'Output only. String used to identify a Floodlight activity when reporting conversions.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_FloodlightSettings',
    description: 'Settings related to a Floodlight conversion action.',
  },
)

export type GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings = Static<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = Type.Object(
  {
    alwaysUseDefaultValue: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
      }),
    ),
    defaultCurrencyCode: Type.Optional(
      Type.String({
        description:
          'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
      }),
    ),
    defaultValue: Type.Optional(
      Type.Number({
        description:
          'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_ValueSettings',
    description:
      'Settings related to the value for conversion events associated with this conversion action.',
  },
)

export type GoogleAdsSearchads360V0ResourcesConversionActionValueSettings = Static<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesAdSchema = Type.Object(
  {
    displayUrl: Type.Optional(
      Type.String({
        description: 'The URL that appears in the ad description for some ad formats.',
      }),
    ),
    finalUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the ad.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('TEXT_AD'),
          Type.Literal('EXPANDED_TEXT_AD'),
          Type.Literal('CALL_ONLY_AD'),
          Type.Literal('EXPANDED_DYNAMIC_SEARCH_AD'),
          Type.Literal('HOTEL_AD'),
          Type.Literal('SHOPPING_SMART_AD'),
          Type.Literal('SHOPPING_PRODUCT_AD'),
          Type.Literal('VIDEO_AD'),
          Type.Literal('GMAIL_AD'),
          Type.Literal('IMAGE_AD'),
          Type.Literal('RESPONSIVE_SEARCH_AD'),
          Type.Literal('LEGACY_RESPONSIVE_DISPLAY_AD'),
          Type.Literal('APP_AD'),
          Type.Literal('LEGACY_APP_INSTALL_AD'),
          Type.Literal('RESPONSIVE_DISPLAY_AD'),
          Type.Literal('LOCAL_AD'),
          Type.Literal('HTML5_UPLOAD_AD'),
          Type.Literal('DYNAMIC_HTML5_AD'),
          Type.Literal('APP_ENGAGEMENT_AD'),
          Type.Literal('SHOPPING_COMPARISON_LISTING_AD'),
          Type.Literal('VIDEO_BUMPER_AD'),
          Type.Literal('VIDEO_NON_SKIPPABLE_IN_STREAM_AD'),
          Type.Literal('VIDEO_OUTSTREAM_AD'),
          Type.Literal('VIDEO_TRUEVIEW_DISCOVERY_AD'),
          Type.Literal('VIDEO_TRUEVIEW_IN_STREAM_AD'),
          Type.Literal('VIDEO_RESPONSIVE_AD'),
          Type.Literal('SMART_CAMPAIGN_AD'),
          Type.Literal('APP_PRE_REGISTRATION_AD'),
          Type.Literal('DISCOVERY_MULTI_ASSET_AD'),
          Type.Literal('DISCOVERY_CAROUSEL_AD'),
          Type.Literal('TRAVEL_AD'),
        ],
        { description: 'Output only. The type of ad.', readOnly: true },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__Ad', description: 'An ad.' },
)

export type GoogleAdsSearchads360V0ResourcesAd = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = Type.Object(
  {
    adRotationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OPTIMIZE'),
          Type.Literal('ROTATE_FOREVER'),
        ],
        { description: 'The ad rotation mode of the ad group.' },
      ),
    ),
    cpcBidMicros: Type.Optional(
      Type.String({ description: 'The maximum CPC (cost-per-click) bid.' }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      }),
    ),
    engineId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AD_GROUP_ELIGIBLE'),
          Type.Literal('AD_GROUP_EXPIRED'),
          Type.Literal('AD_GROUP_REMOVED'),
          Type.Literal('AD_GROUP_DRAFT'),
          Type.Literal('AD_GROUP_PAUSED'),
          Type.Literal('AD_GROUP_SERVING'),
          Type.Literal('AD_GROUP_SUBMITTED'),
          Type.Literal('CAMPAIGN_PAUSED'),
          Type.Literal('ACCOUNT_PAUSED'),
        ],
        { description: 'Output only. The Engine Status for ad group.', readOnly: true },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the ad group.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The resource names of labels attached to this ad group.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
        readOnly: true,
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVED'),
        ],
        { description: 'The status of the ad group.' },
      ),
    ),
    targetingSetting: Type.Optional(GoogleAdsSearchads360V0CommonTargetingSettingSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('SEARCH_STANDARD'),
          Type.Literal('DISPLAY_STANDARD'),
          Type.Literal('SHOPPING_PRODUCT_ADS'),
          Type.Literal('SHOPPING_SHOWCASE_ADS'),
          Type.Literal('HOTEL_ADS'),
          Type.Literal('SHOPPING_SMART_ADS'),
          Type.Literal('VIDEO_BUMPER'),
          Type.Literal('VIDEO_TRUE_VIEW_IN_STREAM'),
          Type.Literal('VIDEO_TRUE_VIEW_IN_DISPLAY'),
          Type.Literal('VIDEO_NON_SKIPPABLE_IN_STREAM'),
          Type.Literal('VIDEO_OUTSTREAM'),
          Type.Literal('SEARCH_DYNAMIC_ADS'),
          Type.Literal('SHOPPING_COMPARISON_LISTING_ADS'),
          Type.Literal('PROMOTED_HOTEL_ADS'),
          Type.Literal('VIDEO_RESPONSIVE'),
          Type.Literal('VIDEO_EFFICIENT_REACH'),
          Type.Literal('SMART_CAMPAIGN_ADS'),
          Type.Literal('TRAVEL_ADS'),
        ],
        { description: 'Immutable. The type of the ad group.' },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__AdGroup', description: 'An ad group.' },
)

export type GoogleAdsSearchads360V0ResourcesAdGroup = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = Type.Object(
  {
    ad: Type.Optional(GoogleAdsSearchads360V0ResourcesAdSchema),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    engineId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AD_GROUP_AD_ELIGIBLE'),
          Type.Literal('AD_GROUP_AD_INAPPROPRIATE_FOR_CAMPAIGN'),
          Type.Literal('AD_GROUP_AD_MOBILE_URL_UNDER_REVIEW'),
          Type.Literal('AD_GROUP_AD_PARTIALLY_INVALID'),
          Type.Literal('AD_GROUP_AD_TO_BE_ACTIVATED'),
          Type.Literal('AD_GROUP_AD_NOT_REVIEWED'),
          Type.Literal('AD_GROUP_AD_ON_HOLD'),
          Type.Literal('AD_GROUP_AD_PAUSED'),
          Type.Literal('AD_GROUP_AD_REMOVED'),
          Type.Literal('AD_GROUP_AD_PENDING_REVIEW'),
          Type.Literal('AD_GROUP_AD_UNDER_REVIEW'),
          Type.Literal('AD_GROUP_AD_APPROVED'),
          Type.Literal('AD_GROUP_AD_DISAPPROVED'),
          Type.Literal('AD_GROUP_AD_SERVING'),
          Type.Literal('AD_GROUP_AD_ACCOUNT_PAUSED'),
          Type.Literal('AD_GROUP_AD_CAMPAIGN_PAUSED'),
          Type.Literal('AD_GROUP_AD_AD_GROUP_PAUSED'),
        ],
        {
          description:
            'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
          readOnly: true,
        },
      ),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The resource names of labels attached to this ad group ad.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVED'),
        ],
        { description: 'The status of the ad.' },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__AdGroupAd', description: 'An ad group ad.' },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAd = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = Type.Object(
  {
    adGroupAd: Type.Optional(
      Type.String({ description: 'Immutable. The ad group ad to which the label is attached.' }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Immutable. The label assigned to the ad group ad.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupAdLabel',
    description: 'A relationship between an ad group ad and a label.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAdLabel = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupAudienceView',
    description:
      'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAudienceView = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = Type.Object(
  {
    bidModifier: Type.Optional(
      Type.Number({
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
      }),
    ),
    device: Type.Optional(GoogleAdsSearchads360V0CommonDeviceInfoSchema),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupBidModifier',
    description: 'Represents an ad group bid modifier.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupBidModifier = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = Type.Object(
  {
    adGroup: Type.Optional(
      Type.String({ description: 'Immutable. The ad group to which the criterion belongs.' }),
    ),
    ageRange: Type.Optional(GoogleAdsSearchads360V0CommonAgeRangeInfoSchema),
    bidModifier: Type.Optional(
      Type.Number({
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
      }),
    ),
    cpcBidMicros: Type.Optional(Type.String({ description: 'The CPC (cost-per-click) bid.' })),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    criterionId: Type.Optional(
      Type.String({ description: 'Output only. The ID of the criterion.', readOnly: true }),
    ),
    effectiveCpcBidMicros: Type.Optional(
      Type.String({
        description: 'Output only. The effective CPC (cost-per-click) bid.',
        readOnly: true,
      }),
    ),
    engineId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AD_GROUP_CRITERION_ELIGIBLE'),
          Type.Literal('AD_GROUP_CRITERION_INAPPROPRIATE_FOR_CAMPAIGN'),
          Type.Literal('AD_GROUP_CRITERION_INVALID_MOBILE_SEARCH'),
          Type.Literal('AD_GROUP_CRITERION_INVALID_PC_SEARCH'),
          Type.Literal('AD_GROUP_CRITERION_INVALID_SEARCH'),
          Type.Literal('AD_GROUP_CRITERION_LOW_SEARCH_VOLUME'),
          Type.Literal('AD_GROUP_CRITERION_MOBILE_URL_UNDER_REVIEW'),
          Type.Literal('AD_GROUP_CRITERION_PARTIALLY_INVALID'),
          Type.Literal('AD_GROUP_CRITERION_TO_BE_ACTIVATED'),
          Type.Literal('AD_GROUP_CRITERION_UNDER_REVIEW'),
          Type.Literal('AD_GROUP_CRITERION_NOT_REVIEWED'),
          Type.Literal('AD_GROUP_CRITERION_ON_HOLD'),
          Type.Literal('AD_GROUP_CRITERION_PENDING_REVIEW'),
          Type.Literal('AD_GROUP_CRITERION_PAUSED'),
          Type.Literal('AD_GROUP_CRITERION_REMOVED'),
          Type.Literal('AD_GROUP_CRITERION_APPROVED'),
          Type.Literal('AD_GROUP_CRITERION_DISAPPROVED'),
          Type.Literal('AD_GROUP_CRITERION_SERVING'),
          Type.Literal('AD_GROUP_CRITERION_ACCOUNT_PAUSED'),
        ],
        { description: 'Output only. The Engine Status for ad group criterion.', readOnly: true },
      ),
    ),
    finalUrlSuffix: Type.Optional(
      Type.String({ description: 'URL template for appending params to final URL.' }),
    ),
    finalUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      }),
    ),
    gender: Type.Optional(GoogleAdsSearchads360V0CommonGenderInfoSchema),
    keyword: Type.Optional(GoogleAdsSearchads360V0CommonKeywordInfoSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The resource names of labels attached to this ad group criterion.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    listingGroup: Type.Optional(GoogleAdsSearchads360V0CommonListingGroupInfoSchema),
    location: Type.Optional(GoogleAdsSearchads360V0CommonLocationInfoSchema),
    negative: Type.Optional(
      Type.Boolean({
        description:
          'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
      }),
    ),
    qualityInfo: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVED'),
        ],
        {
          description:
            'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
        },
      ),
    ),
    trackingUrlTemplate: Type.Optional(
      Type.String({ description: 'The URL template for constructing a tracking URL.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('KEYWORD'),
          Type.Literal('PLACEMENT'),
          Type.Literal('MOBILE_APP_CATEGORY'),
          Type.Literal('MOBILE_APPLICATION'),
          Type.Literal('DEVICE'),
          Type.Literal('LOCATION'),
          Type.Literal('LISTING_GROUP'),
          Type.Literal('AD_SCHEDULE'),
          Type.Literal('AGE_RANGE'),
          Type.Literal('GENDER'),
          Type.Literal('INCOME_RANGE'),
          Type.Literal('PARENTAL_STATUS'),
          Type.Literal('YOUTUBE_VIDEO'),
          Type.Literal('YOUTUBE_CHANNEL'),
          Type.Literal('USER_LIST'),
          Type.Literal('PROXIMITY'),
          Type.Literal('TOPIC'),
          Type.Literal('LISTING_SCOPE'),
          Type.Literal('LANGUAGE'),
          Type.Literal('IP_BLOCK'),
          Type.Literal('CONTENT_LABEL'),
          Type.Literal('CARRIER'),
          Type.Literal('USER_INTEREST'),
          Type.Literal('WEBPAGE'),
          Type.Literal('OPERATING_SYSTEM_VERSION'),
          Type.Literal('APP_PAYMENT_MODEL'),
          Type.Literal('MOBILE_DEVICE'),
          Type.Literal('CUSTOM_AFFINITY'),
          Type.Literal('CUSTOM_INTENT'),
          Type.Literal('LOCATION_GROUP'),
          Type.Literal('CUSTOM_AUDIENCE'),
          Type.Literal('COMBINED_AUDIENCE'),
          Type.Literal('KEYWORD_THEME'),
          Type.Literal('AUDIENCE'),
          Type.Literal('LOCAL_SERVICE_ID'),
        ],
        { description: 'Output only. The type of the criterion.', readOnly: true },
      ),
    ),
    userList: Type.Optional(GoogleAdsSearchads360V0CommonUserListInfoSchema),
    webpage: Type.Optional(GoogleAdsSearchads360V0CommonWebpageInfoSchema),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterion',
    description: 'An ad group criterion.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterion = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = Type.Object(
  {
    adGroupCriterion: Type.Optional(
      Type.String({
        description: 'Immutable. The ad group criterion to which the label is attached.',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Immutable. The label assigned to the ad group criterion.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterionLabel',
    description: 'A relationship between an ad group criterion and a label.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = Type.Object(
  {
    adGroup: Type.Optional(
      Type.String({ description: 'Immutable. The ad group to which the label is attached.' }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Immutable. The label assigned to the ad group.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__AdGroupLabel',
    description: 'A relationship between an ad group and a label.',
  },
)

export type GoogleAdsSearchads360V0ResourcesAdGroupLabel = Static<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__AgeRangeView', description: 'An age range view.' },
)

export type GoogleAdsSearchads360V0ResourcesAgeRangeView = Static<
  typeof GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema
>

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = Type.Object(
  {
    campaignCount: Type.Optional(
      Type.String({
        description:
          'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
      }),
    ),
    effectiveCurrencyCode: Type.Optional(
      Type.String({
        description:
          "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
        readOnly: true,
      }),
    ),
    enhancedCpc: Type.Optional(GoogleAdsSearchads360V0CommonEnhancedCpcSchema),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the bidding strategy.', readOnly: true }),
    ),
    maximizeConversionValue: Type.Optional(
      GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
    ),
    maximizeConversions: Type.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionsSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
      }),
    ),
    nonRemovedCampaignCount: Type.Optional(
      Type.String({
        description:
          'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('REMOVED'),
        ],
        {
          description: 'Output only. The status of the bidding strategy. This field is read-only.',
          readOnly: true,
        },
      ),
    ),
    targetCpa: Type.Optional(GoogleAdsSearchads360V0CommonTargetCpaSchema),
    targetImpressionShare: Type.Optional(GoogleAdsSearchads360V0CommonTargetImpressionShareSchema),
    targetOutrankShare: Type.Optional(GoogleAdsSearchads360V0CommonTargetOutrankShareSchema),
    targetRoas: Type.Optional(GoogleAdsSearchads360V0CommonTargetRoasSchema),
    targetSpend: Type.Optional(GoogleAdsSearchads360V0CommonTargetSpendSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('COMMISSION'),
          Type.Literal('ENHANCED_CPC'),
          Type.Literal('INVALID'),
          Type.Literal('MANUAL_CPA'),
          Type.Literal('MANUAL_CPC'),
          Type.Literal('MANUAL_CPM'),
          Type.Literal('MANUAL_CPV'),
          Type.Literal('MAXIMIZE_CONVERSIONS'),
          Type.Literal('MAXIMIZE_CONVERSION_VALUE'),
          Type.Literal('PAGE_ONE_PROMOTED'),
          Type.Literal('PERCENT_CPC'),
          Type.Literal('TARGET_CPA'),
          Type.Literal('TARGET_CPM'),
          Type.Literal('TARGET_IMPRESSION_SHARE'),
          Type.Literal('TARGET_OUTRANK_SHARE'),
          Type.Literal('TARGET_ROAS'),
          Type.Literal('TARGET_SPEND'),
        ],
        {
          description:
            'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__BiddingStrategy', description: 'A bidding strategy.' },
)

export type GoogleAdsSearchads360V0ResourcesBiddingStrategy = Static<
  typeof GoogleAdsSearchads360V0ResourcesBiddingStrategySchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = Type.Object(
  {
    adServingOptimizationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OPTIMIZE'),
          Type.Literal('CONVERSION_OPTIMIZE'),
          Type.Literal('ROTATE'),
          Type.Literal('ROTATE_INDEFINITELY'),
          Type.Literal('UNAVAILABLE'),
        ],
        { description: 'The ad serving optimization status of the campaign.' },
      ),
    ),
    advertisingChannelSubType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('SEARCH_MOBILE_APP'),
          Type.Literal('DISPLAY_MOBILE_APP'),
          Type.Literal('SEARCH_EXPRESS'),
          Type.Literal('DISPLAY_EXPRESS'),
          Type.Literal('SHOPPING_SMART_ADS'),
          Type.Literal('DISPLAY_GMAIL_AD'),
          Type.Literal('DISPLAY_SMART_CAMPAIGN'),
          Type.Literal('VIDEO_OUTSTREAM'),
          Type.Literal('VIDEO_ACTION'),
          Type.Literal('VIDEO_NON_SKIPPABLE'),
          Type.Literal('APP_CAMPAIGN'),
          Type.Literal('APP_CAMPAIGN_FOR_ENGAGEMENT'),
          Type.Literal('LOCAL_CAMPAIGN'),
          Type.Literal('SHOPPING_COMPARISON_LISTING_ADS'),
          Type.Literal('SMART_CAMPAIGN'),
          Type.Literal('VIDEO_SEQUENCE'),
          Type.Literal('APP_CAMPAIGN_FOR_PRE_REGISTRATION'),
          Type.Literal('VIDEO_REACH_TARGET_FREQUENCY'),
          Type.Literal('TRAVEL_ACTIVITIES'),
        ],
        {
          description:
            'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
        },
      ),
    ),
    advertisingChannelType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('SEARCH'),
          Type.Literal('DISPLAY'),
          Type.Literal('SHOPPING'),
          Type.Literal('HOTEL'),
          Type.Literal('VIDEO'),
          Type.Literal('MULTI_CHANNEL'),
          Type.Literal('LOCAL'),
          Type.Literal('SMART'),
          Type.Literal('PERFORMANCE_MAX'),
          Type.Literal('LOCAL_SERVICES'),
          Type.Literal('DISCOVERY'),
          Type.Literal('TRAVEL'),
        ],
        {
          description:
            'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
        },
      ),
    ),
    biddingStrategy: Type.Optional(
      Type.String({ description: 'Portfolio bidding strategy used by campaign.' }),
    ),
    biddingStrategySystemStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('LEARNING_NEW'),
          Type.Literal('LEARNING_SETTING_CHANGE'),
          Type.Literal('LEARNING_BUDGET_CHANGE'),
          Type.Literal('LEARNING_COMPOSITION_CHANGE'),
          Type.Literal('LEARNING_CONVERSION_TYPE_CHANGE'),
          Type.Literal('LEARNING_CONVERSION_SETTING_CHANGE'),
          Type.Literal('LIMITED_BY_CPC_BID_CEILING'),
          Type.Literal('LIMITED_BY_CPC_BID_FLOOR'),
          Type.Literal('LIMITED_BY_DATA'),
          Type.Literal('LIMITED_BY_BUDGET'),
          Type.Literal('LIMITED_BY_LOW_PRIORITY_SPEND'),
          Type.Literal('LIMITED_BY_LOW_QUALITY'),
          Type.Literal('LIMITED_BY_INVENTORY'),
          Type.Literal('MISCONFIGURED_ZERO_ELIGIBILITY'),
          Type.Literal('MISCONFIGURED_CONVERSION_TYPES'),
          Type.Literal('MISCONFIGURED_CONVERSION_SETTINGS'),
          Type.Literal('MISCONFIGURED_SHARED_BUDGET'),
          Type.Literal('MISCONFIGURED_STRATEGY_TYPE'),
          Type.Literal('PAUSED'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('MULTIPLE_LEARNING'),
          Type.Literal('MULTIPLE_LIMITED'),
          Type.Literal('MULTIPLE_MISCONFIGURED'),
          Type.Literal('MULTIPLE'),
        ],
        {
          description: "Output only. The system status of the campaign's bidding strategy.",
          readOnly: true,
        },
      ),
    ),
    biddingStrategyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('COMMISSION'),
          Type.Literal('ENHANCED_CPC'),
          Type.Literal('INVALID'),
          Type.Literal('MANUAL_CPA'),
          Type.Literal('MANUAL_CPC'),
          Type.Literal('MANUAL_CPM'),
          Type.Literal('MANUAL_CPV'),
          Type.Literal('MAXIMIZE_CONVERSIONS'),
          Type.Literal('MAXIMIZE_CONVERSION_VALUE'),
          Type.Literal('PAGE_ONE_PROMOTED'),
          Type.Literal('PERCENT_CPC'),
          Type.Literal('TARGET_CPA'),
          Type.Literal('TARGET_CPM'),
          Type.Literal('TARGET_IMPRESSION_SHARE'),
          Type.Literal('TARGET_OUTRANK_SHARE'),
          Type.Literal('TARGET_ROAS'),
          Type.Literal('TARGET_SPEND'),
        ],
        {
          description:
            'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
          readOnly: true,
        },
      ),
    ),
    campaignBudget: Type.Optional(Type.String({ description: 'The budget of the campaign.' })),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
        readOnly: true,
      }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    dynamicSearchAdsSetting: Type.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema,
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
      }),
    ),
    engineId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
        readOnly: true,
      }),
    ),
    excludedParentAssetFieldTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('HEADLINE'),
          Type.Literal('DESCRIPTION'),
          Type.Literal('MANDATORY_AD_TEXT'),
          Type.Literal('MARKETING_IMAGE'),
          Type.Literal('MEDIA_BUNDLE'),
          Type.Literal('YOUTUBE_VIDEO'),
          Type.Literal('BOOK_ON_GOOGLE'),
          Type.Literal('LEAD_FORM'),
          Type.Literal('PROMOTION'),
          Type.Literal('CALLOUT'),
          Type.Literal('STRUCTURED_SNIPPET'),
          Type.Literal('SITELINK'),
          Type.Literal('MOBILE_APP'),
          Type.Literal('HOTEL_CALLOUT'),
          Type.Literal('CALL'),
          Type.Literal('PRICE'),
          Type.Literal('LONG_HEADLINE'),
          Type.Literal('BUSINESS_NAME'),
          Type.Literal('SQUARE_MARKETING_IMAGE'),
          Type.Literal('PORTRAIT_MARKETING_IMAGE'),
          Type.Literal('LOGO'),
          Type.Literal('LANDSCAPE_LOGO'),
          Type.Literal('VIDEO'),
          Type.Literal('CALL_TO_ACTION_SELECTION'),
          Type.Literal('AD_IMAGE'),
          Type.Literal('BUSINESS_LOGO'),
          Type.Literal('HOTEL_PROPERTY'),
        ]),
        {
          description:
            'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
        },
      ),
    ),
    finalUrlSuffix: Type.Optional(
      Type.String({
        description:
          'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
      }),
    ),
    frequencyCaps: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema, {
        description: "A list that limits how often each user will see this campaign's ads.",
      }),
    ),
    geoTargetTypeSetting: Type.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema,
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the campaign.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The resource names of labels attached to this campaign.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    manualCpa: Type.Optional(GoogleAdsSearchads360V0CommonManualCpaSchema),
    manualCpc: Type.Optional(GoogleAdsSearchads360V0CommonManualCpcSchema),
    manualCpm: Type.Optional(GoogleAdsSearchads360V0CommonManualCpmSchema),
    maximizeConversionValue: Type.Optional(
      GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
    ),
    maximizeConversions: Type.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionsSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      }),
    ),
    networkSettings: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema),
    optimizationGoalSetting: Type.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema,
    ),
    percentCpc: Type.Optional(GoogleAdsSearchads360V0CommonPercentCpcSchema),
    realTimeBiddingSetting: Type.Optional(
      GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema,
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
      }),
    ),
    selectiveOptimization: Type.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema,
    ),
    servingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('SERVING'),
          Type.Literal('NONE'),
          Type.Literal('ENDED'),
          Type.Literal('PENDING'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'Output only. The ad serving status of the campaign.', readOnly: true },
      ),
    ),
    shoppingSetting: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema),
    startDate: Type.Optional(
      Type.String({
        description:
          "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVED'),
        ],
        {
          description:
            'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
        },
      ),
    ),
    targetCpa: Type.Optional(GoogleAdsSearchads360V0CommonTargetCpaSchema),
    targetCpm: Type.Optional(GoogleAdsSearchads360V0CommonTargetCpmSchema),
    targetImpressionShare: Type.Optional(GoogleAdsSearchads360V0CommonTargetImpressionShareSchema),
    targetRoas: Type.Optional(GoogleAdsSearchads360V0CommonTargetRoasSchema),
    targetSpend: Type.Optional(GoogleAdsSearchads360V0CommonTargetSpendSchema),
    trackingSetting: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema),
    trackingUrlTemplate: Type.Optional(
      Type.String({ description: 'The URL template for constructing a tracking URL.' }),
    ),
    urlCustomParameters: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0CommonCustomParameterSchema, {
        description:
          'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
      }),
    ),
    urlExpansionOptOut: Type.Optional(
      Type.Boolean({
        description:
          "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__Campaign', description: 'A campaign.' },
)

export type GoogleAdsSearchads360V0ResourcesCampaign = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CampaignAudienceView',
    description:
      'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignAudienceView = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = Type.Object(
  {
    amountMicros: Type.Optional(
      Type.String({
        description:
          'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
      }),
    ),
    deliveryMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('STANDARD'),
          Type.Literal('ACCELERATED'),
        ],
        {
          description:
            'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
        },
      ),
    ),
    period: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DAILY'),
          Type.Literal('FIXED_DAILY'),
          Type.Literal('CUSTOM_PERIOD'),
        ],
        {
          description:
            'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
        },
      ),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__CampaignBudget', description: 'A campaign budget.' },
)

export type GoogleAdsSearchads360V0ResourcesCampaignBudget = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = Type.Object(
  {
    ageRange: Type.Optional(GoogleAdsSearchads360V0CommonAgeRangeInfoSchema),
    bidModifier: Type.Optional(
      Type.Number({
        description:
          'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
      }),
    ),
    criterionId: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the criterion. This field is ignored during mutate.',
        readOnly: true,
      }),
    ),
    device: Type.Optional(GoogleAdsSearchads360V0CommonDeviceInfoSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The display name of the criterion. This field is ignored for mutates.',
        readOnly: true,
      }),
    ),
    gender: Type.Optional(GoogleAdsSearchads360V0CommonGenderInfoSchema),
    keyword: Type.Optional(GoogleAdsSearchads360V0CommonKeywordInfoSchema),
    language: Type.Optional(GoogleAdsSearchads360V0CommonLanguageInfoSchema),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    location: Type.Optional(GoogleAdsSearchads360V0CommonLocationInfoSchema),
    locationGroup: Type.Optional(GoogleAdsSearchads360V0CommonLocationGroupInfoSchema),
    negative: Type.Optional(
      Type.Boolean({
        description: 'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVED'),
        ],
        { description: 'The status of the criterion.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('KEYWORD'),
          Type.Literal('PLACEMENT'),
          Type.Literal('MOBILE_APP_CATEGORY'),
          Type.Literal('MOBILE_APPLICATION'),
          Type.Literal('DEVICE'),
          Type.Literal('LOCATION'),
          Type.Literal('LISTING_GROUP'),
          Type.Literal('AD_SCHEDULE'),
          Type.Literal('AGE_RANGE'),
          Type.Literal('GENDER'),
          Type.Literal('INCOME_RANGE'),
          Type.Literal('PARENTAL_STATUS'),
          Type.Literal('YOUTUBE_VIDEO'),
          Type.Literal('YOUTUBE_CHANNEL'),
          Type.Literal('USER_LIST'),
          Type.Literal('PROXIMITY'),
          Type.Literal('TOPIC'),
          Type.Literal('LISTING_SCOPE'),
          Type.Literal('LANGUAGE'),
          Type.Literal('IP_BLOCK'),
          Type.Literal('CONTENT_LABEL'),
          Type.Literal('CARRIER'),
          Type.Literal('USER_INTEREST'),
          Type.Literal('WEBPAGE'),
          Type.Literal('OPERATING_SYSTEM_VERSION'),
          Type.Literal('APP_PAYMENT_MODEL'),
          Type.Literal('MOBILE_DEVICE'),
          Type.Literal('CUSTOM_AFFINITY'),
          Type.Literal('CUSTOM_INTENT'),
          Type.Literal('LOCATION_GROUP'),
          Type.Literal('CUSTOM_AUDIENCE'),
          Type.Literal('COMBINED_AUDIENCE'),
          Type.Literal('KEYWORD_THEME'),
          Type.Literal('AUDIENCE'),
          Type.Literal('LOCAL_SERVICE_ID'),
        ],
        { description: 'Output only. The type of the criterion.', readOnly: true },
      ),
    ),
    userList: Type.Optional(GoogleAdsSearchads360V0CommonUserListInfoSchema),
    webpage: Type.Optional(GoogleAdsSearchads360V0CommonWebpageInfoSchema),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CampaignCriterion',
    description: 'A campaign criterion.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignCriterion = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = Type.Object(
  {
    campaign: Type.Optional(
      Type.String({ description: 'Immutable. The campaign to which the label is attached.' }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Immutable. The label assigned to the campaign.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CampaignLabel',
    description: 'Represents a relationship between a campaign and a label.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCampaignLabel = Static<
  typeof GoogleAdsSearchads360V0ResourcesCampaignLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = Type.Object(
  {
    appId: Type.Optional(Type.String({ description: 'App ID for an app conversion action.' })),
    attributionModelSettings: Type.Optional(
      GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema,
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DEFAULT'),
          Type.Literal('PAGE_VIEW'),
          Type.Literal('PURCHASE'),
          Type.Literal('SIGNUP'),
          Type.Literal('LEAD'),
          Type.Literal('DOWNLOAD'),
          Type.Literal('ADD_TO_CART'),
          Type.Literal('BEGIN_CHECKOUT'),
          Type.Literal('SUBSCRIBE_PAID'),
          Type.Literal('PHONE_CALL_LEAD'),
          Type.Literal('IMPORTED_LEAD'),
          Type.Literal('SUBMIT_LEAD_FORM'),
          Type.Literal('BOOK_APPOINTMENT'),
          Type.Literal('REQUEST_QUOTE'),
          Type.Literal('GET_DIRECTIONS'),
          Type.Literal('OUTBOUND_CLICK'),
          Type.Literal('CONTACT'),
          Type.Literal('ENGAGEMENT'),
          Type.Literal('STORE_VISIT'),
          Type.Literal('STORE_SALE'),
          Type.Literal('QUALIFIED_LEAD'),
          Type.Literal('CONVERTED_LEAD'),
        ],
        { description: 'The category of conversions reported for this conversion action.' },
      ),
    ),
    clickThroughLookbackWindowDays: Type.Optional(
      Type.String({
        description:
          'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
      }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
        readOnly: true,
      }),
    ),
    floodlightSettings: Type.Optional(
      GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema,
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the conversion action.', readOnly: true }),
    ),
    includeInClientAccountConversionsMetric: Type.Optional(
      Type.Boolean({
        description:
          'Whether this conversion action should be included in the "client_account_conversions" metric.',
      }),
    ),
    includeInConversionsMetric: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this conversion action should be included in the "conversions" metric.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
      }),
    ),
    ownerCustomer: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
        readOnly: true,
      }),
    ),
    primaryForGoal: Type.Optional(
      Type.Boolean({
        description:
          "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('REMOVED'),
          Type.Literal('HIDDEN'),
        ],
        { description: 'The status of this conversion action for conversion event accrual.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('AD_CALL'),
          Type.Literal('CLICK_TO_CALL'),
          Type.Literal('GOOGLE_PLAY_DOWNLOAD'),
          Type.Literal('GOOGLE_PLAY_IN_APP_PURCHASE'),
          Type.Literal('UPLOAD_CALLS'),
          Type.Literal('UPLOAD_CLICKS'),
          Type.Literal('WEBPAGE'),
          Type.Literal('WEBSITE_CALL'),
          Type.Literal('STORE_SALES_DIRECT_UPLOAD'),
          Type.Literal('STORE_SALES'),
          Type.Literal('FIREBASE_ANDROID_FIRST_OPEN'),
          Type.Literal('FIREBASE_ANDROID_IN_APP_PURCHASE'),
          Type.Literal('FIREBASE_ANDROID_CUSTOM'),
          Type.Literal('FIREBASE_IOS_FIRST_OPEN'),
          Type.Literal('FIREBASE_IOS_IN_APP_PURCHASE'),
          Type.Literal('FIREBASE_IOS_CUSTOM'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_ANDROID_FIRST_OPEN'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_ANDROID_IN_APP_PURCHASE'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_ANDROID_CUSTOM'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_IOS_FIRST_OPEN'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_IOS_IN_APP_PURCHASE'),
          Type.Literal('THIRD_PARTY_APP_ANALYTICS_IOS_CUSTOM'),
          Type.Literal('ANDROID_APP_PRE_REGISTRATION'),
          Type.Literal('ANDROID_INSTALLS_ALL_OTHER_APPS'),
          Type.Literal('FLOODLIGHT_ACTION'),
          Type.Literal('FLOODLIGHT_TRANSACTION'),
          Type.Literal('GOOGLE_HOSTED'),
          Type.Literal('LEAD_FORM_SUBMIT'),
          Type.Literal('SALESFORCE'),
          Type.Literal('SEARCH_ADS_360'),
          Type.Literal('SMART_CAMPAIGN_AD_CLICKS_TO_CALL'),
          Type.Literal('SMART_CAMPAIGN_MAP_CLICKS_TO_CALL'),
          Type.Literal('SMART_CAMPAIGN_MAP_DIRECTIONS'),
          Type.Literal('SMART_CAMPAIGN_TRACKED_CALLS'),
          Type.Literal('STORE_VISITS'),
          Type.Literal('WEBPAGE_CODELESS'),
        ],
        { description: 'Immutable. The type of this conversion action.' },
      ),
    ),
    valueSettings: Type.Optional(
      GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema,
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__ConversionAction',
    description: 'A conversion action.',
  },
)

export type GoogleAdsSearchads360V0ResourcesConversionAction = Static<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = Type.Object(
  {
    acceptedCustomerDataTerms: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
        readOnly: true,
      }),
    ),
    conversionTrackingId: Type.Optional(
      Type.String({
        description:
          "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
        readOnly: true,
      }),
    ),
    conversionTrackingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('NOT_CONVERSION_TRACKED'),
          Type.Literal('CONVERSION_TRACKING_MANAGED_BY_SELF'),
          Type.Literal('CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER'),
          Type.Literal('CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER'),
        ],
        {
          description:
            'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
          readOnly: true,
        },
      ),
    ),
    crossAccountConversionTrackingId: Type.Optional(
      Type.String({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
        readOnly: true,
      }),
    ),
    enhancedConversionsForLeadsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
        readOnly: true,
      }),
    ),
    googleAdsConversionCustomer: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
        readOnly: true,
      }),
    ),
    googleAdsCrossAccountConversionTrackingId: Type.Optional(
      Type.String({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__ConversionTrackingSetting',
    description:
      'A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.',
  },
)

export type GoogleAdsSearchads360V0ResourcesConversionTrackingSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Output only. User-defined description of the custom column.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. ID of the custom column.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. User-defined name of the custom column.',
        readOnly: true,
      }),
    ),
    queryable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
        readOnly: true,
      }),
    ),
    referencedSystemColumns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
        readOnly: true,
      }),
    ),
    referencesAttributes: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True when the custom column is referring to one or more attributes.',
        readOnly: true,
      }),
    ),
    referencesMetrics: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True when the custom column is referring to one or more metrics.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
      }),
    ),
    valueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('STRING'),
          Type.Literal('INT64'),
          Type.Literal('DOUBLE'),
          Type.Literal('BOOLEAN'),
        ],
        {
          description: 'Output only. The type of the result value of the custom column.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CustomColumn',
    description:
      'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
  },
)

export type GoogleAdsSearchads360V0ResourcesCustomColumn = Static<
  typeof GoogleAdsSearchads360V0ResourcesCustomColumnSchema
>

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema = Type.Object(
  {
    advertiserId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the Campaign Manager advertiser associated with this customer.',
        readOnly: true,
      }),
    ),
    networkId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the Campaign Manager network associated with this customer.',
        readOnly: true,
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__DoubleClickCampaignManagerSetting',
    description: 'DoubleClick Campaign Manager (DCM) setting for a manager customer.',
  },
)

export type GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting = Static<
  typeof GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = Type.Object(
  {
    accountStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('PAUSED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('REMOVED'),
          Type.Literal('DRAFT'),
        ],
        {
          description: 'Output only. Account status, for example, Enabled, Paused, Removed, etc.',
          readOnly: true,
        },
      ),
    ),
    accountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('BAIDU'),
          Type.Literal('ENGINE_TRACK'),
          Type.Literal('FACEBOOK'),
          Type.Literal('FACEBOOK_GATEWAY'),
          Type.Literal('GOOGLE_ADS'),
          Type.Literal('MICROSOFT'),
          Type.Literal('SEARCH_ADS_360'),
          Type.Literal('YAHOO_JAPAN'),
        ],
        {
          description:
            'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
          readOnly: true,
        },
      ),
    ),
    autoTaggingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether auto-tagging is enabled for the customer.' }),
    ),
    conversionTrackingSetting: Type.Optional(
      GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema,
    ),
    creationTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
      }),
    ),
    descriptiveName: Type.Optional(
      Type.String({ description: 'Optional, non-unique descriptive name of the customer.' }),
    ),
    doubleClickCampaignManagerSetting: Type.Optional(
      GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema,
    ),
    engineId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the account in the external engine account.',
        readOnly: true,
      }),
    ),
    finalUrlSuffix: Type.Optional(
      Type.String({ description: 'The URL template for appending params to the final URL.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The ID of the customer.', readOnly: true }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    manager: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the customer is a manager.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('CANCELED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('CLOSED'),
        ],
        { description: 'Output only. The status of the customer.', readOnly: true },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({ description: 'Immutable. The local timezone ID of the customer.' }),
    ),
    trackingUrlTemplate: Type.Optional(
      Type.String({
        description: 'The URL template for constructing a tracking URL out of parameters.',
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__Customer', description: 'A customer.' },
)

export type GoogleAdsSearchads360V0ResourcesCustomer = Static<
  typeof GoogleAdsSearchads360V0ResourcesCustomerSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = Type.Object(
  {
    appliedLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
        readOnly: true,
      }),
    ),
    clientCustomer: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
        readOnly: true,
      }),
    ),
    descriptiveName: Type.Optional(
      Type.String({
        description: 'Output only. Descriptive name for the client. Read only.',
        readOnly: true,
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description: 'Output only. Specifies whether this is a hidden account. Read only.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. The ID of the client customer. Read only.',
        readOnly: true,
      }),
    ),
    level: Type.Optional(
      Type.String({
        description:
          'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
        readOnly: true,
      }),
    ),
    manager: Type.Optional(
      Type.Boolean({
        description: 'Output only. Identifies if the client is a manager. Read only.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('CANCELED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('CLOSED'),
        ],
        {
          description: 'Output only. The status of the client customer. Read only.',
          readOnly: true,
        },
      ),
    ),
    testAccount: Type.Optional(
      Type.Boolean({
        description: 'Output only. Identifies if the client is a test account. Read only.',
        readOnly: true,
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CustomerClient',
    description:
      'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCustomerClient = Static<
  typeof GoogleAdsSearchads360V0ResourcesCustomerClientSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = Type.Object(
  {
    managerCustomer: Type.Optional(
      Type.String({
        description: 'Output only. The manager customer linked to the customer.',
        readOnly: true,
      }),
    ),
    managerLinkId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the customer-manager link. This field is read only.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
          Type.Literal('PENDING'),
          Type.Literal('REFUSED'),
          Type.Literal('CANCELED'),
        ],
        { description: 'Status of the link between the customer and the manager.' },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__CustomerManagerLink',
    description: 'Represents customer-manager link relationship.',
  },
)

export type GoogleAdsSearchads360V0ResourcesCustomerManagerLink = Static<
  typeof GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema
>

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = Type.Object(
  {
    landingPage: Type.Optional(
      Type.String({
        description:
          'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
        readOnly: true,
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__DynamicSearchAdsSearchTermView',
    description: 'A dynamic search ads search term view.',
  },
)

export type GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView = Static<
  typeof GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema
>

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__GenderView', description: 'A gender view.' },
)

export type GoogleAdsSearchads360V0ResourcesGenderView = Static<
  typeof GoogleAdsSearchads360V0ResourcesGenderViewSchema
>

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__KeywordView', description: 'A keyword view.' },
)

export type GoogleAdsSearchads360V0ResourcesKeywordView = Static<
  typeof GoogleAdsSearchads360V0ResourcesKeywordViewSchema
>

export const GoogleAdsSearchads360V0ResourcesLabelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Output only. ID of the label. Read only.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('ENABLED'),
          Type.Literal('REMOVED'),
        ],
        { description: 'Output only. Status of the label. Read only.', readOnly: true },
      ),
    ),
    textLabel: Type.Optional(GoogleAdsSearchads360V0CommonTextLabelSchema),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__Label', description: 'A label.' },
)

export type GoogleAdsSearchads360V0ResourcesLabel = Static<
  typeof GoogleAdsSearchads360V0ResourcesLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__LocationView',
    description: 'A location view summarizes the performance of campaigns by Location criteria.',
  },
)

export type GoogleAdsSearchads360V0ResourcesLocationView = Static<
  typeof GoogleAdsSearchads360V0ResourcesLocationViewSchema
>

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__ProductGroupView',
    description: 'A product group view.',
  },
)

export type GoogleAdsSearchads360V0ResourcesProductGroupView = Static<
  typeof GoogleAdsSearchads360V0ResourcesProductGroupViewSchema
>

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = Type.Object(
  {
    attributeResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('RESOURCE'),
          Type.Literal('ATTRIBUTE'),
          Type.Literal('SEGMENT'),
          Type.Literal('METRIC'),
        ],
        { description: 'Output only. The category of the artifact.', readOnly: true },
      ),
    ),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DATE'),
          Type.Literal('DOUBLE'),
          Type.Literal('ENUM'),
          Type.Literal('FLOAT'),
          Type.Literal('INT32'),
          Type.Literal('INT64'),
          Type.Literal('MESSAGE'),
          Type.Literal('RESOURCE_NAME'),
          Type.Literal('STRING'),
          Type.Literal('UINT64'),
        ],
        {
          description:
            'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
          readOnly: true,
        },
      ),
    ),
    enumValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
        readOnly: true,
      }),
    ),
    filterable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
        readOnly: true,
      }),
    ),
    isRepeated: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the field artifact is repeated.',
        readOnly: true,
      }),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the artifact.', readOnly: true }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
        readOnly: true,
      }),
    ),
    segments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    selectable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
        readOnly: true,
      }),
    ),
    selectableWith: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
        readOnly: true,
      }),
    ),
    sortable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
        readOnly: true,
      }),
    ),
    typeUrl: Type.Optional(
      Type.String({
        description: "Output only. The URL of proto describing the artifact's data type.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__SearchAds360Field',
    description: 'A field or resource (artifact) used by SearchAds360Service.',
  },
)

export type GoogleAdsSearchads360V0ResourcesSearchAds360Field = Static<
  typeof GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema
>

export const GoogleAdsSearchads360V0ResourcesUserListSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Output only. Id of the user list.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('REMARKETING'),
          Type.Literal('LOGICAL'),
          Type.Literal('EXTERNAL_REMARKETING'),
          Type.Literal('RULE_BASED'),
          Type.Literal('SIMILAR'),
          Type.Literal('CRM_BASED'),
        ],
        { description: 'Output only. Type of this list. This field is read-only.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Resources__UserList',
    description: 'A user list. This is a list of users a customer may target.',
  },
)

export type GoogleAdsSearchads360V0ResourcesUserList = Static<
  typeof GoogleAdsSearchads360V0ResourcesUserListSchema
>

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleAdsSearchads360V0Resources__WebpageView', description: 'A webpage view.' },
)

export type GoogleAdsSearchads360V0ResourcesWebpageView = Static<
  typeof GoogleAdsSearchads360V0ResourcesWebpageViewSchema
>

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The custom column ID.' })),
    name: Type.Optional(
      Type.String({ description: 'The user defined name of the custom column.' }),
    ),
    referencesMetrics: Type.Optional(
      Type.Boolean({ description: 'True when the custom column references metrics.' }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__CustomColumnHeader',
    description: 'Message for custom column header.',
  },
)

export type GoogleAdsSearchads360V0ServicesCustomColumnHeader = Static<
  typeof GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema
>

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = Type.Object(
  {
    customColumns: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ResourcesCustomColumnSchema, {
        description: 'The CustomColumns owned by the provided customer.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__ListCustomColumnsResponse',
    description: 'Response message for fetching all custom columns associated with a customer.',
  },
)

export type GoogleAdsSearchads360V0ServicesListCustomColumnsResponse = Static<
  typeof GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = Type.Object(
  {
    adGroup: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupSchema),
    adGroupAd: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAdSchema),
    adGroupAdLabel: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema),
    adGroupAudienceView: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema),
    adGroupBidModifier: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema),
    adGroupCriterion: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema),
    adGroupCriterionLabel: Type.Optional(
      GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema,
    ),
    adGroupLabel: Type.Optional(GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema),
    ageRangeView: Type.Optional(GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema),
    biddingStrategy: Type.Optional(GoogleAdsSearchads360V0ResourcesBiddingStrategySchema),
    campaign: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignSchema),
    campaignAudienceView: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema),
    campaignBudget: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema),
    campaignCriterion: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema),
    campaignLabel: Type.Optional(GoogleAdsSearchads360V0ResourcesCampaignLabelSchema),
    conversionAction: Type.Optional(GoogleAdsSearchads360V0ResourcesConversionActionSchema),
    customColumns: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0CommonValueSchema, { description: 'The custom columns.' }),
    ),
    customer: Type.Optional(GoogleAdsSearchads360V0ResourcesCustomerSchema),
    customerClient: Type.Optional(GoogleAdsSearchads360V0ResourcesCustomerClientSchema),
    customerManagerLink: Type.Optional(GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema),
    dynamicSearchAdsSearchTermView: Type.Optional(
      GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema,
    ),
    genderView: Type.Optional(GoogleAdsSearchads360V0ResourcesGenderViewSchema),
    keywordView: Type.Optional(GoogleAdsSearchads360V0ResourcesKeywordViewSchema),
    label: Type.Optional(GoogleAdsSearchads360V0ResourcesLabelSchema),
    locationView: Type.Optional(GoogleAdsSearchads360V0ResourcesLocationViewSchema),
    metrics: Type.Optional(GoogleAdsSearchads360V0CommonMetricsSchema),
    productGroupView: Type.Optional(GoogleAdsSearchads360V0ResourcesProductGroupViewSchema),
    segments: Type.Optional(GoogleAdsSearchads360V0CommonSegmentsSchema),
    userList: Type.Optional(GoogleAdsSearchads360V0ResourcesUserListSchema),
    webpageView: Type.Optional(GoogleAdsSearchads360V0ResourcesWebpageViewSchema),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchAds360Row',
    description: 'A returned row from the query.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchAds360Row = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchAds360RowSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      }),
    ),
    query: Type.Optional(Type.String({ description: 'Required. The query string.' })),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsRequest',
    description: 'Request message for SearchAds360FieldService.SearchSearchAds360Fields.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema, {
        description: 'The list of fields that matched the query.',
      }),
    ),
    totalResultsCount: Type.Optional(
      Type.String({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsResponse',
    description: 'Response message for SearchAds360FieldService.SearchSearchAds360Fields.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      }),
    ),
    query: Type.Optional(Type.String({ description: 'Required. The query string.' })),
    returnTotalResultsCount: Type.Optional(
      Type.Boolean({
        description:
          'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
      }),
    ),
    summaryRowSetting: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('NO_SUMMARY_ROW'),
          Type.Literal('SUMMARY_ROW_WITH_RESULTS'),
          Type.Literal('SUMMARY_ROW_ONLY'),
        ],
        {
          description:
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
        },
      ),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({ description: 'If true, the request is validated but not executed.' }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Request',
    description: 'Request message for SearchAds360Service.Search.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Request = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = Type.Object(
  {
    customColumnHeaders: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema, {
        description: 'The headers of the custom columns in the results.',
      }),
    ),
    fieldMask: Type.Optional(
      Type.String({
        description: 'FieldMask that represents what fields were requested by the user.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema, {
        description: 'The list of rows that matched the query.',
      }),
    ),
    summaryRow: Type.Optional(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
    totalResultsCount: Type.Optional(
      Type.String({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Response',
    description: 'Response message for SearchAds360Service.Search.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Response = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = Type.Object(
  {
    batchSize: Type.Optional(
      Type.Integer({
        description:
          'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
      }),
    ),
    query: Type.Optional(Type.String({ description: 'Required. The query string.' })),
    summaryRowSetting: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('NO_SUMMARY_ROW'),
          Type.Literal('SUMMARY_ROW_WITH_RESULTS'),
          Type.Literal('SUMMARY_ROW_ONLY'),
        ],
        {
          description:
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamRequest',
    description: 'Request message for SearchAds360Service.SearchStream.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = Type.Object(
  {
    customColumnHeaders: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema, {
        description: 'The headers of the custom columns in the results.',
      }),
    ),
    fieldMask: Type.Optional(
      Type.String({
        description: 'FieldMask that represents what fields were requested by the user.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'The unique id of the request that is used for debugging purposes.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema, {
        description: 'The list of rows that matched the query.',
      }),
    ),
    summaryRow: Type.Optional(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
  },
  {
    ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamResponse',
    description: 'Response message for SearchAds360Service.SearchStream.',
  },
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse = Static<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
