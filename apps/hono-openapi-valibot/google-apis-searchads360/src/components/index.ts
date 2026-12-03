import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleAdsSearchads360V0CommonAgeRangeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'AGE_RANGE_18_24',
            'AGE_RANGE_25_34',
            'AGE_RANGE_35_44',
            'AGE_RANGE_45_54',
            'AGE_RANGE_55_64',
            'AGE_RANGE_65_UP',
            'AGE_RANGE_UNDETERMINED',
          ]),
          v.description('Type of the age range.'),
        ),
      }),
    ),
    v.description('An age range criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__AgeRangeInfo' }),
)

export type GoogleAdsSearchads360V0CommonAgeRangeInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonAgeRangeInfoSchema
>

export const GoogleAdsSearchads360V0CommonCustomParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('The key matching the parameter tag name.')),
        value: v.pipe(v.string(), v.description('The value to be substituted.')),
      }),
    ),
    v.description(
      'A mapping that can be used by custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__CustomParameter' }),
)

export type GoogleAdsSearchads360V0CommonCustomParameter = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonCustomParameterSchema
>

export const GoogleAdsSearchads360V0CommonDeviceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'MOBILE',
            'TABLET',
            'DESKTOP',
            'CONNECTED_TV',
            'OTHER',
          ]),
          v.description('Type of the device.'),
        ),
      }),
    ),
    v.description('A device criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__DeviceInfo' }),
)

export type GoogleAdsSearchads360V0CommonDeviceInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonDeviceInfoSchema
>

export const GoogleAdsSearchads360V0CommonEnhancedCpcSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'An automated bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely. This bidding strategy is deprecated and cannot be created anymore. Use ManualCpc with enhanced_cpc_enabled set to true for equivalent functionality.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__EnhancedCpc' }),
)

export type GoogleAdsSearchads360V0CommonEnhancedCpc = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonEnhancedCpcSchema
>

export const GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A rule specifying the maximum number of times an ad (or some set of ads) can be shown to a user over a particular time period.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__FrequencyCapEntry' }),
)

export type GoogleAdsSearchads360V0CommonFrequencyCapEntry = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema
>

export const GoogleAdsSearchads360V0CommonGenderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'MALE', 'FEMALE', 'UNDETERMINED']),
          v.description('Type of the gender.'),
        ),
      }),
    ),
    v.description('A gender criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__GenderInfo' }),
)

export type GoogleAdsSearchads360V0CommonGenderInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonGenderInfoSchema
>

export const GoogleAdsSearchads360V0CommonKeywordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchType: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'EXACT', 'PHRASE', 'BROAD']),
          v.description('The match type of the keyword.'),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text of the keyword (at most 80 characters and 10 words).'),
        ),
      }),
    ),
    v.description('A keyword criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__KeywordInfo' }),
)

export type GoogleAdsSearchads360V0CommonKeywordInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonKeywordInfoSchema
>

export const GoogleAdsSearchads360V0CommonLanguageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageConstant: v.pipe(v.string(), v.description('The language constant resource name.')),
      }),
    ),
    v.description('A language criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__LanguageInfo' }),
)

export type GoogleAdsSearchads360V0CommonLanguageInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonLanguageInfoSchema
>

export const GoogleAdsSearchads360V0CommonListingGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'SUBDIVISION', 'UNIT']),
          v.description('Type of the listing group.'),
        ),
      }),
    ),
    v.description('A listing group criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__ListingGroupInfo' }),
)

export type GoogleAdsSearchads360V0CommonListingGroupInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonListingGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedItemSets: v.pipe(
          v.array(v.string()),
          v.description(
            'FeedItemSets whose FeedItems are targeted. If multiple IDs are specified, then all items that appear in at least one set are targeted. This field cannot be used with geo_target_constants. This is optional and can only be set in CREATE operations.',
          ),
        ),
        geoTargetConstants: v.pipe(
          v.array(v.string()),
          v.description(
            'Geo target constant(s) restricting the scope of the geographic area within the feed. Currently only one geo target constant is allowed.',
          ),
        ),
        radius: v.pipe(
          v.string(),
          v.description(
            'Distance in units specifying the radius around targeted locations. This is required and must be set in CREATE operations.',
          ),
        ),
        radiusUnits: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'METERS', 'MILES', 'MILLI_MILES']),
          v.description(
            'Unit of the radius. Miles and meters are supported for geo target constants. Milli miles and meters are supported for feed item sets. This is required and must be set in CREATE operations.',
          ),
        ),
      }),
    ),
    v.description('A radius around a list of locations specified through a feed.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__LocationGroupInfo' }),
)

export type GoogleAdsSearchads360V0CommonLocationGroupInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonLocationGroupInfoSchema
>

export const GoogleAdsSearchads360V0CommonLocationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        geoTargetConstant: v.pipe(
          v.string(),
          v.description('The geo target constant resource name.'),
        ),
      }),
    ),
    v.description('A location criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__LocationInfo' }),
)

export type GoogleAdsSearchads360V0CommonLocationInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonLocationInfoSchema
>

export const GoogleAdsSearchads360V0CommonManualCpaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__ManualCpa' }),
)

export type GoogleAdsSearchads360V0CommonManualCpa = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonManualCpaSchema
>

export const GoogleAdsSearchads360V0CommonManualCpcSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enhancedCpcEnabled: v.pipe(
          v.boolean(),
          v.description('Whether bids are to be enhanced based on conversion optimizer data.'),
        ),
      }),
    ),
    v.description('Manual click-based bidding where user pays per click.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__ManualCpc' }),
)

export type GoogleAdsSearchads360V0CommonManualCpc = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonManualCpcSchema
>

export const GoogleAdsSearchads360V0CommonManualCpmSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Manual impression-based bidding where user pays per thousand impressions.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__ManualCpm' }),
)

export type GoogleAdsSearchads360V0CommonManualCpm = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonManualCpmSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
          ),
        ),
        cpcBidFloorMicros: v.pipe(
          v.string(),
          v.description(
            'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
          ),
        ),
        targetRoas: v.pipe(
          v.number(),
          v.description(
            'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversionValue' }),
)

export type GoogleAdsSearchads360V0CommonMaximizeConversionValue = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema
>

export const GoogleAdsSearchads360V0CommonMaximizeConversionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
          ),
        ),
        cpcBidFloorMicros: v.pipe(
          v.string(),
          v.description(
            'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only.',
          ),
        ),
        targetCpaMicros: v.pipe(
          v.string(),
          v.description(
            "The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
          ),
        ),
      }),
    ),
    v.description(
      'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__MaximizeConversions' }),
)

export type GoogleAdsSearchads360V0CommonMaximizeConversions = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonMaximizeConversionsSchema
>

export const GoogleAdsSearchads360V0CommonMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        absoluteTopImpressionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percent of your ad impressions that are shown as the very first ad above the organic search results.',
          ),
        ),
        allConversions: v.pipe(
          v.number(),
          v.description(
            'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric.',
          ),
        ),
        allConversionsByConversionDate: v.pipe(
          v.number(),
          v.description(
            'The total number of conversions. This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
          ),
        ),
        allConversionsFromClickToCall: v.pipe(
          v.number(),
          v.description(
            'The number of times people clicked the "Call" button to call a store during or after clicking an ad. This number doesn\'t include whether or not calls were connected, or the duration of any calls. This metric applies to feed items only.',
          ),
        ),
        allConversionsFromDirections: v.pipe(
          v.number(),
          v.description(
            'The number of times people clicked a "Get directions" button to navigate to a store after clicking an ad. This metric applies to feed items only.',
          ),
        ),
        allConversionsFromInteractionsRate: v.pipe(
          v.number(),
          v.description(
            'All conversions from interactions (as oppose to view through conversions) divided by the number of ad interactions.',
          ),
        ),
        allConversionsFromInteractionsValuePerInteraction: v.pipe(
          v.number(),
          v.description(
            'The value of all conversions from interactions divided by the total number of interactions.',
          ),
        ),
        allConversionsFromMenu: v.pipe(
          v.number(),
          v.description(
            "The number of times people clicked a link to view a store's menu after clicking an ad. This metric applies to feed items only.",
          ),
        ),
        allConversionsFromOrder: v.pipe(
          v.number(),
          v.description(
            'The number of times people placed an order at a store after clicking an ad. This metric applies to feed items only.',
          ),
        ),
        allConversionsFromOtherEngagement: v.pipe(
          v.number(),
          v.description(
            'The number of other conversions (for example, posting a review or saving a location for a store) that occurred after people clicked an ad. This metric applies to feed items only.',
          ),
        ),
        allConversionsFromStoreVisit: v.pipe(
          v.number(),
          v.description(
            'Estimated number of times people visited a store after clicking an ad. This metric applies to feed items only.',
          ),
        ),
        allConversionsFromStoreWebsite: v.pipe(
          v.number(),
          v.description(
            "The number of times that people were taken to a store's URL after clicking an ad. This metric applies to feed items only.",
          ),
        ),
        allConversionsValue: v.pipe(v.number(), v.description('The value of all conversions.')),
        allConversionsValueByConversionDate: v.pipe(
          v.number(),
          v.description(
            'The value of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
          ),
        ),
        allConversionsValuePerCost: v.pipe(
          v.number(),
          v.description(
            'The value of all conversions divided by the total cost of ad interactions (such as clicks for text ads or views for video ads).',
          ),
        ),
        averageCost: v.pipe(
          v.number(),
          v.description(
            'The average amount you pay per interaction. This amount is the total cost of your ads divided by the total number of interactions.',
          ),
        ),
        averageCpc: v.pipe(
          v.number(),
          v.description(
            'The total cost of all clicks divided by the total number of clicks received.',
          ),
        ),
        averageCpm: v.pipe(
          v.number(),
          v.description('Average cost-per-thousand impressions (CPM).'),
        ),
        clicks: v.pipe(v.string(), v.description('The number of clicks.')),
        clientAccountConversions: v.pipe(
          v.number(),
          v.description(
            'The number of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
          ),
        ),
        clientAccountConversionsValue: v.pipe(
          v.number(),
          v.description(
            'The value of client account conversions. This only includes conversion actions which include_in_client_account_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
          ),
        ),
        clientAccountViewThroughConversions: v.pipe(
          v.string(),
          v.description(
            'The total number of view-through conversions. These happen when a customer sees an image or rich media ad, then later completes a conversion on your site without interacting with (for example, clicking on) another ad.',
          ),
        ),
        contentBudgetLostImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The estimated percent of times that your ad was eligible to show on the Display Network but didn't because your budget was too low. Note: Content budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        contentImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The impressions you've received on the Display Network divided by the estimated number of impressions you were eligible to receive. Note: Content impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        contentRankLostImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The estimated percentage of impressions on the Display Network that your ads didn't receive due to poor Ad Rank. Note: Content rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        conversions: v.pipe(
          v.number(),
          v.description(
            'The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
          ),
        ),
        conversionsByConversionDate: v.pipe(
          v.number(),
          v.description(
            'The sum of conversions by conversion date for biddable conversion types. Can be fractional due to attribution modeling. When this column is selected with date, the values in date column means the conversion date.',
          ),
        ),
        conversionsFromInteractionsRate: v.pipe(
          v.number(),
          v.description(
            'Average biddable conversions (from interaction) per conversion eligible interaction. Shows how often, on average, an ad interaction leads to a biddable conversion.',
          ),
        ),
        conversionsFromInteractionsValuePerInteraction: v.pipe(
          v.number(),
          v.description(
            'The value of conversions from interactions divided by the number of ad interactions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
          ),
        ),
        conversionsValue: v.pipe(
          v.number(),
          v.description(
            'The sum of conversion values for the conversions included in the "conversions" field. This metric is useful only if you entered a value for your conversion actions.',
          ),
        ),
        conversionsValueByConversionDate: v.pipe(
          v.number(),
          v.description(
            'The sum of biddable conversions value by conversion date. When this column is selected with date, the values in date column means the conversion date.',
          ),
        ),
        conversionsValuePerCost: v.pipe(
          v.number(),
          v.description(
            'The value of biddable conversion divided by the total cost of conversion eligible interactions.',
          ),
        ),
        costMicros: v.pipe(
          v.string(),
          v.description(
            'The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period.',
          ),
        ),
        costPerAllConversions: v.pipe(
          v.number(),
          v.description('The cost of ad interactions divided by all conversions.'),
        ),
        costPerConversion: v.pipe(
          v.number(),
          v.description('Average conversion eligible cost per biddable conversion.'),
        ),
        costPerCurrentModelAttributedConversion: v.pipe(
          v.number(),
          v.description(
            'The cost of ad interactions divided by current model attributed conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions.',
          ),
        ),
        crossDeviceConversions: v.pipe(
          v.number(),
          v.description(
            'Conversions from when a customer clicks on an ad on one device, then converts on a different device or browser. Cross-device conversions are already included in all_conversions.',
          ),
        ),
        crossDeviceConversionsValue: v.pipe(
          v.number(),
          v.description('The sum of the value of cross-device conversions.'),
        ),
        ctr: v.pipe(
          v.number(),
          v.description(
            'The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions).',
          ),
        ),
        historicalCreativeQualityScore: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE']),
          v.description('The creative historical quality score.'),
        ),
        historicalLandingPageQualityScore: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE']),
          v.description('The quality of historical landing page experience.'),
        ),
        historicalQualityScore: v.pipe(v.string(), v.description('The historical quality score.')),
        historicalSearchPredictedCtr: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'BELOW_AVERAGE', 'AVERAGE', 'ABOVE_AVERAGE']),
          v.description('The historical search predicted click through rate (CTR).'),
        ),
        impressions: v.pipe(
          v.string(),
          v.description(
            'Count of how often your ad has appeared on a search results page or website on the Google Network.',
          ),
        ),
        interactionEventTypes: v.pipe(
          v.array(
            v.picklist(['UNSPECIFIED', 'UNKNOWN', 'CLICK', 'ENGAGEMENT', 'VIDEO_VIEW', 'NONE']),
          ),
          v.description('The types of payable and free interactions.'),
        ),
        interactionRate: v.pipe(
          v.number(),
          v.description(
            'How often people interact with your ad after it is shown to them. This is the number of interactions divided by the number of times your ad is shown.',
          ),
        ),
        interactions: v.pipe(
          v.string(),
          v.description(
            'The number of interactions. An interaction is the main user action associated with an ad format-clicks for text and shopping ads, views for video ads, and so on.',
          ),
        ),
        invalidClickRate: v.pipe(
          v.number(),
          v.description(
            'The percentage of clicks filtered out of your total number of clicks (filtered + non-filtered clicks) during the reporting period.',
          ),
        ),
        invalidClicks: v.pipe(
          v.string(),
          v.description(
            "Number of clicks Google considers illegitimate and doesn't charge you for.",
          ),
        ),
        mobileFriendlyClicksPercentage: v.pipe(
          v.number(),
          v.description('The percentage of mobile clicks that go to a mobile-friendly page.'),
        ),
        searchAbsoluteTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The percentage of the customer's Shopping or Search ad impressions that are shown in the most prominent Shopping position. See https://support.google.com/sa360/answer/9566729 for details. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        searchBudgetLostAbsoluteTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The number estimating how often your ad wasn't the very first ad above the organic search results due to a low budget. Note: Search budget lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchBudgetLostImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The estimated percent of times that your ad was eligible to show on the Search Network but didn't because your budget was too low. Note: Search budget lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchBudgetLostTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The number estimating how often your ad didn't show anywhere above the organic search results due to a low budget. Note: Search budget lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchClickShare: v.pipe(
          v.number(),
          v.description(
            "The number of clicks you've received on the Search Network divided by the estimated number of clicks you were eligible to receive. Note: Search click share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        searchExactMatchImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The impressions you've received divided by the estimated number of impressions you were eligible to receive on the Search Network for search terms that matched your keywords exactly (or were close variants of your keyword), regardless of your keyword match types. Note: Search exact match impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        searchImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The impressions you've received on the Search Network divided by the estimated number of impressions you were eligible to receive. Note: Search impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        searchRankLostAbsoluteTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The number estimating how often your ad wasn't the very first ad above the organic search results due to poor Ad Rank. Note: Search rank lost absolute top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchRankLostImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The estimated percentage of impressions on the Search Network that your ads didn't receive due to poor Ad Rank. Note: Search rank lost impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchRankLostTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The number estimating how often your ad didn't show anywhere above the organic search results due to poor Ad Rank. Note: Search rank lost top impression share is reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001.",
          ),
        ),
        searchTopImpressionShare: v.pipe(
          v.number(),
          v.description(
            "The impressions you've received in the top location (anywhere above the organic search results) compared to the estimated number of impressions you were eligible to receive in the top location. Note: Search top impression share is reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999.",
          ),
        ),
        topImpressionPercentage: v.pipe(
          v.number(),
          v.description(
            'The percent of your ad impressions that are shown anywhere above the organic search results.',
          ),
        ),
        valuePerAllConversions: v.pipe(
          v.number(),
          v.description('The value of all conversions divided by the number of all conversions.'),
        ),
        valuePerAllConversionsByConversionDate: v.pipe(
          v.number(),
          v.description(
            'The value of all conversions divided by the number of all conversions. When this column is selected with date, the values in date column means the conversion date. Details for the by_conversion_date columns are available at https://support.google.com/sa360/answer/9250611.',
          ),
        ),
        valuePerConversion: v.pipe(
          v.number(),
          v.description(
            'The value of biddable conversion divided by the number of biddable conversions. Shows how much, on average, each of the biddable conversions is worth.',
          ),
        ),
        valuePerConversionsByConversionDate: v.pipe(
          v.number(),
          v.description(
            'Biddable conversions value by conversion date divided by biddable conversions by conversion date. Shows how much, on average, each of the biddable conversions is worth (by conversion date). When this column is selected with date, the values in date column means the conversion date.',
          ),
        ),
        visits: v.pipe(
          v.number(),
          v.description(
            "Clicks that Search Ads 360 has successfully recorded and forwarded to an advertiser's landing page.",
          ),
        ),
      }),
    ),
    v.description('Metrics data.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__Metrics' }),
)

export type GoogleAdsSearchads360V0CommonMetrics = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonMetricsSchema
>

export const GoogleAdsSearchads360V0CommonPercentCpcSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bid_ceiling undefined.',
          ),
        ),
        enhancedCpcEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpc_bid_ceiling_micros, but the average bid amount for a campaign should not.',
          ),
        ),
      }),
    ),
    v.description(
      'A bidding strategy where bids are a fraction of the advertised price for some good or service.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__PercentCpc' }),
)

export type GoogleAdsSearchads360V0CommonPercentCpc = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonPercentCpcSchema
>

export const GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        optIn: v.pipe(
          v.boolean(),
          v.description('Whether the campaign is opted in to real-time bidding.'),
        ),
      }),
    ),
    v.description(
      'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__RealTimeBiddingSetting' }),
)

export type GoogleAdsSearchads360V0CommonRealTimeBiddingSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema
>

export const GoogleAdsSearchads360V0CommonSegmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversionAction: v.pipe(
          v.string(),
          v.description('Resource name of the conversion action.'),
        ),
        conversionActionCategory: v.pipe(
          v.picklist([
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
          ]),
          v.description('Conversion action category.'),
        ),
        conversionActionName: v.pipe(v.string(), v.description('Conversion action name.')),
        date: v.pipe(
          v.string(),
          v.description('Date to which metrics apply. yyyy-MM-dd format, for example, 2018-04-17.'),
        ),
        dayOfWeek: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
          v.description('Day of the week, for example, MONDAY.'),
        ),
        device: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'MOBILE',
            'TABLET',
            'DESKTOP',
            'CONNECTED_TV',
            'OTHER',
          ]),
          v.description('Device to which metrics apply.'),
        ),
        month: v.pipe(
          v.string(),
          v.description(
            'Month as represented by the date of the first day of a month. Formatted as yyyy-MM-dd.',
          ),
        ),
        quarter: v.pipe(
          v.string(),
          v.description(
            'Quarter as represented by the date of the first day of a quarter. Uses the calendar year for quarters, for example, the second quarter of 2018 starts on 2018-04-01. Formatted as yyyy-MM-dd.',
          ),
        ),
        week: v.pipe(
          v.string(),
          v.description(
            'Week as defined as Monday through Sunday, and represented by the date of Monday. Formatted as yyyy-MM-dd.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Year, formatted as yyyy.'),
        ),
      }),
    ),
    v.description('Segment only fields.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__Segments' }),
)

export type GoogleAdsSearchads360V0CommonSegments = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonSegmentsSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
          ),
        ),
        cpcBidFloorMicros: v.pipe(
          v.string(),
          v.description(
            'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
          ),
        ),
        targetCpaMicros: v.pipe(
          v.string(),
          v.description(
            'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bid strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetCpa' }),
)

export type GoogleAdsSearchads360V0CommonTargetCpa = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetCpaSchema
>

export const GoogleAdsSearchads360V0CommonTargetCpmSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Target CPM (cost per thousand impressions) is an automated bidding strategy that sets bids to optimize performance given the target CPM you set.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetCpm' }),
)

export type GoogleAdsSearchads360V0CommonTargetCpm = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetCpmSchema
>

export const GoogleAdsSearchads360V0CommonTargetImpressionShareSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
          ),
        ),
        location: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'ANYWHERE_ON_PAGE',
            'TOP_OF_PAGE',
            'ABSOLUTE_TOP_OF_PAGE',
          ]),
          v.description('The targeted location on the search results page.'),
        ),
        locationFractionMicros: v.pipe(
          v.string(),
          v.description(
            'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bidding strategy that sets bids so that a certain percentage of search ads are shown at the top of the first page (or other targeted location).',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetImpressionShare' }),
)

export type GoogleAdsSearchads360V0CommonTargetImpressionShare = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetImpressionShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetOutrankShareSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This strategy is deprecated.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetOutrankShare' }),
)

export type GoogleAdsSearchads360V0CommonTargetOutrankShare = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetOutrankShareSchema
>

export const GoogleAdsSearchads360V0CommonTargetRestrictionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bidOnly: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to restrict your ads to show only for the criteria you have selected for this targeting_dimension, or to target all values for this targeting_dimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
          ),
        ),
        targetingDimension: v.pipe(
          v.picklist([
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
          ]),
          v.description('The targeting dimension that these settings apply to.'),
        ),
      }),
    ),
    v.description('The list of per-targeting-dimension targeting settings.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetRestriction' }),
)

export type GoogleAdsSearchads360V0CommonTargetRestriction = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetRestrictionSchema
>

export const GoogleAdsSearchads360V0CommonTargetRoasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
          ),
        ),
        cpcBidFloorMicros: v.pipe(
          v.string(),
          v.description(
            'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
          ),
        ),
        targetRoas: v.pipe(
          v.number(),
          v.description(
            'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bidding strategy that helps you maximize revenue while averaging a specific target return on ad spend (ROAS).',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetRoas' }),
)

export type GoogleAdsSearchads360V0CommonTargetRoas = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetRoasSchema
>

export const GoogleAdsSearchads360V0CommonTargetSpendSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpcBidCeilingMicros: v.pipe(
          v.string(),
          v.description(
            'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
          ),
        ),
        targetSpendMicros: v.pipe(
          v.string(),
          v.description(
            'The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details.',
          ),
        ),
      }),
    ),
    v.description(
      'An automated bid strategy that sets your bids to help get as many clicks as possible within your budget.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetSpend' }),
)

export type GoogleAdsSearchads360V0CommonTargetSpend = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetSpendSchema
>

export const GoogleAdsSearchads360V0CommonTargetingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        targetRestrictions: v.pipe(
          v.array(GoogleAdsSearchads360V0CommonTargetRestrictionSchema),
          v.description(
            'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings for the targeting-related features, at the campaign and ad group levels. For more details about the targeting setting, visit https://support.google.com/google-ads/answer/7365594',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TargetingSetting' }),
)

export type GoogleAdsSearchads360V0CommonTargetingSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTargetingSettingSchema
>

export const GoogleAdsSearchads360V0CommonTextLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backgroundColor: v.pipe(
          v.string(),
          v.description(
            "Background color of the label in RGB format. This string must match the regular expression '^\\#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$'. Note: The background color may not be visible for manager accounts.",
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'A short description of the label. The length must be no more than 200 characters.',
          ),
        ),
      }),
    ),
    v.description('A type of label displaying text on a colored background.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__TextLabel' }),
)

export type GoogleAdsSearchads360V0CommonTextLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonTextLabelSchema
>

export const GoogleAdsSearchads360V0CommonUserListInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ userList: v.pipe(v.string(), v.description('The User List resource name.')) }),
    ),
    v.description(
      'A User List criterion. Represents a user list that is defined by the advertiser to be targeted.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__UserListInfo' }),
)

export type GoogleAdsSearchads360V0CommonUserListInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonUserListInfoSchema
>

export const GoogleAdsSearchads360V0CommonValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanValue: v.pipe(v.boolean(), v.description('A boolean.')),
        doubleValue: v.pipe(v.number(), v.description('A double.')),
        floatValue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('A float.'),
        ),
        int64Value: v.pipe(v.string(), v.description('An int64.')),
        stringValue: v.pipe(v.string(), v.description('A string.')),
      }),
    ),
    v.description('A generic data container.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__Value' }),
)

export type GoogleAdsSearchads360V0CommonValue = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonValueSchema
>

export const GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        argument: v.pipe(v.string(), v.description('Argument of webpage targeting condition.')),
        operand: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'URL',
            'CATEGORY',
            'PAGE_TITLE',
            'PAGE_CONTENT',
            'CUSTOM_LABEL',
          ]),
          v.description('Operand of webpage targeting condition.'),
        ),
        operator: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'EQUALS', 'CONTAINS']),
          v.description('Operator of webpage targeting condition.'),
        ),
      }),
    ),
    v.description("Logical expression for targeting webpages of an advertiser's website."),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__WebpageConditionInfo' }),
)

export type GoogleAdsSearchads360V0CommonWebpageConditionInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema
>

export const GoogleAdsSearchads360V0CommonWebpageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditions: v.pipe(
          v.array(GoogleAdsSearchads360V0CommonWebpageConditionInfoSchema),
          v.description(
            "Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
          ),
        ),
        coveragePercentage: v.pipe(
          v.number(),
          v.description(
            'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
          ),
        ),
        criterionName: v.pipe(
          v.string(),
          v.description(
            'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
          ),
        ),
      }),
    ),
    v.description("Represents a criterion for targeting webpages of an advertiser's website."),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Common__WebpageInfo' }),
)

export type GoogleAdsSearchads360V0CommonWebpageInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0CommonWebpageInfoSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldName: v.pipe(v.string(), v.description('The name of a field or a oneof')),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('If field_name is a repeated field, this is the element that failed'),
        ),
      }),
    ),
    v.description('A part of a field path.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors_ErrorLocation_FieldPathElement' }),
)

export type GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElement = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorCodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authenticationError: v.pipe(
          v.picklist([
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
          ]),
          v.description('Indicates failure to properly authenticate user.'),
        ),
        authorizationError: v.pipe(
          v.picklist([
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
          ]),
          v.description('An error encountered when trying to authorize a user.'),
        ),
        dateError: v.pipe(
          v.picklist([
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
          ]),
          v.description('The reasons for the date error'),
        ),
        dateRangeError: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'INVALID_DATE',
            'START_DATE_AFTER_END_DATE',
            'CANNOT_SET_DATE_TO_PAST',
            'AFTER_MAXIMUM_ALLOWABLE_DATE',
            'CANNOT_MODIFY_START_DATE_IF_ALREADY_STARTED',
          ]),
          v.description('The reasons for the date range error'),
        ),
        distinctError: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'DUPLICATE_ELEMENT', 'DUPLICATE_TYPE']),
          v.description('The reasons for the distinct error'),
        ),
        headerError: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'INVALID_USER_SELECTED_CUSTOMER_ID',
            'INVALID_LOGIN_CUSTOMER_ID',
          ]),
          v.description('The reasons for the header error.'),
        ),
        internalError: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'INTERNAL_ERROR',
            'ERROR_CODE_NOT_PUBLISHED',
            'TRANSIENT_ERROR',
            'DEADLINE_EXCEEDED',
          ]),
          v.description('An unexpected server-side error.'),
        ),
        queryError: v.pipe(
          v.picklist([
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
          ]),
          v.description('An error with the query'),
        ),
        quotaError: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'RESOURCE_EXHAUSTED',
            'RESOURCE_TEMPORARILY_EXHAUSTED',
          ]),
          v.description('An error with the amonut of quota remaining.'),
        ),
        requestError: v.pipe(
          v.picklist([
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
          ]),
          v.description('An error caused by the request'),
        ),
        sizeLimitError: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'REQUEST_SIZE_LIMIT_EXCEEDED',
            'RESPONSE_SIZE_LIMIT_EXCEEDED',
          ]),
          v.description('The reasons for the size limit error'),
        ),
      }),
    ),
    v.description('The error reason represented by type and enum.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__ErrorCode' }),
)

export type GoogleAdsSearchads360V0ErrorsErrorCode = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsErrorCodeSchema
>

export const GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rateName: v.pipe(
          v.string(),
          v.description(
            'The high level description of the quota bucket. Examples are "Get requests for standard access" or "Requests per account".',
          ),
        ),
        rateScope: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ACCOUNT', 'DEVELOPER']),
          v.description('The rate scope of the quota limit.'),
        ),
        retryDelay: v.pipe(
          v.string(),
          v.description('Backoff period that customers should wait before sending next request.'),
        ),
      }),
    ),
    v.description('Additional quota error details when there is QuotaError.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__QuotaErrorDetails' }),
)

export type GoogleAdsSearchads360V0ErrorsQuotaErrorDetails = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quotaErrorDetails: v.pipe(
          GoogleAdsSearchads360V0ErrorsQuotaErrorDetailsSchema,
          v.description(
            'Details on the quota error, including the scope (account or developer), the rate bucket name and the retry delay.',
          ),
        ),
        unpublishedErrorCode: v.pipe(
          v.string(),
          v.description(
            "The error code that should have been returned, but wasn't. This is used when the error code is not published in the client specified version.",
          ),
        ),
      }),
    ),
    v.description('Additional error details.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__ErrorDetails' }),
)

export type GoogleAdsSearchads360V0ErrorsErrorDetails = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsErrorDetailsSchema
>

export const GoogleAdsSearchads360V0ErrorsErrorLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldPathElements: v.pipe(
          v.array(GoogleAdsSearchads360V0ErrorsErrorLocationFieldPathElementSchema),
          v.description('A field path that indicates which field was invalid in the request.'),
        ),
      }),
    ),
    v.description('Describes the part of the request proto that caused the error.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__ErrorLocation' }),
)

export type GoogleAdsSearchads360V0ErrorsErrorLocation = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsErrorLocationSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.pipe(
          GoogleAdsSearchads360V0ErrorsErrorDetailsSchema,
          v.description(
            'Additional error details, which are returned by certain error codes. Most error codes do not include details.',
          ),
        ),
        errorCode: v.pipe(
          GoogleAdsSearchads360V0ErrorsErrorCodeSchema,
          v.description('An enum value that indicates which error occurred.'),
        ),
        location: v.pipe(
          GoogleAdsSearchads360V0ErrorsErrorLocationSchema,
          v.description('Describes the part of the request proto that caused the error.'),
        ),
        message: v.pipe(v.string(), v.description('A human-readable description of the error.')),
        trigger: v.pipe(
          GoogleAdsSearchads360V0CommonValueSchema,
          v.description('The value that triggered the error.'),
        ),
      }),
    ),
    v.description('SearchAds360-specific error.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Error' }),
)

export type GoogleAdsSearchads360V0ErrorsSearchAds360Error = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema
>

export const GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(GoogleAdsSearchads360V0ErrorsSearchAds360ErrorSchema),
          v.description('The list of errors that occurred.'),
        ),
        requestId: v.pipe(
          v.string(),
          v.description('The unique ID of the request that is used for debugging purposes.'),
        ),
      }),
    ),
    v.description(
      "Describes how a Search Ads 360 API call failed. It's returned inside google.rpc.Status.details when a call fails.",
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Errors__SearchAds360Failure' }),
)

export type GoogleAdsSearchads360V0ErrorsSearchAds360Failure = v.InferOutput<
  typeof GoogleAdsSearchads360V0ErrorsSearchAds360FailureSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        qualityScore: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A container for ad group criterion quality information.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_AdGroupCriterion_QualityInfo' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfo = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domainName: v.pipe(
          v.string(),
          v.description(
            'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. The language code specifying the language of the domain, for example, "en".',
          ),
        ),
        useSuppliedUrlsOnly: v.pipe(
          v.boolean(),
          v.description('Whether the campaign uses advertiser supplied URLs exclusively.'),
        ),
      }),
    ),
    v.description('The setting for controlling Dynamic Search Ads (DSA).'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_DynamicSearchAdsSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        negativeGeoTargetType: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'PRESENCE_OR_INTEREST', 'PRESENCE']),
          v.description('The setting used for negative geotargeting in this particular campaign.'),
        ),
        positiveGeoTargetType: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'PRESENCE_OR_INTEREST',
            'SEARCH_INTEREST',
            'PRESENCE',
          ]),
          v.description('The setting used for positive geotargeting in this particular campaign.'),
        ),
      }),
    ),
    v.description('Represents a collection of settings related to ads geotargeting.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_GeoTargetTypeSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        targetContentNetwork: v.pipe(
          v.boolean(),
          v.description(
            'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
          ),
        ),
        targetGoogleSearch: v.pipe(
          v.boolean(),
          v.description('Whether ads will be served with google.com search results.'),
        ),
        targetPartnerSearchNetwork: v.pipe(
          v.boolean(),
          v.description(
            'Whether ads will be served on the Google Partner Network. This is available only to some select Google partner accounts.',
          ),
        ),
        targetSearchNetwork: v.pipe(
          v.boolean(),
          v.description(
            'Whether ads will be served on partner sites in the Google Search Network (requires `target_google_search` to also be `true`).',
          ),
        ),
      }),
    ),
    v.description('The network settings for the campaign.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_NetworkSettings' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignNetworkSettings = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        optimizationGoalTypes: v.pipe(
          v.array(
            v.picklist([
              'UNSPECIFIED',
              'UNKNOWN',
              'CALL_CLICKS',
              'DRIVING_DIRECTIONS',
              'APP_PRE_REGISTRATION',
            ]),
          ),
          v.description('The list of optimization goal types.'),
        ),
      }),
    ),
    v.description(
      'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_OptimizationGoalSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversionActions: v.pipe(
          v.array(v.string()),
          v.description('The selected set of conversion actions for optimizing this campaign.'),
        ),
      }),
    ),
    v.description(
      'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_SelectiveOptimization' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimization = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        campaignPriority: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive. This field is optional for Smart Shopping campaigns, but must be equal to 3 if set.',
          ),
        ),
        enableLocal: v.pipe(v.boolean(), v.description('Whether to include local products.')),
        feedLabel: v.pipe(
          v.string(),
          v.description(
            "Feed label of products to include in the campaign. Only one of feed_label or sales_country can be set. If used instead of sales_country, the feed_label field accepts country codes in the same format for example: 'XX'. Otherwise can be any string used for feed label in Google Merchant Center.",
          ),
        ),
        merchantId: v.pipe(
          v.string(),
          v.description(
            'Immutable. ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
          ),
        ),
        salesCountry: v.pipe(
          v.string(),
          v.description('Sales country of products to include in the campaign. '),
        ),
        useVehicleInventory: v.pipe(
          v.boolean(),
          v.description('Immutable. Whether to target Vehicle Listing inventory.'),
        ),
      }),
    ),
    v.description(
      'The setting for Shopping campaigns. Defines the universe of products that can be advertised by the campaign, and how this campaign interacts with other Shopping campaigns.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_ShoppingSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignShoppingSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trackingUrl: v.pipe(
          v.string(),
          v.description('Output only. The url used for dynamic tracking.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Campaign-level settings for tracking information.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_Campaign_TrackingSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignTrackingSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          attributionModel: v.pipe(
            v.picklist([
              'UNSPECIFIED',
              'UNKNOWN',
              'EXTERNAL',
              'GOOGLE_ADS_LAST_CLICK',
              'GOOGLE_SEARCH_ATTRIBUTION_FIRST_CLICK',
              'GOOGLE_SEARCH_ATTRIBUTION_LINEAR',
              'GOOGLE_SEARCH_ATTRIBUTION_TIME_DECAY',
              'GOOGLE_SEARCH_ATTRIBUTION_POSITION_BASED',
              'GOOGLE_SEARCH_ATTRIBUTION_DATA_DRIVEN',
            ]),
            v.description('The attribution model type of this conversion action.'),
          ),
          dataDrivenModelStatus: v.pipe(
            v.picklist([
              'UNSPECIFIED',
              'UNKNOWN',
              'AVAILABLE',
              'STALE',
              'EXPIRED',
              'NEVER_GENERATED',
            ]),
            v.description(
              'Output only. The status of the data-driven attribution model for the conversion action.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.description("Settings related to this conversion action's attribution model."),
    ),
    v.metadata({
      ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_AttributionModelSettings',
    }),
  )

export type GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettings =
  v.InferOutput<
    typeof GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema
  >

export const GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityGroupTag: v.pipe(
          v.string(),
          v.description(
            'Output only. String used to identify a Floodlight activity group when reporting conversions.',
          ),
          v.metadata({ readOnly: true }),
        ),
        activityId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the Floodlight activity in DoubleClick Campaign Manager (DCM).',
          ),
          v.metadata({ readOnly: true }),
        ),
        activityTag: v.pipe(
          v.string(),
          v.description(
            'Output only. String used to identify a Floodlight activity when reporting conversions.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Settings related to a Floodlight conversion action.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_FloodlightSettings' }),
)

export type GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettings = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alwaysUseDefaultValue: v.pipe(
          v.boolean(),
          v.description(
            'Controls whether the default value and default currency code are used in place of the value and currency code specified in conversion events for this conversion action.',
          ),
        ),
        defaultCurrencyCode: v.pipe(
          v.string(),
          v.description(
            'The currency code to use when conversion events for this conversion action are sent with an invalid or missing currency code, or when this conversion action is configured to always use the default value.',
          ),
        ),
        defaultValue: v.pipe(
          v.number(),
          v.description(
            'The value to use when conversion events for this conversion action are sent with an invalid, disallowed or missing value, or when this conversion action is configured to always use the default value.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings related to the value for conversion events associated with this conversion action.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources_ConversionAction_ValueSettings' }),
)

export type GoogleAdsSearchads360V0ResourcesConversionActionValueSettings = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema
>

export const GoogleAdsSearchads360V0ResourcesAdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayUrl: v.pipe(
          v.string(),
          v.description('The URL that appears in the ad description for some ad formats.'),
        ),
        finalUrls: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of possible final URLs after all cross-domain redirects for the ad.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the ad.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The name of the ad. This is only used to be able to identify the ad. It does not need to be unique and does not affect the served ad. The name field is currently only supported for DisplayUploadAd, ImageAd, ShoppingComparisonListingAd and VideoAd.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad. Ad resource names have the form: `customers/{customer_id}/ads/{ad_id}`',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. The type of ad.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An ad.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__Ad' }),
)

export type GoogleAdsSearchads360V0ResourcesAd = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adRotationMode: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'OPTIMIZE', 'ROTATE_FOREVER']),
          v.description('The ad rotation mode of the ad group.'),
        ),
        cpcBidMicros: v.pipe(v.string(), v.description('The maximum CPC (cost-per-click) bid.')),
        creationTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this ad_group was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endDate: v.pipe(
          v.string(),
          v.description(
            "Output only. Date when the ad group ends serving ads. By default, the ad group ends on the ad group's end date. If this field is set, then the ad group ends at the end of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
          ),
          v.metadata({ readOnly: true }),
        ),
        engineId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the ad group in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group.id" instead.',
          ),
          v.metadata({ readOnly: true }),
        ),
        engineStatus: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. The Engine Status for ad group.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the ad group.'),
          v.metadata({ readOnly: true }),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Output only. The resource names of labels attached to this ad group.'),
          v.metadata({ readOnly: true }),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The language of the ads and keywords in an ad group. This field is only available for Microsoft Advertising accounts. More details: https://docs.microsoft.com/en-us/advertising/guides/ad-languages?view=bingads-13#adlanguage',
          ),
          v.metadata({ readOnly: true }),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this ad group was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customer_id}/adGroups/{ad_group_id}`',
          ),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            "Output only. Date when this ad group starts serving ads. By default, the ad group starts now or the ad group's start date, whichever is later. If this field is set, then the ad group starts at the beginning of the specified date in the customer's time zone. This field is only available for Microsoft Advertising and Facebook gateway accounts. Format: YYYY-MM-DD Example: 2019-03-14",
          ),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']),
          v.description('The status of the ad group.'),
        ),
        targetingSetting: v.pipe(
          GoogleAdsSearchads360V0CommonTargetingSettingSchema,
          v.description('Setting for targeting related features.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Immutable. The type of the ad group.'),
        ),
      }),
    ),
    v.description('An ad group.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroup' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroup = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ad: v.pipe(GoogleAdsSearchads360V0ResourcesAdSchema, v.description('Immutable. The ad.')),
        creationTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this ad_group_ad was created. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        engineId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the ad in the external engine account. This field is for SearchAds 360 account only, for example, Yahoo Japan, Microsoft, Baidu etc. For non-SearchAds 360 entity, use "ad_group_ad.ad.id" instead.',
          ),
          v.metadata({ readOnly: true }),
        ),
        engineStatus: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Additional status of the ad in the external engine account. Possible statuses (depending on the type of external account) include active, eligible, pending review, etc.',
          ),
          v.metadata({ readOnly: true }),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Output only. The resource names of labels attached to this ad group ad.'),
          v.metadata({ readOnly: true }),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this ad group ad was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad. Ad group ad resource names have the form: `customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']),
          v.description('The status of the ad.'),
        ),
      }),
    ),
    v.description('An ad group ad.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAd' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAd = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adGroupAd: v.pipe(
          v.string(),
          v.description('Immutable. The ad group ad to which the label is attached.'),
        ),
        label: v.pipe(
          v.string(),
          v.description('Immutable. The label assigned to the ad group ad.'),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group ad label. Ad group ad label resource names have the form: `customers/{customer_id}/adGroupAdLabels/{ad_group_id}~{ad_id}~{label_id}`',
          ),
        ),
      }),
    ),
    v.description('A relationship between an ad group ad and a label.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAdLabel' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAdLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the ad group audience view. Ad group audience view resource names have the form: `customers/{customer_id}/adGroupAudienceViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An ad group audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated at the audience level.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupAudienceView' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupAudienceView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bidModifier: v.pipe(
          v.number(),
          v.description(
            'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. The range is 1.0 - 6.0 for PreferredContent. Use 0 to opt out of a Device type.',
          ),
        ),
        device: v.pipe(
          GoogleAdsSearchads360V0CommonDeviceInfoSchema,
          v.description('Immutable. A device criterion.'),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group bid modifier. Ad group bid modifier resource names have the form: `customers/{customer_id}/adGroupBidModifiers/{ad_group_id}~{criterion_id}`',
          ),
        ),
      }),
    ),
    v.description('Represents an ad group bid modifier.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupBidModifier' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupBidModifier = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adGroup: v.pipe(
          v.string(),
          v.description('Immutable. The ad group to which the criterion belongs.'),
        ),
        ageRange: v.pipe(
          GoogleAdsSearchads360V0CommonAgeRangeInfoSchema,
          v.description('Immutable. Age range.'),
        ),
        bidModifier: v.pipe(
          v.number(),
          v.description(
            'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
          ),
        ),
        cpcBidMicros: v.pipe(v.string(), v.description('The CPC (cost-per-click) bid.')),
        creationTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this ad group criterion was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        criterionId: v.pipe(
          v.string(),
          v.description('Output only. The ID of the criterion.'),
          v.metadata({ readOnly: true }),
        ),
        effectiveCpcBidMicros: v.pipe(
          v.string(),
          v.description('Output only. The effective CPC (cost-per-click) bid.'),
          v.metadata({ readOnly: true }),
        ),
        engineId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the ad group criterion in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "ad_group_criterion.criterion_id" instead.',
          ),
          v.metadata({ readOnly: true }),
        ),
        engineStatus: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. The Engine Status for ad group criterion.'),
          v.metadata({ readOnly: true }),
        ),
        finalUrlSuffix: v.pipe(
          v.string(),
          v.description('URL template for appending params to final URL.'),
        ),
        finalUrls: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of possible final URLs after all cross-domain redirects for the ad.',
          ),
        ),
        gender: v.pipe(
          GoogleAdsSearchads360V0CommonGenderInfoSchema,
          v.description('Immutable. Gender.'),
        ),
        keyword: v.pipe(
          GoogleAdsSearchads360V0CommonKeywordInfoSchema,
          v.description('Immutable. Keyword.'),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The resource names of labels attached to this ad group criterion.',
          ),
          v.metadata({ readOnly: true }),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this ad group criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        listingGroup: v.pipe(
          GoogleAdsSearchads360V0CommonListingGroupInfoSchema,
          v.description('Immutable. Listing group.'),
        ),
        location: v.pipe(
          GoogleAdsSearchads360V0CommonLocationInfoSchema,
          v.description('Immutable. Location.'),
        ),
        negative: v.pipe(
          v.boolean(),
          v.description(
            'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
          ),
        ),
        qualityInfo: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupCriterionQualityInfoSchema,
          v.description('Output only. Information regarding the quality of the criterion.'),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customer_id}/adGroupCriteria/{ad_group_id}~{criterion_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']),
          v.description(
            'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
          ),
        ),
        trackingUrlTemplate: v.pipe(
          v.string(),
          v.description('The URL template for constructing a tracking URL.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. The type of the criterion.'),
          v.metadata({ readOnly: true }),
        ),
        userList: v.pipe(
          GoogleAdsSearchads360V0CommonUserListInfoSchema,
          v.description(
            'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
          ),
        ),
        webpage: v.pipe(
          GoogleAdsSearchads360V0CommonWebpageInfoSchema,
          v.description('Immutable. Webpage'),
        ),
      }),
    ),
    v.description('An ad group criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterion' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterion = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adGroupCriterion: v.pipe(
          v.string(),
          v.description('Immutable. The ad group criterion to which the label is attached.'),
        ),
        label: v.pipe(
          v.string(),
          v.description('Immutable. The label assigned to the ad group criterion.'),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group criterion label. Ad group criterion label resource names have the form: `customers/{customer_id}/adGroupCriterionLabels/{ad_group_id}~{criterion_id}~{label_id}`',
          ),
        ),
      }),
    ),
    v.description('A relationship between an ad group criterion and a label.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupCriterionLabel' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adGroup: v.pipe(
          v.string(),
          v.description('Immutable. The ad group to which the label is attached.'),
        ),
        label: v.pipe(v.string(), v.description('Immutable. The label assigned to the ad group.')),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the ad group label. Ad group label resource names have the form: `customers/{customer_id}/adGroupLabels/{ad_group_id}~{label_id}`',
          ),
        ),
      }),
    ),
    v.description('A relationship between an ad group and a label.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AdGroupLabel' }),
)

export type GoogleAdsSearchads360V0ResourcesAdGroupLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the age range view. Age range view resource names have the form: `customers/{customer_id}/ageRangeViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An age range view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__AgeRangeView' }),
)

export type GoogleAdsSearchads360V0ResourcesAgeRangeView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema
>

export const GoogleAdsSearchads360V0ResourcesBiddingStrategySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        campaignCount: v.pipe(
          v.string(),
          v.description(
            'Output only. The number of campaigns attached to this bidding strategy. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description(
            "Immutable. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this currency can be set on creation and defaults to the manager customer's currency. For serving customers, this field cannot be set; all strategies in a serving customer implicitly use the serving customer's currency. In all cases the effective_currency_code field returns the currency used by the strategy.",
          ),
        ),
        effectiveCurrencyCode: v.pipe(
          v.string(),
          v.description(
            "Output only. The currency used by the bidding strategy (ISO 4217 three-letter code). For bidding strategies in manager customers, this is the currency set by the advertiser when creating the strategy. For serving customers, this is the customer's currency_code. Bidding strategy metrics are reported in this currency. This field is read-only.",
          ),
          v.metadata({ readOnly: true }),
        ),
        enhancedCpc: v.pipe(
          GoogleAdsSearchads360V0CommonEnhancedCpcSchema,
          v.description(
            'A bidding strategy that raises bids for clicks that seem more likely to lead to a conversion and lowers them for clicks where they seem less likely.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the bidding strategy.'),
          v.metadata({ readOnly: true }),
        ),
        maximizeConversionValue: v.pipe(
          GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
          v.description(
            'An automated bidding strategy to help get the most conversion value for your campaigns while spending your budget.',
          ),
        ),
        maximizeConversions: v.pipe(
          GoogleAdsSearchads360V0CommonMaximizeConversionsSchema,
          v.description(
            'An automated bidding strategy to help get the most conversions for your campaigns while spending your budget.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the bidding strategy. All bidding strategies within an account must be named distinctly. The length of this string should be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).',
          ),
        ),
        nonRemovedCampaignCount: v.pipe(
          v.string(),
          v.description(
            'Output only. The number of non-removed campaigns attached to this bidding strategy. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the bidding strategy. Bidding strategy resource names have the form: `customers/{customer_id}/biddingStrategies/{bidding_strategy_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED']),
          v.description(
            'Output only. The status of the bidding strategy. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        targetCpa: v.pipe(
          GoogleAdsSearchads360V0CommonTargetCpaSchema,
          v.description(
            'A bidding strategy that sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
          ),
        ),
        targetImpressionShare: v.pipe(
          GoogleAdsSearchads360V0CommonTargetImpressionShareSchema,
          v.description(
            'A bidding strategy that automatically optimizes towards a chosen percentage of impressions.',
          ),
        ),
        targetOutrankShare: v.pipe(
          GoogleAdsSearchads360V0CommonTargetOutrankShareSchema,
          v.description(
            'A bidding strategy that sets bids based on the target fraction of auctions where the advertiser should outrank a specific competitor. This field is deprecated. Creating a new bidding strategy with this field or attaching bidding strategies with this field to a campaign will fail. Mutates to strategies that already have this scheme populated are allowed.',
          ),
        ),
        targetRoas: v.pipe(
          GoogleAdsSearchads360V0CommonTargetRoasSchema,
          v.description(
            'A bidding strategy that helps you maximize revenue while averaging a specific target Return On Ad Spend (ROAS).',
          ),
        ),
        targetSpend: v.pipe(
          GoogleAdsSearchads360V0CommonTargetSpendSchema,
          v.description(
            'A bid strategy that sets your bids to help get as many clicks as possible within your budget.',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. The type of the bidding strategy. Create a bidding strategy by setting the bidding scheme. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A bidding strategy.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__BiddingStrategy' }),
)

export type GoogleAdsSearchads360V0ResourcesBiddingStrategy = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesBiddingStrategySchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adServingOptimizationStatus: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'OPTIMIZE',
            'CONVERSION_OPTIMIZE',
            'ROTATE',
            'ROTATE_INDEFINITELY',
            'UNAVAILABLE',
          ]),
          v.description('The ad serving optimization status of the campaign.'),
        ),
        advertisingChannelSubType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
          ),
        ),
        advertisingChannelType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
          ),
        ),
        biddingStrategy: v.pipe(
          v.string(),
          v.description('Portfolio bidding strategy used by campaign.'),
        ),
        biddingStrategySystemStatus: v.pipe(
          v.picklist([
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
          ]),
          v.description("Output only. The system status of the campaign's bidding strategy."),
          v.metadata({ readOnly: true }),
        ),
        biddingStrategyType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `bidding_strategy` field to create a portfolio bidding strategy. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        campaignBudget: v.pipe(v.string(), v.description('The budget of the campaign.')),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. create_time will be deprecated in v1. Use creation_time instead.',
          ),
          v.metadata({ readOnly: true }),
        ),
        creationTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this campaign was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dynamicSearchAdsSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignDynamicSearchAdsSettingSchema,
          v.description('The setting for controlling Dynamic Search Ads (DSA).'),
        ),
        endDate: v.pipe(
          v.string(),
          v.description(
            "The last day of the campaign in serving customer's timezone in YYYY-MM-DD format. On create, defaults to 2037-12-30, which means the campaign will run indefinitely. To set an existing campaign to run indefinitely, set this field to 2037-12-30.",
          ),
        ),
        engineId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the campaign in the external engine account. This field is for non-Google Ads account only, for example, Yahoo Japan, Microsoft, Baidu etc. For Google Ads entity, use "campaign.id" instead.',
          ),
          v.metadata({ readOnly: true }),
        ),
        excludedParentAssetFieldTypes: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
          ),
        ),
        finalUrlSuffix: v.pipe(
          v.string(),
          v.description(
            'Suffix used to append query parameters to landing pages that are served with parallel tracking.',
          ),
        ),
        frequencyCaps: v.pipe(
          v.array(GoogleAdsSearchads360V0CommonFrequencyCapEntrySchema),
          v.description("A list that limits how often each user will see this campaign's ads."),
        ),
        geoTargetTypeSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignGeoTargetTypeSettingSchema,
          v.description('The setting for ads geotargeting.'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the campaign.'),
          v.metadata({ readOnly: true }),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Output only. The resource names of labels attached to this campaign.'),
          v.metadata({ readOnly: true }),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this campaign was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        manualCpa: v.pipe(
          GoogleAdsSearchads360V0CommonManualCpaSchema,
          v.description(
            'Standard Manual CPA bidding strategy. Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. Supported only for Local Services campaigns.',
          ),
        ),
        manualCpc: v.pipe(
          GoogleAdsSearchads360V0CommonManualCpcSchema,
          v.description(
            'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click.',
          ),
        ),
        manualCpm: v.pipe(
          GoogleAdsSearchads360V0CommonManualCpmSchema,
          v.description(
            'Standard Manual CPM bidding strategy. Manual impression-based bidding where user pays per thousand impressions.',
          ),
        ),
        maximizeConversionValue: v.pipe(
          GoogleAdsSearchads360V0CommonMaximizeConversionValueSchema,
          v.description(
            'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget.',
          ),
        ),
        maximizeConversions: v.pipe(
          GoogleAdsSearchads360V0CommonMaximizeConversionsSchema,
          v.description(
            'Standard Maximize Conversions bidding strategy that automatically maximizes number of conversions while spending your budget.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
          ),
        ),
        networkSettings: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignNetworkSettingsSchema,
          v.description('The network settings for the campaign.'),
        ),
        optimizationGoalSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignOptimizationGoalSettingSchema,
          v.description(
            'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
          ),
        ),
        percentCpc: v.pipe(
          GoogleAdsSearchads360V0CommonPercentCpcSchema,
          v.description(
            'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service.',
          ),
        ),
        realTimeBiddingSetting: v.pipe(
          GoogleAdsSearchads360V0CommonRealTimeBiddingSettingSchema,
          v.description(
            'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customer_id}/campaigns/{campaign_id}`',
          ),
        ),
        selectiveOptimization: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignSelectiveOptimizationSchema,
          v.description(
            'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards.',
          ),
        ),
        servingStatus: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'SERVING',
            'NONE',
            'ENDED',
            'PENDING',
            'SUSPENDED',
          ]),
          v.description('Output only. The ad serving status of the campaign.'),
          v.metadata({ readOnly: true }),
        ),
        shoppingSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignShoppingSettingSchema,
          v.description('The setting for controlling Shopping campaigns.'),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            "The date when campaign started in serving customer's timezone in YYYY-MM-DD format.",
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']),
          v.description(
            'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
          ),
        ),
        targetCpa: v.pipe(
          GoogleAdsSearchads360V0CommonTargetCpaSchema,
          v.description(
            'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set.',
          ),
        ),
        targetCpm: v.pipe(
          GoogleAdsSearchads360V0CommonTargetCpmSchema,
          v.description(
            'A bidding strategy that automatically optimizes cost per thousand impressions.',
          ),
        ),
        targetImpressionShare: v.pipe(
          GoogleAdsSearchads360V0CommonTargetImpressionShareSchema,
          v.description(
            'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions.',
          ),
        ),
        targetRoas: v.pipe(
          GoogleAdsSearchads360V0CommonTargetRoasSchema,
          v.description(
            'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS).',
          ),
        ),
        targetSpend: v.pipe(
          GoogleAdsSearchads360V0CommonTargetSpendSchema,
          v.description(
            'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget.',
          ),
        ),
        trackingSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignTrackingSettingSchema,
          v.description('Output only. Campaign-level settings for tracking information.'),
          v.metadata({ readOnly: true }),
        ),
        trackingUrlTemplate: v.pipe(
          v.string(),
          v.description('The URL template for constructing a tracking URL.'),
        ),
        urlCustomParameters: v.pipe(
          v.array(GoogleAdsSearchads360V0CommonCustomParameterSchema),
          v.description(
            'The list of mappings used to substitute custom parameter tags in a `tracking_url_template`, `final_urls`, or `mobile_final_urls`.',
          ),
        ),
        urlExpansionOptOut: v.pipe(
          v.boolean(),
          v.description(
            "Represents opting out of URL expansion to more targeted URLs. If opted out (true), only the final URLs in the asset group or URLs specified in the advertiser's Google Merchant Center or business data feeds are targeted. If opted in (false), the entire domain will be targeted. This field can only be set for Performance Max campaigns, where the default value is false.",
          ),
        ),
      }),
    ),
    v.description('A campaign.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__Campaign' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaign = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the campaign audience view. Campaign audience view resource names have the form: `customers/{customer_id}/campaignAudienceViews/{campaign_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A campaign audience view. Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA), aggregated by campaign and audience criterion. This view only includes audiences attached at the campaign level.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CampaignAudienceView' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignAudienceView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amountMicros: v.pipe(
          v.string(),
          v.description(
            'The amount of the budget, in the local currency for the account. Amount is specified in micros, where one million is equivalent to one currency unit. Monthly spend is capped at 30.4 times this amount.',
          ),
        ),
        deliveryMethod: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'STANDARD', 'ACCELERATED']),
          v.description(
            'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
          ),
        ),
        period: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'DAILY', 'FIXED_DAILY', 'CUSTOM_PERIOD']),
          v.description(
            'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customer_id}/campaignBudgets/{campaign_budget_id}`',
          ),
        ),
      }),
    ),
    v.description('A campaign budget.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CampaignBudget' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignBudget = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ageRange: v.pipe(
          GoogleAdsSearchads360V0CommonAgeRangeInfoSchema,
          v.description('Immutable. Age range.'),
        ),
        bidModifier: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The modifier for the bids when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers. Use 0 to opt out of a Device type.',
          ),
        ),
        criterionId: v.pipe(
          v.string(),
          v.description(
            'Output only. The ID of the criterion. This field is ignored during mutate.',
          ),
          v.metadata({ readOnly: true }),
        ),
        device: v.pipe(
          GoogleAdsSearchads360V0CommonDeviceInfoSchema,
          v.description('Immutable. Device.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Output only. The display name of the criterion. This field is ignored for mutates.',
          ),
          v.metadata({ readOnly: true }),
        ),
        gender: v.pipe(
          GoogleAdsSearchads360V0CommonGenderInfoSchema,
          v.description('Immutable. Gender.'),
        ),
        keyword: v.pipe(
          GoogleAdsSearchads360V0CommonKeywordInfoSchema,
          v.description('Immutable. Keyword.'),
        ),
        language: v.pipe(
          GoogleAdsSearchads360V0CommonLanguageInfoSchema,
          v.description('Immutable. Language.'),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this campaign criterion was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        location: v.pipe(
          GoogleAdsSearchads360V0CommonLocationInfoSchema,
          v.description('Immutable. Location.'),
        ),
        locationGroup: v.pipe(
          GoogleAdsSearchads360V0CommonLocationGroupInfoSchema,
          v.description('Immutable. Location Group'),
        ),
        negative: v.pipe(
          v.boolean(),
          v.description(
            'Immutable. Whether to target (`false`) or exclude (`true`) the criterion.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the campaign criterion. Campaign criterion resource names have the form: `customers/{customer_id}/campaignCriteria/{campaign_id}~{criterion_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'PAUSED', 'REMOVED']),
          v.description('The status of the criterion.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. The type of the criterion.'),
          v.metadata({ readOnly: true }),
        ),
        userList: v.pipe(
          GoogleAdsSearchads360V0CommonUserListInfoSchema,
          v.description(
            'Immutable. User List. The Similar Audiences sunset starts May 2023. Refer to https://ads-developers.googleblog.com/2022/11/announcing-deprecation-and-sunset-of.html for other options.',
          ),
        ),
        webpage: v.pipe(
          GoogleAdsSearchads360V0CommonWebpageInfoSchema,
          v.description('Immutable. Webpage.'),
        ),
      }),
    ),
    v.description('A campaign criterion.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CampaignCriterion' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignCriterion = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema
>

export const GoogleAdsSearchads360V0ResourcesCampaignLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        campaign: v.pipe(
          v.string(),
          v.description('Immutable. The campaign to which the label is attached.'),
        ),
        label: v.pipe(v.string(), v.description('Immutable. The label assigned to the campaign.')),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}`',
          ),
        ),
      }),
    ),
    v.description('Represents a relationship between a campaign and a label.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CampaignLabel' }),
)

export type GoogleAdsSearchads360V0ResourcesCampaignLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCampaignLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appId: v.pipe(v.string(), v.description('App ID for an app conversion action.')),
        attributionModelSettings: v.pipe(
          GoogleAdsSearchads360V0ResourcesConversionActionAttributionModelSettingsSchema,
          v.description("Settings related to this conversion action's attribution model."),
        ),
        category: v.pipe(
          v.picklist([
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
          ]),
          v.description('The category of conversions reported for this conversion action.'),
        ),
        clickThroughLookbackWindowDays: v.pipe(
          v.string(),
          v.description(
            'The maximum number of days that may elapse between an interaction (for example, a click) and a conversion event.',
          ),
        ),
        creationTime: v.pipe(
          v.string(),
          v.description(
            "Output only. Timestamp of the Floodlight activity's creation, formatted in ISO 8601.",
          ),
          v.metadata({ readOnly: true }),
        ),
        floodlightSettings: v.pipe(
          GoogleAdsSearchads360V0ResourcesConversionActionFloodlightSettingsSchema,
          v.description('Output only. Floodlight settings for Floodlight conversion types.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the conversion action.'),
          v.metadata({ readOnly: true }),
        ),
        includeInClientAccountConversionsMetric: v.pipe(
          v.boolean(),
          v.description(
            'Whether this conversion action should be included in the "client_account_conversions" metric.',
          ),
        ),
        includeInConversionsMetric: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether this conversion action should be included in the "conversions" metric.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the conversion action. This field is required and should not be empty when creating new conversion actions.',
          ),
        ),
        ownerCustomer: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the conversion action owner customer, or null if this is a system-defined conversion action.',
          ),
          v.metadata({ readOnly: true }),
        ),
        primaryForGoal: v.pipe(
          v.boolean(),
          v.description(
            "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns regardless of their customer conversion goal or campaign conversion goal. However, custom conversion goals do not respect primary_for_goal, so if a campaign has a custom conversion goal configured with a primary_for_goal = false conversion action, that conversion action is still biddable. By default, primary_for_goal will be true if not set. In V9, primary_for_goal can only be set to false after creation through an 'update' operation because it's not declared as optional.",
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the conversion action. Conversion action resource names have the form: `customers/{customer_id}/conversionActions/{conversion_action_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED', 'HIDDEN']),
          v.description('The status of this conversion action for conversion event accrual.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Immutable. The type of this conversion action.'),
        ),
        valueSettings: v.pipe(
          GoogleAdsSearchads360V0ResourcesConversionActionValueSettingsSchema,
          v.description(
            'Settings related to the value for conversion events associated with this conversion action.',
          ),
        ),
      }),
    ),
    v.description('A conversion action.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__ConversionAction' }),
)

export type GoogleAdsSearchads360V0ResourcesConversionAction = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesConversionActionSchema
>

export const GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acceptedCustomerDataTerms: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether the customer has accepted customer data terms. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only. For more information, see https://support.google.com/adspolicy/answer/7475709.',
          ),
          v.metadata({ readOnly: true }),
        ),
        conversionTrackingId: v.pipe(
          v.string(),
          v.description(
            "Output only. The conversion tracking id used for this account. This id doesn't indicate whether the customer uses conversion tracking (conversion_tracking_status does). This field is read-only.",
          ),
          v.metadata({ readOnly: true }),
        ),
        conversionTrackingStatus: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'NOT_CONVERSION_TRACKED',
            'CONVERSION_TRACKING_MANAGED_BY_SELF',
            'CONVERSION_TRACKING_MANAGED_BY_THIS_MANAGER',
            'CONVERSION_TRACKING_MANAGED_BY_ANOTHER_MANAGER',
          ]),
          v.description(
            'Output only. Conversion tracking status. It indicates whether the customer is using conversion tracking, and who is the conversion tracking owner of this customer. If this customer is using cross-account conversion tracking, the value returned will differ based on the `login-customer-id` of the request.',
          ),
          v.metadata({ readOnly: true }),
        ),
        crossAccountConversionTrackingId: v.pipe(
          v.string(),
          v.description(
            "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into cross-account conversion tracking, and it overrides conversion_tracking_id.",
          ),
          v.metadata({ readOnly: true }),
        ),
        enhancedConversionsForLeadsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether the customer is opted-in for enhanced conversions for leads. If using cross-account conversion tracking, this value is inherited from the manager. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        googleAdsConversionCustomer: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the customer where conversions are created and managed. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        googleAdsCrossAccountConversionTrackingId: v.pipe(
          v.string(),
          v.description(
            "Output only. The conversion tracking id of the customer's manager. This is set when the customer is opted into conversion tracking, and it overrides conversion_tracking_id. This field can only be managed through the Google Ads UI. This field is read-only.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A collection of customer-wide settings related to Search Ads 360 Conversion Tracking.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__ConversionTrackingSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesConversionTrackingSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Output only. User-defined description of the custom column.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. ID of the custom column.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Output only. User-defined name of the custom column.'),
          v.metadata({ readOnly: true }),
        ),
        queryable: v.pipe(
          v.boolean(),
          v.description(
            'Output only. True when the custom column is available to be used in the query of SearchAds360Service.Search and SearchAds360Service.SearchStream.',
          ),
          v.metadata({ readOnly: true }),
        ),
        referencedSystemColumns: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The list of the referenced system columns of this custom column. For example, A custom column "sum of impressions and clicks" has referenced system columns of {"metrics.clicks", "metrics.impressions"}.',
          ),
          v.metadata({ readOnly: true }),
        ),
        referencesAttributes: v.pipe(
          v.boolean(),
          v.description(
            'Output only. True when the custom column is referring to one or more attributes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        referencesMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Output only. True when the custom column is referring to one or more metrics.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the custom column. Custom column resource names have the form: `customers/{customer_id}/customColumns/{custom_column_id}`',
          ),
        ),
        valueType: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'STRING', 'INT64', 'DOUBLE', 'BOOLEAN']),
          v.description('Output only. The type of the result value of the custom column.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A custom column. See Search Ads 360 custom column at https://support.google.com/sa360/answer/9633916',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CustomColumn' }),
)

export type GoogleAdsSearchads360V0ResourcesCustomColumn = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCustomColumnSchema
>

export const GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        advertiserId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the Campaign Manager advertiser associated with this customer.',
          ),
          v.metadata({ readOnly: true }),
        ),
        networkId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID of the Campaign Manager network associated with this customer.',
          ),
          v.metadata({ readOnly: true }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'Output only. Time zone of the Campaign Manager network associated with this customer in IANA Time Zone Database format, such as America/New_York.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('DoubleClick Campaign Manager (DCM) setting for a manager customer.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__DoubleClickCampaignManagerSetting' }),
)

export type GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSetting = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountStatus: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'ENABLED',
            'PAUSED',
            'SUSPENDED',
            'REMOVED',
            'DRAFT',
          ]),
          v.description('Output only. Account status, for example, Enabled, Paused, Removed, etc.'),
          v.metadata({ readOnly: true }),
        ),
        accountType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Engine account type, for example, Google Ads, Microsoft Advertising, Yahoo Japan, Baidu, Facebook, Engine Track, etc.',
          ),
          v.metadata({ readOnly: true }),
        ),
        autoTaggingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether auto-tagging is enabled for the customer.'),
        ),
        conversionTrackingSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesConversionTrackingSettingSchema,
          v.description('Output only. Conversion tracking setting for a customer.'),
          v.metadata({ readOnly: true }),
        ),
        creationTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp when this customer was created. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description(
            'Immutable. The currency in which the account operates. A subset of the currency codes from the ISO 4217 standard is supported.',
          ),
        ),
        descriptiveName: v.pipe(
          v.string(),
          v.description('Optional, non-unique descriptive name of the customer.'),
        ),
        doubleClickCampaignManagerSetting: v.pipe(
          GoogleAdsSearchads360V0ResourcesDoubleClickCampaignManagerSettingSchema,
          v.description(
            'Output only. DoubleClick Campaign Manager (DCM) setting for a manager customer.',
          ),
          v.metadata({ readOnly: true }),
        ),
        engineId: v.pipe(
          v.string(),
          v.description('Output only. ID of the account in the external engine account.'),
          v.metadata({ readOnly: true }),
        ),
        finalUrlSuffix: v.pipe(
          v.string(),
          v.description('The URL template for appending params to the final URL.'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the customer.'),
          v.metadata({ readOnly: true }),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The datetime when this customer was last modified. The datetime is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss.ssssss" format.',
          ),
          v.metadata({ readOnly: true }),
        ),
        manager: v.pipe(
          v.boolean(),
          v.description('Output only. Whether the customer is a manager.'),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the customer. Customer resource names have the form: `customers/{customer_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED']),
          v.description('Output only. The status of the customer.'),
          v.metadata({ readOnly: true }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description('Immutable. The local timezone ID of the customer.'),
        ),
        trackingUrlTemplate: v.pipe(
          v.string(),
          v.description('The URL template for constructing a tracking URL out of parameters.'),
        ),
      }),
    ),
    v.description('A customer.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__Customer' }),
)

export type GoogleAdsSearchads360V0ResourcesCustomer = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCustomerSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerClientSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appliedLabels: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The resource names of the labels owned by the requesting customer that are applied to the client customer. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
        clientCustomer: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the client-customer which is linked to the given customer. Read only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description(
            "Output only. Currency code (for example, 'USD', 'EUR') for the client. Read only.",
          ),
          v.metadata({ readOnly: true }),
        ),
        descriptiveName: v.pipe(
          v.string(),
          v.description('Output only. Descriptive name for the client. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        hidden: v.pipe(
          v.boolean(),
          v.description('Output only. Specifies whether this is a hidden account. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. The ID of the client customer. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        level: v.pipe(
          v.string(),
          v.description(
            'Output only. Distance between given customer and client. For self link, the level value will be 0. Read only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        manager: v.pipe(
          v.boolean(),
          v.description('Output only. Identifies if the client is a manager. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the customer client. CustomerClient resource names have the form: `customers/{customer_id}/customerClients/{client_customer_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'CANCELED', 'SUSPENDED', 'CLOSED']),
          v.description('Output only. The status of the client customer. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        testAccount: v.pipe(
          v.boolean(),
          v.description('Output only. Identifies if the client is a test account. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'Output only. Common Locale Data Repository (CLDR) string representation of the time zone of the client, for example, America/Los_Angeles. Read only.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A link between the given customer and a client customer. CustomerClients only exist for manager customers. All direct and indirect client customers are included, as well as the manager itself.',
    ),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CustomerClient' }),
)

export type GoogleAdsSearchads360V0ResourcesCustomerClient = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCustomerClientSchema
>

export const GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        managerCustomer: v.pipe(
          v.string(),
          v.description('Output only. The manager customer linked to the customer.'),
          v.metadata({ readOnly: true }),
        ),
        managerLinkId: v.pipe(
          v.string(),
          v.description('Output only. ID of the customer-manager link. This field is read only.'),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. Name of the resource. CustomerManagerLink resource names have the form: `customers/{customer_id}/customerManagerLinks/{manager_customer_id}~{manager_link_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'ACTIVE',
            'INACTIVE',
            'PENDING',
            'REFUSED',
            'CANCELED',
          ]),
          v.description('Status of the link between the customer and the manager.'),
        ),
      }),
    ),
    v.description('Represents customer-manager link relationship.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__CustomerManagerLink' }),
)

export type GoogleAdsSearchads360V0ResourcesCustomerManagerLink = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema
>

export const GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        landingPage: v.pipe(
          v.string(),
          v.description(
            'Output only. The dynamically selected landing page URL of the impression. This field is read-only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the dynamic search ads search term view. Dynamic search ads search term view resource names have the form: `customers/{customer_id}/dynamicSearchAdsSearchTermViews/{ad_group_id}~{search_term_fingerprint}~{headline_fingerprint}~{landing_page_fingerprint}~{page_url_fingerprint}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A dynamic search ads search term view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__DynamicSearchAdsSearchTermView' }),
)

export type GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema
>

export const GoogleAdsSearchads360V0ResourcesGenderViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the gender view. Gender view resource names have the form: `customers/{customer_id}/genderViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A gender view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__GenderView' }),
)

export type GoogleAdsSearchads360V0ResourcesGenderView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesGenderViewSchema
>

export const GoogleAdsSearchads360V0ResourcesKeywordViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the keyword view. Keyword view resource names have the form: `customers/{customer_id}/keywordViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A keyword view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__KeywordView' }),
)

export type GoogleAdsSearchads360V0ResourcesKeywordView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesKeywordViewSchema
>

export const GoogleAdsSearchads360V0ResourcesLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Output only. ID of the label. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the label. This field is required and should not be empty when creating a new label. The length of this string should be between 1 and 80, inclusive.',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. Name of the resource. Label resource names have the form: `customers/{customer_id}/labels/{label_id}`',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'ENABLED', 'REMOVED']),
          v.description('Output only. Status of the label. Read only.'),
          v.metadata({ readOnly: true }),
        ),
        textLabel: v.pipe(
          GoogleAdsSearchads360V0CommonTextLabelSchema,
          v.description('A type of label displaying text on a colored background.'),
        ),
      }),
    ),
    v.description('A label.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__Label' }),
)

export type GoogleAdsSearchads360V0ResourcesLabel = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesLabelSchema
>

export const GoogleAdsSearchads360V0ResourcesLocationViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the location view. Location view resource names have the form: `customers/{customer_id}/locationViews/{campaign_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A location view summarizes the performance of campaigns by Location criteria.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__LocationView' }),
)

export type GoogleAdsSearchads360V0ResourcesLocationView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesLocationViewSchema
>

export const GoogleAdsSearchads360V0ResourcesProductGroupViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the product group view. Product group view resource names have the form: `customers/{customer_id}/productGroupViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A product group view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__ProductGroupView' }),
)

export type GoogleAdsSearchads360V0ResourcesProductGroupView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesProductGroupViewSchema
>

export const GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributeResources: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of all resources that are selectable with the described artifact. Fields from these resources do not segment metrics when included in search queries. This field is only set for artifacts whose category is RESOURCE.',
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.pipe(
          v.picklist(['UNSPECIFIED', 'UNKNOWN', 'RESOURCE', 'ATTRIBUTE', 'SEGMENT', 'METRIC']),
          v.description('Output only. The category of the artifact.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. This field determines the operators that can be used with the artifact in WHERE clauses.',
          ),
          v.metadata({ readOnly: true }),
        ),
        enumValues: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. Values the artifact can assume if it is a field of type ENUM. This field is only set for artifacts of category SEGMENT or ATTRIBUTE.',
          ),
          v.metadata({ readOnly: true }),
        ),
        filterable: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether the artifact can be used in a WHERE clause in search queries.',
          ),
          v.metadata({ readOnly: true }),
        ),
        isRepeated: v.pipe(
          v.boolean(),
          v.description('Output only. Whether the field artifact is repeated.'),
          v.metadata({ readOnly: true }),
        ),
        metrics: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. This field lists the names of all metrics that are selectable with the described artifact when it is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Output only. The name of the artifact.'),
          v.metadata({ readOnly: true }),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the artifact. Artifact resource names have the form: `SearchAds360Fields/{name}`',
          ),
          v.metadata({ readOnly: true }),
        ),
        segments: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. This field lists the names of all artifacts, whether a segment or another resource, that segment metrics when included in search queries and when the described artifact is used in the FROM clause. It is only set for artifacts whose category is RESOURCE.',
          ),
          v.metadata({ readOnly: true }),
        ),
        selectable: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether the artifact can be used in a SELECT clause in search queries.',
          ),
          v.metadata({ readOnly: true }),
        ),
        selectableWith: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. The names of all resources, segments, and metrics that are selectable with the described artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sortable: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether the artifact can be used in a ORDER BY clause in search queries.',
          ),
          v.metadata({ readOnly: true }),
        ),
        typeUrl: v.pipe(
          v.string(),
          v.description("Output only. The URL of proto describing the artifact's data type."),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A field or resource (artifact) used by SearchAds360Service.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__SearchAds360Field' }),
)

export type GoogleAdsSearchads360V0ResourcesSearchAds360Field = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema
>

export const GoogleAdsSearchads360V0ResourcesUserListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Output only. Id of the user list.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of this user list. Depending on its access_reason, the user list name may not be unique (for example, if access_reason=SHARED)',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the user list. User list resource names have the form: `customers/{customer_id}/userLists/{user_list_id}`',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'REMARKETING',
            'LOGICAL',
            'EXTERNAL_REMARKETING',
            'RULE_BASED',
            'SIMILAR',
            'CRM_BASED',
          ]),
          v.description('Output only. Type of this list. This field is read-only.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A user list. This is a list of users a customer may target.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__UserList' }),
)

export type GoogleAdsSearchads360V0ResourcesUserList = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesUserListSchema
>

export const GoogleAdsSearchads360V0ResourcesWebpageViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceName: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the webpage view. Webpage view resource names have the form: `customers/{customer_id}/webpageViews/{ad_group_id}~{criterion_id}`',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A webpage view.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Resources__WebpageView' }),
)

export type GoogleAdsSearchads360V0ResourcesWebpageView = v.InferOutput<
  typeof GoogleAdsSearchads360V0ResourcesWebpageViewSchema
>

export const GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The custom column ID.')),
        name: v.pipe(v.string(), v.description('The user defined name of the custom column.')),
        referencesMetrics: v.pipe(
          v.boolean(),
          v.description('True when the custom column references metrics.'),
        ),
      }),
    ),
    v.description('Message for custom column header.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__CustomColumnHeader' }),
)

export type GoogleAdsSearchads360V0ServicesCustomColumnHeader = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema
>

export const GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customColumns: v.pipe(
          v.array(GoogleAdsSearchads360V0ResourcesCustomColumnSchema),
          v.description('The CustomColumns owned by the provided customer.'),
        ),
      }),
    ),
    v.description('Response message for fetching all custom columns associated with a customer.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__ListCustomColumnsResponse' }),
)

export type GoogleAdsSearchads360V0ServicesListCustomColumnsResponse = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchAds360RowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adGroup: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupSchema,
          v.description('The ad group referenced in the query.'),
        ),
        adGroupAd: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupAdSchema,
          v.description('The ad referenced in the query.'),
        ),
        adGroupAdLabel: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupAdLabelSchema,
          v.description('The ad group ad label referenced in the query.'),
        ),
        adGroupAudienceView: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupAudienceViewSchema,
          v.description('The ad group audience view referenced in the query.'),
        ),
        adGroupBidModifier: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupBidModifierSchema,
          v.description('The bid modifier referenced in the query.'),
        ),
        adGroupCriterion: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupCriterionSchema,
          v.description('The criterion referenced in the query.'),
        ),
        adGroupCriterionLabel: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupCriterionLabelSchema,
          v.description('The ad group criterion label referenced in the query.'),
        ),
        adGroupLabel: v.pipe(
          GoogleAdsSearchads360V0ResourcesAdGroupLabelSchema,
          v.description('The ad group label referenced in the query.'),
        ),
        ageRangeView: v.pipe(
          GoogleAdsSearchads360V0ResourcesAgeRangeViewSchema,
          v.description('The age range view referenced in the query.'),
        ),
        biddingStrategy: v.pipe(
          GoogleAdsSearchads360V0ResourcesBiddingStrategySchema,
          v.description('The bidding strategy referenced in the query.'),
        ),
        campaign: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignSchema,
          v.description('The campaign referenced in the query.'),
        ),
        campaignAudienceView: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignAudienceViewSchema,
          v.description('The campaign audience view referenced in the query.'),
        ),
        campaignBudget: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignBudgetSchema,
          v.description('The campaign budget referenced in the query.'),
        ),
        campaignCriterion: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignCriterionSchema,
          v.description('The campaign criterion referenced in the query.'),
        ),
        campaignLabel: v.pipe(
          GoogleAdsSearchads360V0ResourcesCampaignLabelSchema,
          v.description('The campaign label referenced in the query.'),
        ),
        conversionAction: v.pipe(
          GoogleAdsSearchads360V0ResourcesConversionActionSchema,
          v.description('The conversion action referenced in the query.'),
        ),
        customColumns: v.pipe(
          v.array(GoogleAdsSearchads360V0CommonValueSchema),
          v.description('The custom columns.'),
        ),
        customer: v.pipe(
          GoogleAdsSearchads360V0ResourcesCustomerSchema,
          v.description('The customer referenced in the query.'),
        ),
        customerClient: v.pipe(
          GoogleAdsSearchads360V0ResourcesCustomerClientSchema,
          v.description('The CustomerClient referenced in the query.'),
        ),
        customerManagerLink: v.pipe(
          GoogleAdsSearchads360V0ResourcesCustomerManagerLinkSchema,
          v.description('The CustomerManagerLink referenced in the query.'),
        ),
        dynamicSearchAdsSearchTermView: v.pipe(
          GoogleAdsSearchads360V0ResourcesDynamicSearchAdsSearchTermViewSchema,
          v.description('The dynamic search ads search term view referenced in the query.'),
        ),
        genderView: v.pipe(
          GoogleAdsSearchads360V0ResourcesGenderViewSchema,
          v.description('The gender view referenced in the query.'),
        ),
        keywordView: v.pipe(
          GoogleAdsSearchads360V0ResourcesKeywordViewSchema,
          v.description('The keyword view referenced in the query.'),
        ),
        label: v.pipe(
          GoogleAdsSearchads360V0ResourcesLabelSchema,
          v.description('The label referenced in the query.'),
        ),
        locationView: v.pipe(
          GoogleAdsSearchads360V0ResourcesLocationViewSchema,
          v.description('The location view referenced in the query.'),
        ),
        metrics: v.pipe(GoogleAdsSearchads360V0CommonMetricsSchema, v.description('The metrics.')),
        productGroupView: v.pipe(
          GoogleAdsSearchads360V0ResourcesProductGroupViewSchema,
          v.description('The product group view referenced in the query.'),
        ),
        segments: v.pipe(
          GoogleAdsSearchads360V0CommonSegmentsSchema,
          v.description('The segments.'),
        ),
        userList: v.pipe(
          GoogleAdsSearchads360V0ResourcesUserListSchema,
          v.description('The user list referenced in the query.'),
        ),
        webpageView: v.pipe(
          GoogleAdsSearchads360V0ResourcesWebpageViewSchema,
          v.description('The webpage view referenced in the query.'),
        ),
      }),
    ),
    v.description('A returned row from the query.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchAds360Row' }),
)

export type GoogleAdsSearchads360V0ServicesSearchAds360Row = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchAds360RowSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
          ),
        ),
        query: v.pipe(v.string(), v.description('Required. The query string.')),
      }),
    ),
    v.description('Request message for SearchAds360FieldService.SearchSearchAds360Fields.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsRequest' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequest = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema),
          v.description('The list of fields that matched the query.'),
        ),
        totalResultsCount: v.pipe(
          v.string(),
          v.description('Total number of results that match the query ignoring the LIMIT clause.'),
        ),
      }),
    ),
    v.description('Response message for SearchAds360FieldService.SearchSearchAds360Fields.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360FieldsResponse' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponse = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
          ),
        ),
        pageToken: v.pipe(
          v.string(),
          v.description(
            'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
          ),
        ),
        query: v.pipe(v.string(), v.description('Required. The query string.')),
        returnTotalResultsCount: v.pipe(
          v.boolean(),
          v.description(
            'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
          ),
        ),
        summaryRowSetting: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'NO_SUMMARY_ROW',
            'SUMMARY_ROW_WITH_RESULTS',
            'SUMMARY_ROW_ONLY',
          ]),
          v.description(
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          ),
        ),
        validateOnly: v.pipe(
          v.boolean(),
          v.description('If true, the request is validated but not executed.'),
        ),
      }),
    ),
    v.description('Request message for SearchAds360Service.Search.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Request' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Request = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customColumnHeaders: v.pipe(
          v.array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema),
          v.description('The headers of the custom columns in the results.'),
        ),
        fieldMask: v.pipe(
          v.string(),
          v.description('FieldMask that represents what fields were requested by the user.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Pagination token used to retrieve the next page of results. Pass the content of this string as the `page_token` attribute of the next request. `next_page_token` is not returned for the last page.',
          ),
        ),
        results: v.pipe(
          v.array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
          v.description('The list of rows that matched the query.'),
        ),
        summaryRow: v.pipe(
          GoogleAdsSearchads360V0ServicesSearchAds360RowSchema,
          v.description(
            'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
          ),
        ),
        totalResultsCount: v.pipe(
          v.string(),
          v.description('Total number of results that match the query ignoring the LIMIT clause.'),
        ),
      }),
    ),
    v.description('Response message for SearchAds360Service.Search.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360Response' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360Response = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
          ),
        ),
        query: v.pipe(v.string(), v.description('Required. The query string.')),
        summaryRowSetting: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'UNKNOWN',
            'NO_SUMMARY_ROW',
            'SUMMARY_ROW_WITH_RESULTS',
            'SUMMARY_ROW_ONLY',
          ]),
          v.description(
            'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
          ),
        ),
      }),
    ),
    v.description('Request message for SearchAds360Service.SearchStream.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamRequest' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequest = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema
>

export const GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customColumnHeaders: v.pipe(
          v.array(GoogleAdsSearchads360V0ServicesCustomColumnHeaderSchema),
          v.description('The headers of the custom columns in the results.'),
        ),
        fieldMask: v.pipe(
          v.string(),
          v.description('FieldMask that represents what fields were requested by the user.'),
        ),
        requestId: v.pipe(
          v.string(),
          v.description('The unique id of the request that is used for debugging purposes.'),
        ),
        results: v.pipe(
          v.array(GoogleAdsSearchads360V0ServicesSearchAds360RowSchema),
          v.description('The list of rows that matched the query.'),
        ),
        summaryRow: v.pipe(
          GoogleAdsSearchads360V0ServicesSearchAds360RowSchema,
          v.description(
            'Summary row that contains summary of metrics in results. Summary of metrics means aggregation of metrics across all results, here aggregation could be sum, average, rate, etc.',
          ),
        ),
      }),
    ),
    v.description('Response message for SearchAds360Service.SearchStream.'),
  ),
  v.metadata({ ref: 'GoogleAdsSearchads360V0Services__SearchSearchAds360StreamResponse' }),
)

export type GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponse = v.InferOutput<
  typeof GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
