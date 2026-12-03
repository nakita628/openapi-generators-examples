import { t } from 'elysia'

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'AGE_RANGE_18_24',
          'AGE_RANGE_25_34',
          'AGE_RANGE_35_44',
          'AGE_RANGE_45_54',
          'AGE_RANGE_55_64',
          'AGE_RANGE_65_UP',
          'AGE_RANGE_UNDETERMINED',
        ],
        { description: 'Type of the age range.', default: undefined },
      ),
    ),
  },
  { description: 'An age range criterion.' },
)

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The key matching the parameter tag name.' })),
    value: t.Optional(t.String({ description: 'The value to be substituted.' })),
  },
  {
    description:
      'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
  },
)

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'MOBILE', 'TABLET', 'DESKTOP', 'CONNECTED_TV', 'OTHER'],
        { description: 'Type of the device.', default: undefined },
      ),
    ),
  },
  { description: 'A device criterion.' },
)

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = t.Object(
  {},
  {
    description:
      'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
  },
)

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = t.Object(
  {},
  {
    description:
      'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
  },
)

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'MALE', 'FEMALE', 'UNDETERMINED'], {
        description: 'Type of the gender.',
        default: undefined,
      }),
    ),
  },
  { description: 'A gender criterion.' },
)

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = t.Object(
  {
    matchType: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'EXACT', 'PHRASE', 'BROAD'], {
        description: 'The match type of the keyword.',
        default: undefined,
      }),
    ),
    text: t.Optional(
      t.String({ description: 'The text of the keyword (at most 80 characters and 10 words).' }),
    ),
  },
  { description: 'A keyword criterion.' },
)

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = t.Object(
  {
    languageConstant: t.Optional(t.String({ description: 'The language constant resource name.' })),
  },
  { description: 'A language criterion.' },
)

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'SUBDIVISION', 'UNIT'], {
        description: 'Type of the listing group.',
        default: undefined,
      }),
    ),
  },
  { description: 'A listing group criterion.' },
)

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = t.Object(
  {
    feedItemSets: t.Optional(
      t.Array(t.String(), {
        description:
          'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
      }),
    ),
    geoTargetConstants: t.Optional(
      t.Array(t.String(), {
        description:
          'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
      }),
    ),
    radius: t.Optional(
      t.String({
        description:
          'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
      }),
    ),
    radiusUnits: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'METERS', 'MILES', 'MILLI_MILES'], {
        description:
          'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
        default: undefined,
      }),
    ),
  },
  { description: 'A radius around a list of locations specified through a feed.' },
)

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = t.Object(
  {
    geoTargetConstant: t.Optional(
      t.String({ description: 'The geo target constant resource name.' }),
    ),
  },
  { description: 'A location criterion.' },
)

export const GoogleAdsSearchads360V0CommonManualCpaSchema = t.Object(
  {},
  {
    description:
      'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
  },
)

export const GoogleAdsSearchads360V0CommonManualCpcSchema = t.Object(
  {
    enhancedCpcEnabled: t.Optional(
      t.Boolean({
        description: 'Whether bids are to be enhanced based on conversion optimizer data.',
      }),
    ),
  },
  { description: 'Manual click-based bidding where user pays per click.' },
)

export const GoogleAdsSearchads360V0CommonManualCpmSchema = t.Object(
  {},
  { description: 'Manual impression-based bidding where user pays per thousand impressions.' },
)

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    cpcBidFloorMicros: t.Optional(
      t.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    targetRoas: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
      }),
    ),
  },
  {
    description:
      'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
  },
)

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    cpcBidFloorMicros: t.Optional(
      t.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
      }),
    ),
    targetCpaMicros: t.Optional(
      t.String({
        description:
          "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
      }),
    ),
  },
  {
    description:
      'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
  },
)

export const GoogleAdsSearchads360V0CommonMetricsSchema = t.Object(
  {
    absoluteTopImpressionPercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
      }),
    ),
    allConversions: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
      }),
    ),
    allConversionsByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    allConversionsFromClickToCall: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromDirections: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromInteractionsRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
      }),
    ),
    allConversionsFromInteractionsValuePerInteraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of all conversions from interactions divided by the total number of interactions.',
      }),
    ),
    allConversionsFromMenu: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
      }),
    ),
    allConversionsFromOrder: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromOtherEngagement: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromStoreVisit: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
      }),
    ),
    allConversionsFromStoreWebsite: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
      }),
    ),
    allConversionsValue: t.Optional(
      t.Number({ format: 'double', description: 'The value of all conversions.' }),
    ),
    allConversionsValueByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    allConversionsValuePerCost: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
      }),
    ),
    averageCost: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
      }),
    ),
    averageCpc: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total cost of all clicks divided by the total number of clicks received.',
      }),
    ),
    averageCpm: t.Optional(
      t.Number({ format: 'double', description: 'Average cost-per-thousand impressions (CPM).' }),
    ),
    clicks: t.Optional(t.String({ description: 'The number of clicks.' })),
    clientAccountConversions: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    clientAccountConversionsValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    clientAccountViewThroughConversions: t.Optional(
      t.String({
        description:
          'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
      }),
    ),
    contentBudgetLostImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    contentImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    contentRankLostImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    conversions: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    conversionsByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    conversionsFromInteractionsRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
      }),
    ),
    conversionsFromInteractionsValuePerInteraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    conversionsValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
      }),
    ),
    conversionsValueByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    conversionsValuePerCost: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
      }),
    ),
    costMicros: t.Optional(
      t.String({
        description:
          'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
      }),
    ),
    costPerAllConversions: t.Optional(
      t.Number({
        format: 'double',
        description: 'The cost of ad interactions divided by all conversions.',
      }),
    ),
    costPerConversion: t.Optional(
      t.Number({
        format: 'double',
        description: 'Average conversion eligible cost per biddable conversion.',
      }),
    ),
    costPerCurrentModelAttributedConversion: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
      }),
    ),
    crossDeviceConversions: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
      }),
    ),
    crossDeviceConversionsValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The sum of the value of cross-device conversions.',
      }),
    ),
    ctr: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
      }),
    ),
    historicalCreativeQualityScore: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'], {
        description: 'The creative historical quality score.',
        default: undefined,
      }),
    ),
    historicalLandingPageQualityScore: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'], {
        description: 'The quality of historical landing page experience.',
        default: undefined,
      }),
    ),
    historicalQualityScore: t.Optional(t.String({ description: 'The historical quality score.' })),
    historicalSearchPredictedCtr: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE'], {
        description: 'The historical search predicted click through rate (CTR).',
        default: undefined,
      }),
    ),
    impressions: t.Optional(
      t.String({
        description:
          'Count of how often your ad has appeared on a search results page or website on the Google Network.',
      }),
    ),
    interactionEventTypes: t.Optional(
      t.Array(
        t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'CLICK', 'ENGAGEMENT', 'VIDEO_VIEW', 'NONE'], {
          default: undefined,
        }),
        { description: 'The types of payable and free interactions.' },
      ),
    ),
    interactionRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
      }),
    ),
    interactions: t.Optional(
      t.String({
        description:
          'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
      }),
    ),
    invalidClickRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
      }),
    ),
    invalidClicks: t.Optional(
      t.String({
        description: "Number of clicks Google considers illegitimate and doesn't charge you for.",
      }),
    ),
    mobileFriendlyClicksPercentage: t.Optional(
      t.Number({
        format: 'double',
        description: 'The percentage of mobile clicks that go to a mobile-friendly page.',
      }),
    ),
    searchAbsoluteTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchBudgetLostAbsoluteTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchBudgetLostImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchBudgetLostTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchClickShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchExactMatchImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    searchRankLostAbsoluteTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchRankLostImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchRankLostTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
      }),
    ),
    searchTopImpressionShare: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
      }),
    ),
    topImpressionPercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The percent of your ad impressions that are shown anywhere above the organic search results.',
      }),
    ),
    valuePerAllConversions: t.Optional(
      t.Number({
        format: 'double',
        description: 'The value of all conversions divided by the number of all conversions.',
      }),
    ),
    valuePerAllConversionsByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
      }),
    ),
    valuePerConversion: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
      }),
    ),
    valuePerConversionsByConversionDate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
      }),
    ),
    visits: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
      }),
    ),
  },
  { description: 'Metrics data.' },
)

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
      }),
    ),
    enhancedCpcEnabled: t.Optional(
      t.Boolean({
        description:
          'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
      }),
    ),
  },
  {
    description:
      'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
  },
)

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = t.Object(
  {
    optIn: t.Optional(
      t.Boolean({ description: 'Whether the campaign is opted in to real-time bidding.' }),
    ),
  },
  {
    description:
      'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
  },
)

export const GoogleAdsSearchads360V0CommonSegmentsSchema = t.Object(
  {
    conversionAction: t.Optional(
      t.String({ description: 'Resource name of the conversion action.' }),
    ),
    conversionActionCategory: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Conversion action category.', default: undefined },
      ),
    ),
    conversionActionName: t.Optional(t.String({ description: 'Conversion action name.' })),
    date: t.Optional(
      t.String({
        description: 'Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.',
      }),
    ),
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Day of the week, for example, MONDAY.', default: undefined },
      ),
    ),
    device: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'MOBILE', 'TABLET', 'DESKTOP', 'CONNECTED_TV', 'OTHER'],
        { description: 'Device to which metrics apply.', default: undefined },
      ),
    ),
    month: t.Optional(
      t.String({
        description:
          'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
      }),
    ),
    quarter: t.Optional(
      t.String({
        description:
          'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
      }),
    ),
    week: t.Optional(
      t.String({
        description:
          'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year, formatted as yyyy.',
      }),
    ),
  },
  { description: 'Segment only fields.' },
)

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    cpcBidFloorMicros: t.Optional(
      t.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    targetCpaMicros: t.Optional(
      t.String({
        description:
          'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
      }),
    ),
  },
  {
    description:
      'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
  },
)

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = t.Object(
  {},
  {
    description:
      'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
  },
)

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
      }),
    ),
    location: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'ANYWHERE_ON_PAGE', 'TOP_OF_PAGE', 'ABSOLUTE_TOP_OF_PAGE'],
        { description: 'The targeted location on the search results page.', default: undefined },
      ),
    ),
    locationFractionMicros: t.Optional(
      t.String({
        description:
          'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
      }),
    ),
  },
  {
    description:
      'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
  },
)

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      }),
    ),
  },
  {
    description:
      'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
  },
)

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = t.Object(
  {
    bidOnly: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
      }),
    ),
    targetingDimension: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The targeting dimension that these settings apply to.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The list of per-targeting-dimension targeting settings.' },
)

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    cpcBidFloorMicros: t.Optional(
      t.String({
        description:
          'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
      }),
    ),
    targetRoas: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
      }),
    ),
  },
  {
    description:
      'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
  },
)

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = t.Object(
  {
    cpcBidCeilingMicros: t.Optional(
      t.String({
        description:
          'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
      }),
    ),
    targetSpendMicros: t.Optional(
      t.String({
        description:
          'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
      }),
    ),
  },
  {
    description:
      'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
  },
)

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = t.Object(
  {
    targetRestrictions: t.Optional(
      t.Array(GoogleAdsSearchads360V0CommonTargetRestrictionSchema, {
        description:
          'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
      }),
    ),
  },
  {
    description:
      'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
  },
)

export const GoogleAdsSearchads360V0CommonTextLabelSchema = t.Object(
  {
    backgroundColor: t.Optional(
      t.String({
        description:
          "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A short description of the label. The length must be no more than 200 characters.',
      }),
    ),
  },
  { description: 'A type of label displaying text on a colored background.' },
)

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = t.Object(
  { userList: t.Optional(t.String({ description: 'The User List resource name.' })) },
  {
    description:
      'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
  },
)

export const GoogleAdsSearchads360V0CommonValueSchema = t.Object(
  {
    booleanValue: t.Optional(t.Boolean({ description: 'A boolean.' })),
    doubleValue: t.Optional(t.Number({ format: 'double', description: 'A double.' })),
    floatValue: t.Optional(t.Number({ format: 'float', description: 'A float.' })),
    int64Value: t.Optional(t.String({ description: 'An int64.' })),
    stringValue: t.Optional(t.String({ description: 'A string.' })),
  },
  { description: 'A generic data container.' },
)

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = t.Object(
  {
    argument: t.Optional(t.String({ description: 'Argument of webpage targeting condition.' })),
    operand: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'URL', 'CATEGORY', 'PAGE_TITLE', 'PAGE_CONTENT', 'CUSTOM_LABEL'],
        { description: 'Operand of webpage targeting condition.', default: undefined },
      ),
    ),
    operator: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'EQUALS', 'CONTAINS'], {
        description: 'Operator of webpage targeting condition.',
        default: undefined,
      }),
    ),
  },
  { description: "Logical expression for targeting webpages of an advertiser's website." },
)

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema, {
        description:
          "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
      }),
    ),
    coveragePercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
      }),
    ),
    criterionName: t.Optional(
      t.String({
        description:
          'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
      }),
    ),
  },
  { description: "Represents a criterion for targeting webpages of an advertiser's website." },
)

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = t.Object(
  {
    fieldName: t.Optional(t.String({ description: 'The name of a field or a oneof' })),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If field_name is a repeated field, this is the element that failed',
      }),
    ),
  },
  { description: 'A part of a field path.' },
)

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = t.Object(
  {
    authenticationError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Indicates failure to properly authenticate user.', default: undefined },
      ),
    ),
    authorizationError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'An error encountered when trying to authorize a user.',
          default: undefined,
        },
      ),
    ),
    dateError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The reasons for the date error', default: undefined },
      ),
    ),
    dateRangeError: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'INVALID_DATE',
          'START_DATE_AFTER_END_DATE',
          'CANNOT_SET_DATE_TO_PAST',
          'AFTER_MAXIMUM_ALLOWABLE_DATE',
          'CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED',
        ],
        { description: 'The reasons for the date range error', default: undefined },
      ),
    ),
    distinctError: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'DUPLICATE_ELEMENT', 'DUPLICATE_TYPE'], {
        description: 'The reasons for the distinct error',
        default: undefined,
      }),
    ),
    headerError: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'INVALID_USER_SELECTED_CUSTOMER_ID',
          'INVALID_LOGIN_CUSTOMER_ID',
        ],
        { description: 'The reasons for the header error.', default: undefined },
      ),
    ),
    internalError: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'INTERNAL_ERROR',
          'ERROR_CODE_NOT_PUBLISHED',
          'TRANSIENT_ERROR',
          'DEADLINE_EXCEEDED',
        ],
        { description: 'An unexpected server-side error.', default: undefined },
      ),
    ),
    queryError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'An error with the query', default: undefined },
      ),
    ),
    quotaError: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'RESOURCE_EXHAUSTED', 'RESOURCE_TEMPORARILY_EXHAUSTED'],
        { description: 'An error with the amonut of quota remaining.', default: undefined },
      ),
    ),
    requestError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'An error caused by the request', default: undefined },
      ),
    ),
    sizeLimitError: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'REQUEST_SIZE_LIMIT_EXCEEDED', 'RESPONSE_SIZE_LIMIT_EXCEEDED'],
        { description: 'The reasons for the size limit error', default: undefined },
      ),
    ),
  },
  { description: 'The error reason represented by type and enum.' },
)

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = t.Object(
  {
    rateName: t.Optional(
      t.String({
        description:
          'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
      }),
    ),
    rateScope: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ACCOUNT', 'DEVELOPER'], {
        description: 'The rate scope of the quota limit.',
        default: undefined,
      }),
    ),
    retryDelay: t.Optional(
      t.String({
        description: 'Backoff period that customers should wait before sending next request.',
      }),
    ),
  },
  { description: 'Additional quota error details when there is QuotaError.' },
)

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = t.Object(
  {
    quotaErrorDetails: t.Optional(GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema),
    unpublishedErrorCode: t.Optional(
      t.String({
        description:
          "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
      }),
    ),
  },
  { description: 'Additional error details.' },
)

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = t.Object(
  {
    fieldPathElements: t.Optional(
      t.Array(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema, {
        description: 'A field path that indicates which field was invalid in the request.',
      }),
    ),
  },
  { description: 'Describes the part of the request proto that caused the error.' },
)

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = t.Object(
  {
    details: t.Optional(GoogleAdsSearchads360V0ErrorsErrorDetailsSchema),
    errorCode: t.Optional(GoogleAdsSearchads360V0ErrorsErrorCodeSchema),
    location: t.Optional(GoogleAdsSearchads360V0ErrorsErrorLocationSchema),
    message: t.Optional(t.String({ description: 'A human-readable description of the error.' })),
    trigger: t.Optional(GoogleAdsSearchads360V0CommonValueSchema),
  },
  { description: 'SearchAds360-specific error.' },
)

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema, {
        description: 'The list of errors that occurred.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description: 'The unique ID of the request that is used for debugging purposes.',
      }),
    ),
  },
  {
    description:
      "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
  },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = t.Object(
  {
    qualityScore: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A container for ad group criterion quality information.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({
        description:
          'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language code specifying the language of the domain, for example, "en".',
      }),
    ),
    useSuppliedUrlsOnly: t.Optional(
      t.Boolean({ description: 'Whether the campaign uses advertiser supplied URLs exclusively.' }),
    ),
  },
  { description: 'The setting for controlling Dynamic Search Ads (DSA).' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = t.Object(
  {
    negativeGeoTargetType: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'PRESENCE'], {
        description: 'The setting used for negative geotargeting in this particular campaign.',
        default: undefined,
      }),
    ),
    positiveGeoTargetType: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'SEARCH_INTEREST', 'PRESENCE'],
        {
          description: 'The setting used for positive geotargeting in this particular campaign.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Represents a collection of settings related to ads geotargeting.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = t.Object(
  {
    targetContentNetwork: t.Optional(
      t.Boolean({
        description:
          'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
      }),
    ),
    targetGoogleSearch: t.Optional(
      t.Boolean({ description: 'Whether ads will be served with google.com search results.' }),
    ),
    targetPartnerSearchNetwork: t.Optional(
      t.Boolean({
        description:
          'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
      }),
    ),
    targetSearchNetwork: t.Optional(
      t.Boolean({
        description:
          'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
      }),
    ),
  },
  { description: 'The network settings for the campaign.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = t.Object(
  {
    optimizationGoalTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          ['UNSPECIFIED', 'UNKNOWN', 'CALL_CLICKS', 'DRIVING_DIRECTIONS', 'APP_PRE_REGISTRATION'],
          { default: undefined },
        ),
        { description: 'The list of optimization goal types.' },
      ),
    ),
  },
  {
    description:
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = t.Object(
  {
    conversionActions: t.Optional(
      t.Array(t.String(), {
        description: 'The selected set of conversion actions for optimizing this campaign.',
      }),
    ),
  },
  {
    description:
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = t.Object(
  {
    campaignPriority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
      }),
    ),
    enableLocal: t.Optional(t.Boolean({ description: 'Whether to include local products.' })),
    feedLabel: t.Optional(
      t.String({
        description:
          "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
      }),
    ),
    merchantId: t.Optional(
      t.String({
        description:
          'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
      }),
    ),
    salesCountry: t.Optional(
      t.String({ description: 'Sales country of products to include in the campaign. ' }),
    ),
    useVehicleInventory: t.Optional(
      t.Boolean({ description: 'Immutable. Whether to target Vehicle Listing inventory.' }),
    ),
  },
  {
    description:
      'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = t.Object(
  {
    trackingUrl: t.ReadonlyOptional(
      t.String({ description: 'Output only. The url used for dynamic tracking.', readOnly: true }),
    ),
  },
  { description: 'Campaign-level settings for tracking information.' },
)

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema =
  t.Object(
    {
      attributionModel: t.Optional(
        t.UnionEnum(
          [
            'UNSPECIFIED',
            'UNKNOWN',
            'EXTERNAL',
            'GOOGLE_ADS_LAST_CLICK',
            'GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK',
            'GOOGLE_SEARCH_ATTRIBUTION_LINEAR',
            'GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY',
            'GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED',
            'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN',
          ],
          {
            description: 'The attribution model type of this conversion action.',
            default: undefined,
          },
        ),
      ),
      dataDrivenModelStatus: t.ReadonlyOptional(
        t.UnionEnum(
          ['UNSPECIFIED', 'UNKNOWN', 'AVAILABLE', 'STALE', 'EXPIRED', 'NEVER_GENERATED'],
          {
            description:
              'Output only. The status of the data-driven attribution model for the conversion action.',
            readOnly: true,
            default: undefined,
          },
        ),
      ),
    },
    { description: "Settings related to this conversion action's attribution model." },
  )

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema = t.Object(
  {
    activityGroupTag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. String used to identify a Floodlight activity group when reporting conversions.',
        readOnly: true,
      }),
    ),
    activityId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
        readOnly: true,
      }),
    ),
    activityTag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. String used to identify a Floodlight activity when reporting conversions.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Settings related to a Floodlight conversion action.' },
)

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = t.Object(
  {
    alwaysUseDefaultValue: t.Optional(
      t.Boolean({
        description:
          'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
      }),
    ),
    defaultCurrencyCode: t.Optional(
      t.String({
        description:
          'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
      }),
    ),
    defaultValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
      }),
    ),
  },
  {
    description:
      'Settings related to the value for conversion events associated with this conversion action.',
  },
)

export const GoogleAdsSearchads360V0ResourcesAdSchema = t.Object(
  {
    displayUrl: t.Optional(
      t.String({ description: 'The URL that appears in the ad description for some ad formats.' }),
    ),
    finalUrls: t.Optional(
      t.Array(t.String(), {
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the ad.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Output only. The type of ad.', readOnly: true, default: undefined },
      ),
    ),
  },
  { description: 'An ad.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = t.Object(
  {
    adRotationMode: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'OPTIMIZE', 'ROTATE_FOREVER'], {
        description: 'The ad rotation mode of the ad group.',
        default: undefined,
      }),
    ),
    cpcBidMicros: t.Optional(t.String({ description: 'The maximum CPC (cost-per-click) bid.' })),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    endDate: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      }),
    ),
    engineId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The Engine Status for ad group.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the ad group.', readOnly: true }),
    ),
    labels: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The resource names of labels attached to this ad group.',
        readOnly: true,
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
        readOnly: true,
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
      }),
    ),
    startDate: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
        readOnly: true,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'], {
        description: 'The status of the ad group.',
        default: undefined,
      }),
    ),
    targetingSetting: t.Optional(GoogleAdsSearchads360V0CommonTargetingSettingSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Immutable. The type of the ad group.', default: undefined },
      ),
    ),
  },
  { description: 'An ad group.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = t.Object(
  {
    ad: t.Optional(GoogleAdsSearchads360V0ResourcesAdSchema),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    engineId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    labels: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The resource names of labels attached to this ad group ad.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'], {
        description: 'The status of the ad.',
        default: undefined,
      }),
    ),
  },
  { description: 'An ad group ad.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = t.Object(
  {
    adGroupAd: t.Optional(
      t.String({ description: 'Immutable. The ad group ad to which the label is attached.' }),
    ),
    label: t.Optional(
      t.String({ description: 'Immutable. The label assigned to the ad group ad.' }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
      }),
    ),
  },
  { description: 'A relationship between an ad group ad and a label.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
  },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = t.Object(
  {
    bidModifier: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
      }),
    ),
    device: t.Optional(GoogleAdsSearchads360V0CommonDeviceInfoSchema),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
      }),
    ),
  },
  { description: 'Represents an ad group bid modifier.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = t.Object(
  {
    adGroup: t.Optional(
      t.String({ description: 'Immutable. The ad group to which the criterion belongs.' }),
    ),
    ageRange: t.Optional(GoogleAdsSearchads360V0CommonAgeRangeInfoSchema),
    bidModifier: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
      }),
    ),
    cpcBidMicros: t.Optional(t.String({ description: 'The CPC (cost-per-click) bid.' })),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    criterionId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the criterion.', readOnly: true }),
    ),
    effectiveCpcBidMicros: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The effective CPC (cost-per-click) bid.',
        readOnly: true,
      }),
    ),
    engineId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
        readOnly: true,
      }),
    ),
    engineStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The Engine Status for ad group criterion.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    finalUrlSuffix: t.Optional(
      t.String({ description: 'URL template for appending params to final URL.' }),
    ),
    finalUrls: t.Optional(
      t.Array(t.String(), {
        description: 'The list of possible final URLs after all cross-domain redirects for the ad.',
      }),
    ),
    gender: t.Optional(GoogleAdsSearchads360V0CommonGenderInfoSchema),
    keyword: t.Optional(GoogleAdsSearchads360V0CommonKeywordInfoSchema),
    labels: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The resource names of labels attached to this ad group criterion.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    listingGroup: t.Optional(GoogleAdsSearchads360V0CommonListingGroupInfoSchema),
    location: t.Optional(GoogleAdsSearchads360V0CommonLocationInfoSchema),
    negative: t.Optional(
      t.Boolean({
        description:
          'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
      }),
    ),
    qualityInfo: t.ReadonlyOptional(
      GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema,
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'], {
        description:
          'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
        default: undefined,
      }),
    ),
    trackingUrlTemplate: t.Optional(
      t.String({ description: 'The URL template for constructing a tracking URL.' }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of the criterion.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    userList: t.Optional(GoogleAdsSearchads360V0CommonUserListInfoSchema),
    webpage: t.Optional(GoogleAdsSearchads360V0CommonWebpageInfoSchema),
  },
  { description: 'An ad group criterion.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = t.Object(
  {
    adGroupCriterion: t.Optional(
      t.String({
        description: 'Immutable. The ad group criterion to which the label is attached.',
      }),
    ),
    label: t.Optional(
      t.String({ description: 'Immutable. The label assigned to the ad group criterion.' }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
      }),
    ),
  },
  { description: 'A relationship between an ad group criterion and a label.' },
)

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = t.Object(
  {
    adGroup: t.Optional(
      t.String({ description: 'Immutable. The ad group to which the label is attached.' }),
    ),
    label: t.Optional(t.String({ description: 'Immutable. The label assigned to the ad group.' })),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
      }),
    ),
  },
  { description: 'A relationship between an ad group and a label.' },
)

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'An age range view.' },
)

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = t.Object(
  {
    campaignCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
      }),
    ),
    effectiveCurrencyCode: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
        readOnly: true,
      }),
    ),
    enhancedCpc: t.Optional(GoogleAdsSearchads360V0CommonEnhancedCpcSchema),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the bidding strategy.', readOnly: true }),
    ),
    maximizeConversionValue: t.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema),
    maximizeConversions: t.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionsSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
      }),
    ),
    nonRemovedCampaignCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
        readOnly: true,
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED'], {
        description: 'Output only. The status of the bidding strategy. This field is read-only.',
        readOnly: true,
        default: undefined,
      }),
    ),
    targetCpa: t.Optional(GoogleAdsSearchads360V0CommonTargetCpaSchema),
    targetImpressionShare: t.Optional(GoogleAdsSearchads360V0CommonTargetImpressionShareSchema),
    targetOutrankShare: t.Optional(GoogleAdsSearchads360V0CommonTargetOutrankShareSchema),
    targetRoas: t.Optional(GoogleAdsSearchads360V0CommonTargetRoasSchema),
    targetSpend: t.Optional(GoogleAdsSearchads360V0CommonTargetSpendSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A bidding strategy.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = t.Object(
  {
    adServingOptimizationStatus: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'OPTIMIZE',
          'CONVERSION_OPTIMIZE',
          'ROTATE',
          'ROTATE_INDEFINITELY',
          'UNAVAILABLE',
        ],
        { description: 'The ad serving optimization status of the campaign.', default: undefined },
      ),
    ),
    advertisingChannelSubType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
          default: undefined,
        },
      ),
    ),
    advertisingChannelType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
          default: undefined,
        },
      ),
    ),
    biddingStrategy: t.Optional(
      t.String({ description: 'Portfolio bidding strategy used by campaign.' }),
    ),
    biddingStrategySystemStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: "Output only. The system status of the campaign's bidding strategy.",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    biddingStrategyType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    campaignBudget: t.Optional(t.String({ description: 'The budget of the campaign.' })),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
        readOnly: true,
      }),
    ),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    dynamicSearchAdsSetting: t.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema,
    ),
    endDate: t.Optional(
      t.String({
        description:
          "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
      }),
    ),
    engineId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
        readOnly: true,
      }),
    ),
    excludedParentAssetFieldTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
        },
      ),
    ),
    finalUrlSuffix: t.Optional(
      t.String({
        description:
          'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
      }),
    ),
    frequencyCaps: t.Optional(
      t.Array(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema, {
        description: "A list that limits how often each user will see this campaign's ads.",
      }),
    ),
    geoTargetTypeSetting: t.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema,
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the campaign.', readOnly: true }),
    ),
    labels: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The resource names of labels attached to this campaign.',
        readOnly: true,
      }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    manualCpa: t.Optional(GoogleAdsSearchads360V0CommonManualCpaSchema),
    manualCpc: t.Optional(GoogleAdsSearchads360V0CommonManualCpcSchema),
    manualCpm: t.Optional(GoogleAdsSearchads360V0CommonManualCpmSchema),
    maximizeConversionValue: t.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema),
    maximizeConversions: t.Optional(GoogleAdsSearchads360V0CommonMaximizeConversionsSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
      }),
    ),
    networkSettings: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema),
    optimizationGoalSetting: t.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema,
    ),
    percentCpc: t.Optional(GoogleAdsSearchads360V0CommonPercentCpcSchema),
    realTimeBiddingSetting: t.Optional(GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
      }),
    ),
    selectiveOptimization: t.Optional(
      GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema,
    ),
    servingStatus: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'SERVING', 'NONE', 'ENDED', 'PENDING', 'SUSPENDED'], {
        description: 'Output only. The ad serving status of the campaign.',
        readOnly: true,
        default: undefined,
      }),
    ),
    shoppingSetting: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema),
    startDate: t.Optional(
      t.String({
        description:
          "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'], {
        description:
          'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
        default: undefined,
      }),
    ),
    targetCpa: t.Optional(GoogleAdsSearchads360V0CommonTargetCpaSchema),
    targetCpm: t.Optional(GoogleAdsSearchads360V0CommonTargetCpmSchema),
    targetImpressionShare: t.Optional(GoogleAdsSearchads360V0CommonTargetImpressionShareSchema),
    targetRoas: t.Optional(GoogleAdsSearchads360V0CommonTargetRoasSchema),
    targetSpend: t.Optional(GoogleAdsSearchads360V0CommonTargetSpendSchema),
    trackingSetting: t.ReadonlyOptional(
      GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema,
    ),
    trackingUrlTemplate: t.Optional(
      t.String({ description: 'The URL template for constructing a tracking URL.' }),
    ),
    urlCustomParameters: t.Optional(
      t.Array(GoogleAdsSearchads360V0CommonCustomParameterSchema, {
        description:
          'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
      }),
    ),
    urlExpansionOptOut: t.Optional(
      t.Boolean({
        description:
          "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
      }),
    ),
  },
  { description: 'A campaign.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = t.Object(
  {
    amountMicros: t.Optional(
      t.String({
        description:
          'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
      }),
    ),
    deliveryMethod: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'STANDARD', 'ACCELERATED'], {
        description:
          'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
        default: undefined,
      }),
    ),
    period: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'DAILY', 'FIXED_DAILY', 'CUSTOM_PERIOD'], {
        description:
          'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
        default: undefined,
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
      }),
    ),
  },
  { description: 'A campaign budget.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = t.Object(
  {
    ageRange: t.Optional(GoogleAdsSearchads360V0CommonAgeRangeInfoSchema),
    bidModifier: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
      }),
    ),
    criterionId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the criterion. This field is ignored during mutate.',
        readOnly: true,
      }),
    ),
    device: t.Optional(GoogleAdsSearchads360V0CommonDeviceInfoSchema),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The display name of the criterion. This field is ignored for mutates.',
        readOnly: true,
      }),
    ),
    gender: t.Optional(GoogleAdsSearchads360V0CommonGenderInfoSchema),
    keyword: t.Optional(GoogleAdsSearchads360V0CommonKeywordInfoSchema),
    language: t.Optional(GoogleAdsSearchads360V0CommonLanguageInfoSchema),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    location: t.Optional(GoogleAdsSearchads360V0CommonLocationInfoSchema),
    locationGroup: t.Optional(GoogleAdsSearchads360V0CommonLocationGroupInfoSchema),
    negative: t.Optional(
      t.Boolean({
        description: 'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED'], {
        description: 'The status of the criterion.',
        default: undefined,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The type of the criterion.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    userList: t.Optional(GoogleAdsSearchads360V0CommonUserListInfoSchema),
    webpage: t.Optional(GoogleAdsSearchads360V0CommonWebpageInfoSchema),
  },
  { description: 'A campaign criterion.' },
)

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = t.Object(
  {
    campaign: t.Optional(
      t.String({ description: 'Immutable. The campaign to which the label is attached.' }),
    ),
    label: t.Optional(t.String({ description: 'Immutable. The label assigned to the campaign.' })),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
      }),
    ),
  },
  { description: 'Represents a relationship between a campaign and a label.' },
)

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = t.Object(
  {
    appId: t.Optional(t.String({ description: 'App ID for an app conversion action.' })),
    attributionModelSettings: t.Optional(
      GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema,
    ),
    category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The category of conversions reported for this conversion action.',
          default: undefined,
        },
      ),
    ),
    clickThroughLookbackWindowDays: t.Optional(
      t.String({
        description:
          'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
      }),
    ),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
        readOnly: true,
      }),
    ),
    floodlightSettings: t.ReadonlyOptional(
      GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema,
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the conversion action.', readOnly: true }),
    ),
    includeInClientAccountConversionsMetric: t.Optional(
      t.Boolean({
        description:
          'Whether this conversion action should be included in the "client_account_conversions" metric.',
      }),
    ),
    includeInConversionsMetric: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this conversion action should be included in the "conversions" metric.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
      }),
    ),
    ownerCustomer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
        readOnly: true,
      }),
    ),
    primaryForGoal: t.Optional(
      t.Boolean({
        description:
          "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED', 'HIDDEN'], {
        description: 'The status of this conversion action for conversion event accrual.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Immutable. The type of this conversion action.', default: undefined },
      ),
    ),
    valueSettings: t.Optional(GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema),
  },
  { description: 'A conversion action.' },
)

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = t.Object(
  {
    acceptedCustomerDataTerms: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
        readOnly: true,
      }),
    ),
    conversionTrackingId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
        readOnly: true,
      }),
    ),
    conversionTrackingStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'NOT_CONVERSION_TRACKED',
          'CONVERSION_TRACKING_MANAGED_BY_SELF',
          'CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER',
          'CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER',
        ],
        {
          description:
            'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    crossAccountConversionTrackingId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
        readOnly: true,
      }),
    ),
    enhancedConversionsForLeadsEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
        readOnly: true,
      }),
    ),
    googleAdsConversionCustomer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
        readOnly: true,
      }),
    ),
    googleAdsCrossAccountConversionTrackingId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({
        description: 'Output only. User-defined description of the custom column.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the custom column.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. User-defined name of the custom column.',
        readOnly: true,
      }),
    ),
    queryable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
        readOnly: true,
      }),
    ),
    referencedSystemColumns: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
        readOnly: true,
      }),
    ),
    referencesAttributes: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True when the custom column is referring to one or more attributes.',
        readOnly: true,
      }),
    ),
    referencesMetrics: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True when the custom column is referring to one or more metrics.',
        readOnly: true,
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
      }),
    ),
    valueType: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'STRING', 'INT64', 'DOUBLE', 'BOOLEAN'], {
        description: 'Output only. The type of the result value of the custom column.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
  },
)

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema = t.Object(
  {
    advertiserId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the Campaign Manager advertiser associated with this customer.',
        readOnly: true,
      }),
    ),
    networkId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID of the Campaign Manager network associated with this customer.',
        readOnly: true,
      }),
    ),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
        readOnly: true,
      }),
    ),
  },
  { description: 'DoubleClick Campaign Manager (DCM) setting for a manager customer.' },
)

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = t.Object(
  {
    accountStatus: t.ReadonlyOptional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'SUSPENDED', 'REMOVED', 'DRAFT'],
        {
          description: 'Output only. Account status, for example, Enabled, Paused, Removed, etc.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    accountType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    autoTaggingEnabled: t.Optional(
      t.Boolean({ description: 'Whether auto-tagging is enabled for the customer.' }),
    ),
    conversionTrackingSetting: t.ReadonlyOptional(
      GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema,
    ),
    creationTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
        readOnly: true,
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
      }),
    ),
    descriptiveName: t.Optional(
      t.String({ description: 'Optional, non-unique descriptive name of the customer.' }),
    ),
    doubleClickCampaignManagerSetting: t.ReadonlyOptional(
      GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema,
    ),
    engineId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the account in the external engine account.',
        readOnly: true,
      }),
    ),
    finalUrlSuffix: t.Optional(
      t.String({ description: 'The URL template for appending params to the final URL.' }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the customer.', readOnly: true }),
    ),
    lastModifiedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
        readOnly: true,
      }),
    ),
    manager: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Whether the customer is a manager.', readOnly: true }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED'], {
        description: 'Output only. The status of the customer.',
        readOnly: true,
        default: undefined,
      }),
    ),
    timeZone: t.Optional(
      t.String({ description: 'Immutable. The local timezone ID of the customer.' }),
    ),
    trackingUrlTemplate: t.Optional(
      t.String({
        description: 'The URL template for constructing a tracking URL out of parameters.',
      }),
    ),
  },
  { description: 'A customer.' },
)

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = t.Object(
  {
    appliedLabels: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
        readOnly: true,
      }),
    ),
    clientCustomer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
        readOnly: true,
      }),
    ),
    currencyCode: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
        readOnly: true,
      }),
    ),
    descriptiveName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Descriptive name for the client. Read only.',
        readOnly: true,
      }),
    ),
    hidden: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Specifies whether this is a hidden account. Read only.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of the client customer. Read only.',
        readOnly: true,
      }),
    ),
    level: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
        readOnly: true,
      }),
    ),
    manager: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Identifies if the client is a manager. Read only.',
        readOnly: true,
      }),
    ),
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED'], {
        description: 'Output only. The status of the client customer. Read only.',
        readOnly: true,
        default: undefined,
      }),
    ),
    testAccount: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Identifies if the client is a test account. Read only.',
        readOnly: true,
      }),
    ),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
  },
)

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = t.Object(
  {
    managerCustomer: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The manager customer linked to the customer.',
        readOnly: true,
      }),
    ),
    managerLinkId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the customer-manager link. This field is read only.',
        readOnly: true,
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'UNKNOWN', 'ACTIVE', 'INACTIVE', 'PENDING', 'REFUSED', 'CANCELED'],
        {
          description: 'Status of the link between the customer and the manager.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Represents customer-manager link relationship.' },
)

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = t.Object(
  {
    landingPage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
        readOnly: true,
      }),
    ),
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A dynamic search ads search term view.' },
)

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A gender view.' },
)

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A keyword view.' },
)

export const GoogleAdsSearchads360V0ResourcesLabelSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the label. Read only.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED'], {
        description: 'Output only. Status of the label. Read only.',
        readOnly: true,
        default: undefined,
      }),
    ),
    textLabel: t.Optional(GoogleAdsSearchads360V0CommonTextLabelSchema),
  },
  { description: 'A label.' },
)

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A location view summarizes the performance of campaigns by Location criteria.' },
)

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A product group view.' },
)

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = t.Object(
  {
    attributeResources: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    category: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED', 'UNKNOWN', 'RESOURCE', 'ATTRIBUTE', 'SEGMENT', 'METRIC'], {
        description: 'Output only. The category of the artifact.',
        readOnly: true,
        default: undefined,
      }),
    ),
    dataType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    enumValues: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
        readOnly: true,
      }),
    ),
    filterable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
        readOnly: true,
      }),
    ),
    isRepeated: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the field artifact is repeated.',
        readOnly: true,
      }),
    ),
    metrics: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the artifact.', readOnly: true }),
    ),
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
        readOnly: true,
      }),
    ),
    segments: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
        readOnly: true,
      }),
    ),
    selectable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
        readOnly: true,
      }),
    ),
    selectableWith: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
        readOnly: true,
      }),
    ),
    sortable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
        readOnly: true,
      }),
    ),
    typeUrl: t.ReadonlyOptional(
      t.String({
        description: "Output only. The URL of proto describing the artifact's data type.",
        readOnly: true,
      }),
    ),
  },
  { description: 'A field or resource (artifact) used by SearchAds360Service.' },
)

export const GoogleAdsSearchads360V0ResourcesUserListSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. Id of the user list.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'REMARKETING',
          'LOGICAL',
          'EXTERNAL_REMARKETING',
          'RULE_BASED',
          'SIMILAR',
          'CRM_BASED',
        ],
        {
          description: 'Output only. Type of this list. This field is read-only.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A user list. This is a list of users a customer may target.' },
)

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = t.Object(
  {
    resourceName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
        readOnly: true,
      }),
    ),
  },
  { description: 'A webpage view.' },
)

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The custom column ID.' })),
    name: t.Optional(t.String({ description: 'The user defined name of the custom column.' })),
    referencesMetrics: t.Optional(
      t.Boolean({ description: 'True when the custom column references metrics.' }),
    ),
  },
  { description: 'Message for custom column header.' },
)

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = t.Object(
  {
    customColumns: t.Optional(
      t.Array(GoogleAdsSearchads360V0ResourcesCustomColumnSchema, {
        description: 'The CustomColumns owned by the provided customer.',
      }),
    ),
  },
  { description: 'Response message for fetching all custom columns associated with a customer.' },
)

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = t.Object(
  {
    adGroup: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupSchema),
    adGroupAd: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAdSchema),
    adGroupAdLabel: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema),
    adGroupAudienceView: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema),
    adGroupBidModifier: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema),
    adGroupCriterion: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema),
    adGroupCriterionLabel: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema),
    adGroupLabel: t.Optional(GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema),
    ageRangeView: t.Optional(GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema),
    biddingStrategy: t.Optional(GoogleAdsSearchads360V0ResourcesBiddingStrategySchema),
    campaign: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignSchema),
    campaignAudienceView: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema),
    campaignBudget: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema),
    campaignCriterion: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema),
    campaignLabel: t.Optional(GoogleAdsSearchads360V0ResourcesCampaignLabelSchema),
    conversionAction: t.Optional(GoogleAdsSearchads360V0ResourcesConversionActionSchema),
    customColumns: t.Optional(
      t.Array(GoogleAdsSearchads360V0CommonValueSchema, { description: 'The custom columns.' }),
    ),
    customer: t.Optional(GoogleAdsSearchads360V0ResourcesCustomerSchema),
    customerClient: t.Optional(GoogleAdsSearchads360V0ResourcesCustomerClientSchema),
    customerManagerLink: t.Optional(GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema),
    dynamicSearchAdsSearchTermView: t.Optional(
      GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema,
    ),
    genderView: t.Optional(GoogleAdsSearchads360V0ResourcesGenderViewSchema),
    keywordView: t.Optional(GoogleAdsSearchads360V0ResourcesKeywordViewSchema),
    label: t.Optional(GoogleAdsSearchads360V0ResourcesLabelSchema),
    locationView: t.Optional(GoogleAdsSearchads360V0ResourcesLocationViewSchema),
    metrics: t.Optional(GoogleAdsSearchads360V0CommonMetricsSchema),
    productGroupView: t.Optional(GoogleAdsSearchads360V0ResourcesProductGroupViewSchema),
    segments: t.Optional(GoogleAdsSearchads360V0CommonSegmentsSchema),
    userList: t.Optional(GoogleAdsSearchads360V0ResourcesUserListSchema),
    webpageView: t.Optional(GoogleAdsSearchads360V0ResourcesWebpageViewSchema),
  },
  { description: 'A returned row from the query.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      }),
    ),
    query: t.Optional(t.String({ description: 'Required. The query string.' })),
  },
  { description: 'Request message for SearchAds360FieldService.SearchSearchAds360Fields.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema, {
        description: 'The list of fields that matched the query.',
      }),
    ),
    totalResultsCount: t.Optional(
      t.String({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      }),
    ),
  },
  { description: 'Response message for SearchAds360FieldService.SearchSearchAds360Fields.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
      }),
    ),
    query: t.Optional(t.String({ description: 'Required. The query string.' })),
    returnTotalResultsCount: t.Optional(
      t.Boolean({
        description:
          'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
      }),
    ),
    summaryRowSetting: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'NO_SUMMARY_ROW',
          'SUMMARY_ROW_WITH_RESULTS',
          'SUMMARY_ROW_ONLY',
        ],
        {
          description:
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          default: undefined,
        },
      ),
    ),
    validateOnly: t.Optional(
      t.Boolean({ description: 'If true, the request is validated but not executed.' }),
    ),
  },
  { description: 'Request message for SearchAds360Service.Search.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = t.Object(
  {
    customColumnHeaders: t.Optional(
      t.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema, {
        description: 'The headers of the custom columns in the results.',
      }),
    ),
    fieldMask: t.Optional(
      t.String({
        description: 'FieldMask that represents what fields were requested by the user.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema, {
        description: 'The list of rows that matched the query.',
      }),
    ),
    summaryRow: t.Optional(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
    totalResultsCount: t.Optional(
      t.String({
        description: 'Total number of results that match the query ignoring the LIMIT clause.',
      }),
    ),
  },
  { description: 'Response message for SearchAds360Service.Search.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = t.Object(
  {
    batchSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
      }),
    ),
    query: t.Optional(t.String({ description: 'Required. The query string.' })),
    summaryRowSetting: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'UNKNOWN',
          'NO_SUMMARY_ROW',
          'SUMMARY_ROW_WITH_RESULTS',
          'SUMMARY_ROW_ONLY',
        ],
        {
          description:
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Request message for SearchAds360Service.SearchStream.' },
)

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = t.Object(
  {
    customColumnHeaders: t.Optional(
      t.Array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema, {
        description: 'The headers of the custom columns in the results.',
      }),
    ),
    fieldMask: t.Optional(
      t.String({
        description: 'FieldMask that represents what fields were requested by the user.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description: 'The unique id of the request that is used for debugging purposes.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema, {
        description: 'The list of rows that matched the query.',
      }),
    ),
    summaryRow: t.Optional(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
  },
  { description: 'Response message for SearchAds360Service.SearchStream.' },
)
