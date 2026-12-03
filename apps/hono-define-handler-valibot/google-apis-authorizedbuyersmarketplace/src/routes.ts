import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptProposalRequestSchema = v.pipe(
  v.partial(
    v.object({
      proposalRevision: v.pipe(
        v.string(),
        v.description('The last known client revision number of the proposal.'),
      ),
    }),
  ),
  v.description(
    'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
  ),
)

export type AcceptProposalRequest = v.InferOutput<typeof AcceptProposalRequestSchema>

export const ActivateClientRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for activating a client.'),
)

export type ActivateClientRequest = v.InferOutput<typeof ActivateClientRequestSchema>

export const ActivateClientUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for activating a client user.'),
)

export type ActivateClientUserRequest = v.InferOutput<typeof ActivateClientUserRequestSchema>

export const AdSizeSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.description(
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID']),
        v.description('The type of the ad slot size.'),
      ),
      width: v.pipe(
        v.string(),
        v.description(
          'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
        ),
      ),
    }),
  ),
  v.description('Represents size of a single ad slot, or a creative.'),
)

export type AdSize = v.InferOutput<typeof AdSizeSchema>

export const AddCreativeRequestSchema = v.pipe(
  v.partial(
    v.object({
      creative: v.pipe(
        v.string(),
        v.description(
          'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
        ),
      ),
    }),
  ),
  v.description(
    'Request message for adding creative to be used in the bidding process for the finalized deal.',
  ),
)

export type AddCreativeRequest = v.InferOutput<typeof AddCreativeRequestSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. When this note was created.'),
        v.metadata({ readOnly: true }),
      ),
      creatorRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('Output only. The role who created the note.'),
        v.metadata({ readOnly: true }),
      ),
      note: v.pipe(
        v.string(),
        v.description('The text of the note. Maximum length is 1024 characters.'),
      ),
    }),
  ),
  v.description(
    'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
  ),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const AddNoteRequestSchema = v.pipe(
  v.partial(v.object({ note: v.pipe(NoteSchema, v.description('The note to add.')) })),
  v.description('Request to add a note.'),
)

export type AddNoteRequest = v.InferOutput<typeof AddNoteRequestSchema>

export const AuctionPackageSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time the auction package was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        v.string(),
        v.description(
          'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Output only. A description of the auction package.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display_name assigned to the auction package.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
        ),
      ),
      subscribedClients: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
  ),
)

export type AuctionPackage = v.InferOutput<typeof AuctionPackageSchema>

export const CreativeRequirementsSchema = v.pipe(
  v.partial(
    v.object({
      creativeFormat: v.pipe(
        v.picklist(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO']),
        v.description(
          'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creativePreApprovalPolicy: v.pipe(
        v.picklist([
          'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED',
          'SELLER_PRE_APPROVAL_REQUIRED',
          'SELLER_PRE_APPROVAL_NOT_REQUIRED',
        ]),
        v.description('Output only. Specifies the creative pre-approval policy.'),
        v.metadata({ readOnly: true }),
      ),
      creativeSafeFrameCompatibility: v.pipe(
        v.picklist(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
        v.description('Output only. Specifies whether the creative is safeFrame compatible.'),
        v.metadata({ readOnly: true }),
      ),
      maxAdDurationMs: v.pipe(
        v.string(),
        v.description(
          'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
        ),
        v.metadata({ readOnly: true }),
      ),
      programmaticCreativeSource: v.pipe(
        v.picklist(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER']),
        v.description(
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      skippableAdType: v.pipe(
        v.picklist([
          'SKIPPABLE_AD_TYPE_UNSPECIFIED',
          'SKIPPABLE',
          'INSTREAM_SELECT',
          'NOT_SKIPPABLE',
          'ANY',
        ]),
        v.description(
          'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message captures data about the creatives in the deal.'),
)

export type CreativeRequirements = v.InferOutput<typeof CreativeRequirementsSchema>

export const FrequencyCapSchema = v.pipe(
  v.partial(
    v.object({
      maxImpressions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of impressions that can be served to a user within the specified time period.',
        ),
      ),
      timeUnitType: v.pipe(
        v.picklist([
          'TIME_UNIT_TYPE_UNSPECIFIED',
          'MINUTE',
          'HOUR',
          'DAY',
          'WEEK',
          'MONTH',
          'LIFETIME',
          'POD',
          'STREAM',
        ]),
        v.description(
          'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
        ),
      ),
      timeUnitsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
        ),
      ),
    }),
  ),
  v.description('Message contains details about publisher-set frequency caps of the delivery.'),
)

export type FrequencyCap = v.InferOutput<typeof FrequencyCapSchema>

export const DeliveryControlSchema = v.pipe(
  v.partial(
    v.object({
      companionDeliveryType: v.pipe(
        v.picklist([
          'COMPANION_DELIVERY_TYPE_UNSPECIFIED',
          'DELIVERY_OPTIONAL',
          'DELIVERY_AT_LEAST_ONE',
          'DELIVERY_ALL',
        ]),
        v.description('Output only. Specifies roadblocking in a main companion lineitem.'),
        v.metadata({ readOnly: true }),
      ),
      creativeRotationType: v.pipe(
        v.picklist([
          'CREATIVE_ROTATION_TYPE_UNSPECIFIED',
          'ROTATION_EVEN',
          'ROTATION_OPTIMIZED',
          'ROTATION_MANUAL',
          'ROTATION_SEQUENTIAL',
        ]),
        v.description(
          'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deliveryRateType: v.pipe(
        v.picklist([
          'DELIVERY_RATE_TYPE_UNSPECIFIED',
          'EVENLY',
          'FRONT_LOADED',
          'AS_FAST_AS_POSSIBLE',
        ]),
        v.description('Output only. Specifies how the impression delivery will be paced.'),
        v.metadata({ readOnly: true }),
      ),
      frequencyCap: v.pipe(
        v.array(FrequencyCapSchema),
        v.description(
          'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
        ),
        v.metadata({ readOnly: true }),
      ),
      roadblockingType: v.pipe(
        v.picklist([
          'ROADBLOCKING_TYPE_UNSPECIFIED',
          'ONLY_ONE',
          'ONE_OR_MORE',
          'AS_MANY_AS_POSSIBLE',
          'ALL_ROADBLOCK',
          'CREATIVE_SET',
        ]),
        v.description('Output only. Specifies the roadblocking type in display creatives.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message contains details about how the deal will be paced.'),
)

export type DeliveryControl = v.InferOutput<typeof DeliveryControlSchema>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const PriceSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(MoneySchema, v.description('The actual price with currency specified.')),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'CPM', 'CPD']),
        v.description('The pricing type for the deal.'),
      ),
    }),
  ),
  v.description('Represents a price and a pricing type for a deal.'),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const PreferredDealTermsSchema = v.pipe(
  v.partial(
    v.object({ fixedPrice: v.pipe(PriceSchema, v.description('Fixed price for the deal.')) }),
  ),
  v.description('Pricing terms for Preferred Deals.'),
)

export type PreferredDealTerms = v.InferOutput<typeof PreferredDealTermsSchema>

export const PrivateAuctionTermsSchema = v.pipe(
  v.partial(
    v.object({
      floorPrice: v.pipe(
        PriceSchema,
        v.description('The minimum price buyer has to bid to compete in the private auction.'),
      ),
      openAuctionAllowed: v.pipe(
        v.boolean(),
        v.description(
          'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Pricing terms for Private Auctions.'),
)

export type PrivateAuctionTerms = v.InferOutput<typeof PrivateAuctionTermsSchema>

export const ProgrammaticGuaranteedTermsSchema = v.pipe(
  v.partial(
    v.object({
      fixedPrice: v.pipe(PriceSchema, v.description('Fixed price for the deal.')),
      guaranteedLooks: v.pipe(v.string(), v.description('Count of guaranteed looks.')),
      impressionCap: v.pipe(
        v.string(),
        v.description(
          'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
        ),
      ),
      minimumDailyLooks: v.pipe(
        v.string(),
        v.description('Daily minimum looks for CPD deal types.'),
      ),
      percentShareOfVoice: v.pipe(
        v.string(),
        v.description(
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
        ),
      ),
      reservationType: v.pipe(
        v.picklist(['RESERVATION_TYPE_UNSPECIFIED', 'STANDARD', 'SPONSORSHIP']),
        v.description(
          'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
        ),
      ),
    }),
  ),
  v.description('Pricing terms for Programmatic Guaranteed Deals.'),
)

export type ProgrammaticGuaranteedTerms = v.InferOutput<typeof ProgrammaticGuaranteedTermsSchema>

export const TimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const DayPartSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Day of week for the period.'),
      ),
      endTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
        ),
      ),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
        ),
      ),
    }),
  ),
  v.description('Defines targeting for a period of time on a specific week day.'),
)

export type DayPart = v.InferOutput<typeof DayPartSchema>

export const DayPartTargetingSchema = v.pipe(
  v.partial(
    v.object({
      dayParts: v.pipe(v.array(DayPartSchema), v.description('The targeted weekdays and times')),
      timeZoneType: v.pipe(
        v.picklist(['TIME_ZONE_TYPE_UNSPECIFIED', 'SELLER', 'USER']),
        v.description('The time zone type of the day parts'),
      ),
    }),
  ),
  v.description('Represents Daypart targeting.'),
)

export type DayPartTargeting = v.InferOutput<typeof DayPartTargetingSchema>

export const CriteriaTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedCriteriaIds: v.pipe(
        v.array(v.string()),
        v.description('A list of numeric IDs to be excluded.'),
      ),
      targetedCriteriaIds: v.pipe(
        v.array(v.string()),
        v.description('A list of numeric IDs to be included.'),
      ),
    }),
  ),
  v.description(
    'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
  ),
)

export type CriteriaTargeting = v.InferOutput<typeof CriteriaTargetingSchema>

export const InventorySizeTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedInventorySizes: v.pipe(
        v.array(AdSizeSchema),
        v.description('A list of inventory sizes to be excluded.'),
      ),
      targetedInventorySizes: v.pipe(
        v.array(AdSizeSchema),
        v.description('A list of inventory sizes to be included.'),
      ),
    }),
  ),
  v.description('Represents the size of an ad unit that can be targeted on a bid request.'),
)

export type InventorySizeTargeting = v.InferOutput<typeof InventorySizeTargetingSchema>

export const InventoryTypeTargetingSchema = v.pipe(
  v.partial(
    v.object({
      inventoryTypes: v.pipe(
        v.array(
          v.picklist(['INVENTORY_TYPE_UNSPECIFIED', 'BROWSER', 'MOBILE_APP', 'VIDEO_PLAYER']),
        ),
        v.description('The list of targeted inventory types for the bid request.'),
      ),
    }),
  ),
  v.description('Targeting of the inventory types a bid request can originate from.'),
)

export type InventoryTypeTargeting = v.InferOutput<typeof InventoryTypeTargetingSchema>

export const FirstPartyMobileApplicationTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedAppIds: v.pipe(
        v.array(v.string()),
        v.description('A list of application IDs to be excluded.'),
      ),
      targetedAppIds: v.pipe(
        v.array(v.string()),
        v.description('A list of application IDs to be included.'),
      ),
    }),
  ),
  v.description(
    'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
  ),
)

export type FirstPartyMobileApplicationTargeting = v.InferOutput<
  typeof FirstPartyMobileApplicationTargetingSchema
>

export const MobileApplicationTargetingSchema = v.pipe(
  v.partial(
    v.object({
      firstPartyTargeting: v.pipe(
        FirstPartyMobileApplicationTargetingSchema,
        v.description(
          'Publisher owned apps to be targeted or excluded by the publisher to display the ads in.',
        ),
      ),
    }),
  ),
  v.description('Mobile application targeting settings.'),
)

export type MobileApplicationTargeting = v.InferOutput<typeof MobileApplicationTargetingSchema>

export const UriTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedUris: v.pipe(v.array(v.string()), v.description('A list of URLs to be excluded.')),
      targetedUris: v.pipe(v.array(v.string()), v.description('A list of URLs to be included.')),
    }),
  ),
  v.description(
    "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  ),
)

export type UriTargeting = v.InferOutput<typeof UriTargetingSchema>

export const PlacementTargetingSchema = v.pipe(
  v.partial(
    v.object({
      mobileApplicationTargeting: v.pipe(
        MobileApplicationTargetingSchema,
        v.description(
          "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
        ),
      ),
      uriTargeting: v.pipe(UriTargetingSchema, v.description('URLs to be included/excluded.')),
    }),
  ),
  v.description(
    "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
  ),
)

export type PlacementTargeting = v.InferOutput<typeof PlacementTargetingSchema>

export const OperatingSystemTargetingSchema = v.pipe(
  v.partial(
    v.object({
      operatingSystemCriteria: v.pipe(
        CriteriaTargetingSchema,
        v.description('IDs of operating systems to be included/excluded.'),
      ),
      operatingSystemVersionCriteria: v.pipe(
        CriteriaTargetingSchema,
        v.description('IDs of operating system versions to be included/excluded.'),
      ),
    }),
  ),
  v.description('Represents targeting information for operating systems.'),
)

export type OperatingSystemTargeting = v.InferOutput<typeof OperatingSystemTargetingSchema>

export const TechnologyTargetingSchema = v.pipe(
  v.partial(
    v.object({
      deviceCapabilityTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description('IDs of device capabilities to be included/excluded.'),
      ),
      deviceCategoryTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description('IDs of device categories to be included/excluded.'),
      ),
      operatingSystemTargeting: v.pipe(
        OperatingSystemTargetingSchema,
        v.description('Operating system related targeting information.'),
      ),
    }),
  ),
  v.description('Represents targeting about various types of technology.'),
)

export type TechnologyTargeting = v.InferOutput<typeof TechnologyTargetingSchema>

export const VideoTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedPositionTypes: v.pipe(
        v.array(v.picklist(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL'])),
        v.description(
          'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
        ),
      ),
      targetedPositionTypes: v.pipe(
        v.array(v.picklist(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL'])),
        v.description(
          'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
        ),
      ),
    }),
  ),
  v.description('Represents targeting information about video.'),
)

export type VideoTargeting = v.InferOutput<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = v.pipe(
  v.partial(
    v.object({
      daypartTargeting: v.pipe(
        DayPartTargetingSchema,
        v.description('Daypart targeting information.'),
      ),
      geoTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description('Output only. Geo criteria IDs to be included/excluded.'),
        v.metadata({ readOnly: true }),
      ),
      inventorySizeTargeting: v.pipe(
        InventorySizeTargetingSchema,
        v.description('Output only. Inventory sizes to be included/excluded.'),
        v.metadata({ readOnly: true }),
      ),
      inventoryTypeTargeting: v.pipe(
        InventoryTypeTargetingSchema,
        v.description('Output only. Inventory type targeting information.'),
        v.metadata({ readOnly: true }),
      ),
      placementTargeting: v.pipe(
        PlacementTargetingSchema,
        v.description(
          'Output only. Placement targeting information, for example, URL, mobile applications.',
        ),
        v.metadata({ readOnly: true }),
      ),
      technologyTargeting: v.pipe(
        TechnologyTargetingSchema,
        v.description(
          'Output only. Technology targeting information, for example, operating system, device category.',
        ),
        v.metadata({ readOnly: true }),
      ),
      userListTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description(
          'Buyer user list targeting information. User lists can be uploaded using https://developers.google.com/authorized-buyers/rtb/bulk-uploader.',
        ),
      ),
      videoTargeting: v.pipe(
        VideoTargetingSchema,
        v.description('Output only. Video targeting information.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  ),
)

export type MarketplaceTargeting = v.InferOutput<typeof MarketplaceTargetingSchema>

export const DealSchema = v.pipe(
  v.partial(
    v.object({
      billedBuyer: v.pipe(
        v.string(),
        v.description(
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      buyer: v.pipe(
        v.string(),
        v.description(
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      client: v.pipe(
        v.string(),
        v.description(
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time of the deal creation.'),
        v.metadata({ readOnly: true }),
      ),
      creativeRequirements: v.pipe(
        CreativeRequirementsSchema,
        v.description('Output only. Metadata about the creatives of this deal.'),
        v.metadata({ readOnly: true }),
      ),
      dealType: v.pipe(
        v.picklist([
          'DEAL_TYPE_UNSPECIFIED',
          'PREFERRED_DEAL',
          'PRIVATE_AUCTION',
          'PROGRAMMATIC_GUARANTEED',
        ]),
        v.description('Output only. Type of deal.'),
        v.metadata({ readOnly: true }),
      ),
      deliveryControl: v.pipe(
        DeliveryControlSchema,
        v.description('Output only. Specifies the pacing set by the publisher.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Output only. Free text description for the deal terms.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      estimatedGrossSpend: v.pipe(
        MoneySchema,
        v.description(
          'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
        ),
      ),
      flightEndTime: v.pipe(
        v.string(),
        v.description(
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
        ),
      ),
      flightStartTime: v.pipe(
        v.string(),
        v.description(
          'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
        ),
      ),
      preferredDealTerms: v.pipe(
        PreferredDealTermsSchema,
        v.description('The terms for preferred deals.'),
      ),
      privateAuctionTerms: v.pipe(
        PrivateAuctionTermsSchema,
        v.description('The terms for private auction deals.'),
      ),
      programmaticGuaranteedTerms: v.pipe(
        ProgrammaticGuaranteedTermsSchema,
        v.description('The terms for programmatic guaranteed deals.'),
      ),
      proposalRevision: v.pipe(
        v.string(),
        v.description(
          'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publisherProfile: v.pipe(
        v.string(),
        v.description(
          'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
        ),
      ),
      sellerTimeZone: v.pipe(
        TimeZoneSchema,
        v.description(
          'Output only. Time zone of the seller used to mark the boundaries of a day for daypart targeting and CPD billing.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targeting: v.pipe(
        MarketplaceTargetingSchema,
        v.description(
          'Specifies the subset of inventory targeted by the deal. Can be updated by the buyer before the deal is finalized.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the deal was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
  ),
)

export type Deal = v.InferOutput<typeof DealSchema>

export const UpdateDealRequestSchema = v.pipe(
  v.partial(
    v.object({
      deal: v.pipe(
        DealSchema,
        v.description(
          "Required. The deal to update. The deal's `name` field is used to identify the deal to be updated. Note: proposal_revision will have to be provided within the resource or else an error will be thrown. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}",
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
        ),
      ),
    }),
  ),
  v.description('Request message for updating the deal at the given revision number.'),
)

export type UpdateDealRequest = v.InferOutput<typeof UpdateDealRequestSchema>

export const BatchUpdateDealsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(UpdateDealRequestSchema),
        v.description('Required. List of request messages to update deals.'),
      ),
    }),
  ),
  v.description('Request message for batch updating deals.'),
)

export type BatchUpdateDealsRequest = v.InferOutput<typeof BatchUpdateDealsRequestSchema>

export const BatchUpdateDealsResponseSchema = v.pipe(
  v.partial(v.object({ deals: v.pipe(v.array(DealSchema), v.description('Deals updated.')) })),
  v.description('Response message for batch updating deals.'),
)

export type BatchUpdateDealsResponse = v.InferOutput<typeof BatchUpdateDealsResponseSchema>

export const CancelNegotiationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to cancel an ongoing negotiation.'),
)

export type CancelNegotiationRequest = v.InferOutput<typeof CancelNegotiationRequestSchema>

export const ClientSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      partnerClientId: v.pipe(
        v.string(),
        v.description(
          'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
        ),
      ),
      role: v.pipe(
        v.picklist([
          'CLIENT_ROLE_UNSPECIFIED',
          'CLIENT_DEAL_VIEWER',
          'CLIENT_DEAL_NEGOTIATOR',
          'CLIENT_DEAL_APPROVER',
        ]),
        v.description(
          'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
        ),
      ),
      sellerVisible: v.pipe(
        v.boolean(),
        v.description('Whether the client will be visible to sellers.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']),
        v.description('Output only. The state of the client.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
  ),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientUserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          "Required. The client user's email address that has to be unique across all users for the same client.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'INACTIVE']),
        v.description('Output only. The state of the client user.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
  ),
)

export type ClientUser = v.InferOutput<typeof ClientUserSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display_name of the contact.')),
      email: v.pipe(v.string(), v.description('Email address for the contact.')),
    }),
  ),
  v.description('Contains information on how a buyer or seller can be reached.'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DeactivateClientRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for disabling a client.'),
)

export type DeactivateClientRequest = v.InferOutput<typeof DeactivateClientRequestSchema>

export const DeactivateClientUserRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for deactivating a client user.'),
)

export type DeactivateClientUserRequest = v.InferOutput<typeof DeactivateClientUserRequestSchema>

export const DealPausingInfoSchema = v.pipe(
  v.partial(
    v.object({
      pauseReason: v.pipe(
        v.string(),
        v.description('The reason for the pausing of the deal; empty for active deals.'),
      ),
      pauseRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('The party that first paused the deal; unspecified for active deals.'),
      ),
      pausingConsented: v.pipe(
        v.boolean(),
        v.description('Whether pausing is consented between buyer and seller for the deal.'),
      ),
    }),
  ),
  v.description('Information related to deal pausing.'),
)

export type DealPausingInfo = v.InferOutput<typeof DealPausingInfoSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const RtbMetricsSchema = v.pipe(
  v.partial(
    v.object({
      adImpressions7Days: v.pipe(v.string(), v.description('Ad impressions in last 7 days.')),
      bidRate7Days: v.pipe(
        v.number(),
        v.description('Bid rate in last 7 days, calculated by (bids / bid requests).'),
      ),
      bidRequests7Days: v.pipe(v.string(), v.description('Bid requests in last 7 days.')),
      bids7Days: v.pipe(v.string(), v.description('Bids in last 7 days.')),
      filteredBidRate7Days: v.pipe(
        v.number(),
        v.description('Filtered bid rate in last 7 days, calculated by (filtered bids / bids).'),
      ),
      mustBidRateCurrentMonth: v.pipe(
        v.number(),
        v.description('Must bid rate for current month.'),
      ),
    }),
  ),
  v.description(
    'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
  ),
)

export type RtbMetrics = v.InferOutput<typeof RtbMetricsSchema>

export const FinalizedDealSchema = v.pipe(
  v.partial(
    v.object({
      deal: v.pipe(
        DealSchema,
        v.description(
          'A copy of the Deal made upon finalization. During renegotiation, this will reflect the last finalized deal before renegotiation was initiated.',
        ),
      ),
      dealPausingInfo: v.pipe(
        DealPausingInfoSchema,
        v.description('Information related to deal pausing for the deal.'),
      ),
      dealServingStatus: v.pipe(
        v.picklist([
          'DEAL_SERVING_STATUS_UNSPECIFIED',
          'ACTIVE',
          'ENDED',
          'PAUSED_BY_BUYER',
          'PAUSED_BY_SELLER',
        ]),
        v.description('Serving status of the deal.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
        ),
      ),
      readyToServe: v.pipe(
        v.boolean(),
        v.description('Whether the Programmatic Guaranteed deal is ready for serving.'),
      ),
      rtbMetrics: v.pipe(
        RtbMetricsSchema,
        v.description('Real-time bidding metrics for this deal.'),
      ),
    }),
  ),
  v.description(
    "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
  ),
)

export type FinalizedDeal = v.InferOutput<typeof FinalizedDealSchema>

export const ListAuctionPackagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      auctionPackages: v.pipe(
        v.array(AuctionPackageSchema),
        v.description('The list of auction packages.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for listing auction packages.'),
)

export type ListAuctionPackagesResponse = v.InferOutput<typeof ListAuctionPackagesResponseSchema>

export const ListClientUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientUsers: v.pipe(
        v.array(ClientUserSchema),
        v.description('The returned list of client users.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for the list method.'),
)

export type ListClientUsersResponse = v.InferOutput<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.pipe(v.array(ClientSchema), v.description('The returned list of clients.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for the list method.'),
)

export type ListClientsResponse = v.InferOutput<typeof ListClientsResponseSchema>

export const ListDealsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deals: v.pipe(v.array(DealSchema), v.description('The list of deals.')),
      nextPageToken: v.pipe(v.string(), v.description('Token to fetch the next page of results.')),
    }),
  ),
  v.description('Response message for listing deals in a proposal.'),
)

export type ListDealsResponse = v.InferOutput<typeof ListDealsResponseSchema>

export const ListFinalizedDealsResponseSchema = v.pipe(
  v.partial(
    v.object({
      finalizedDeals: v.pipe(
        v.array(FinalizedDealSchema),
        v.description('The list of finalized deals.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Token to fetch the next page of results.')),
    }),
  ),
  v.description('Response message for listing finalized deals.'),
)

export type ListFinalizedDealsResponse = v.InferOutput<typeof ListFinalizedDealsResponseSchema>

export const PrivateDataSchema = v.pipe(
  v.partial(
    v.object({
      referenceId: v.pipe(
        v.string(),
        v.description(
          'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
        ),
      ),
    }),
  ),
  v.description('Buyers are allowed to store certain types of private data in a proposal or deal.'),
)

export type PrivateData = v.InferOutput<typeof PrivateDataSchema>

export const ProposalSchema = v.pipe(
  v.partial(
    v.object({
      billedBuyer: v.pipe(
        v.string(),
        v.description(
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      buyer: v.pipe(
        v.string(),
        v.description(
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      buyerContacts: v.pipe(
        v.array(ContactSchema),
        v.description('Contact information for the buyer.'),
      ),
      buyerPrivateData: v.pipe(
        PrivateDataSchema,
        v.description('Buyer private data (hidden from seller).'),
      ),
      client: v.pipe(
        v.string(),
        v.description(
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      dealType: v.pipe(
        v.picklist([
          'DEAL_TYPE_UNSPECIFIED',
          'PREFERRED_DEAL',
          'PRIVATE_AUCTION',
          'PROGRAMMATIC_GUARANTEED',
        ]),
        v.description('Output only. Type of deal the proposal contains.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isRenegotiating: v.pipe(
        v.boolean(),
        v.description(
          'Output only. True if the proposal was previously finalized and is now being renegotiated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdaterOrCommentorRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description(
          'Output only. The role of the last user that either updated the proposal or left a comment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
        ),
      ),
      notes: v.pipe(
        v.array(NoteSchema),
        v.description('A list of notes from the buyer and the seller attached to this proposal.'),
      ),
      originatorRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('Output only. Indicates whether the buyer/seller created the proposal.'),
        v.metadata({ readOnly: true }),
      ),
      pausingConsented: v.pipe(
        v.boolean(),
        v.description(
          'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
        ),
      ),
      proposalRevision: v.pipe(
        v.string(),
        v.description(
          'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publisherProfile: v.pipe(
        v.string(),
        v.description(
          'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      sellerContacts: v.pipe(
        v.array(ContactSchema),
        v.description('Output only. Contact information for the seller.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'BUYER_REVIEW_REQUESTED',
          'SELLER_REVIEW_REQUESTED',
          'BUYER_ACCEPTANCE_REQUESTED',
          'FINALIZED',
          'TERMINATED',
        ]),
        v.description('Output only. Indicates the state of the proposal.'),
        v.metadata({ readOnly: true }),
      ),
      termsAndConditions: v.pipe(
        v.string(),
        v.description(
          'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the proposal was last revised.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
  ),
)

export type Proposal = v.InferOutput<typeof ProposalSchema>

export const ListProposalsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      proposals: v.pipe(v.array(ProposalSchema), v.description('The list of proposals.')),
    }),
  ),
  v.description('Response message for listing proposals.'),
)

export type ListProposalsResponse = v.InferOutput<typeof ListProposalsResponseSchema>

export const PublisherProfileMobileApplicationSchema = v.pipe(
  v.partial(
    v.object({
      appStore: v.pipe(
        v.picklist([
          'APP_STORE_TYPE_UNSPECIFIED',
          'APPLE_ITUNES',
          'GOOGLE_PLAY',
          'ROKU',
          'AMAZON_FIRE_TV',
          'PLAYSTATION',
          'XBOX',
          'SAMSUNG_TV',
          'AMAZON',
          'OPPO',
          'SAMSUNG',
          'VIVO',
          'XIAOMI',
        ]),
        v.description(
          'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
        ),
      ),
      externalAppId: v.pipe(
        v.string(),
        v.description(
          'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the app.')),
    }),
  ),
  v.description('A mobile application that contains a external app ID, name, and app store.'),
)

export type PublisherProfileMobileApplication = v.InferOutput<
  typeof PublisherProfileMobileApplicationSchema
>

export const PublisherProfileSchema = v.pipe(
  v.partial(
    v.object({
      audienceDescription: v.pipe(
        v.string(),
        v.description("Description on the publisher's audience."),
      ),
      directDealsContact: v.pipe(
        v.string(),
        v.description(
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
        ),
      ),
      domains: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
        ),
      ),
      isParent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
        ),
      ),
      logoUrl: v.pipe(
        v.string(),
        v.description(
          'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
        ),
      ),
      mediaKitUrl: v.pipe(
        v.string(),
        v.description('URL to additional marketing and sales materials.'),
      ),
      mobileApps: v.pipe(
        v.array(PublisherProfileMobileApplicationSchema),
        v.description(
          'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
        ),
      ),
      overview: v.pipe(v.string(), v.description('Overview of the publisher.')),
      pitchStatement: v.pipe(
        v.string(),
        v.description(
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
        ),
      ),
      programmaticDealsContact: v.pipe(
        v.string(),
        v.description(
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
        ),
      ),
      publisherCode: v.pipe(
        v.string(),
        v.description(
          "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
        ),
      ),
      samplePageUrl: v.pipe(v.string(), v.description('URL to a sample content page.')),
      topHeadlines: v.pipe(
        v.array(v.string()),
        v.description(
          'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
        ),
      ),
    }),
  ),
  v.description(
    'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
  ),
)

export type PublisherProfile = v.InferOutput<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Token to fetch the next page of results.')),
      publisherProfiles: v.pipe(
        v.array(PublisherProfileSchema),
        v.description('The list of matching publisher profiles.'),
      ),
    }),
  ),
  v.description('Response message for profiles visible to the buyer.'),
)

export type ListPublisherProfilesResponse = v.InferOutput<
  typeof ListPublisherProfilesResponseSchema
>

export const PauseFinalizedDealRequestSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
        ),
      ),
    }),
  ),
  v.description('Request message for pausing a finalized deal.'),
)

export type PauseFinalizedDealRequest = v.InferOutput<typeof PauseFinalizedDealRequestSchema>

export const ResumeFinalizedDealRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for resuming a finalized deal.'),
)

export type ResumeFinalizedDealRequest = v.InferOutput<typeof ResumeFinalizedDealRequestSchema>

export const SendRfpRequestSchema = v.pipe(
  v.partial(
    v.object({
      buyerContacts: v.pipe(
        v.array(ContactSchema),
        v.description('Contact information for the buyer.'),
      ),
      client: v.pipe(
        v.string(),
        v.description(
          'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. The display name of the proposal being created by this RFP.'),
      ),
      estimatedGrossSpend: v.pipe(
        MoneySchema,
        v.description(
          'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
        ),
      ),
      flightEndTime: v.pipe(
        v.string(),
        v.description(
          'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
        ),
      ),
      flightStartTime: v.pipe(
        v.string(),
        v.description(
          'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
        ),
      ),
      geoTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description('Geo criteria IDs to be targeted. Refer to Geo tables.'),
      ),
      inventorySizeTargeting: v.pipe(
        InventorySizeTargetingSchema,
        v.description('Inventory sizes to be targeted.'),
      ),
      note: v.pipe(
        v.string(),
        v.description(
          'A message that is sent to the publisher. Maximum length is 1024 characters.',
        ),
      ),
      preferredDealTerms: v.pipe(
        PreferredDealTermsSchema,
        v.description('The terms for preferred deals.'),
      ),
      programmaticGuaranteedTerms: v.pipe(
        ProgrammaticGuaranteedTermsSchema,
        v.description('The terms for programmatic guaranteed deals.'),
      ),
      publisherProfile: v.pipe(
        v.string(),
        v.description(
          'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
        ),
      ),
    }),
  ),
  v.description(
    'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
  ),
)

export type SendRfpRequest = v.InferOutput<typeof SendRfpRequestSchema>

export const SetReadyToServeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for setting ready to serve for a finalized deal.'),
)

export type SetReadyToServeRequest = v.InferOutput<typeof SetReadyToServeRequestSchema>

export const SubscribeAuctionPackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for SubscribeAuctionPackage.'),
)

export type SubscribeAuctionPackageRequest = v.InferOutput<
  typeof SubscribeAuctionPackageRequestSchema
>

export const SubscribeClientsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
        ),
      ),
    }),
  ),
  v.description('Request message for SubscribeAuctionPackageClients.'),
)

export type SubscribeClientsRequest = v.InferOutput<typeof SubscribeClientsRequestSchema>

export const UnsubscribeAuctionPackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for UnsubscribeAuctionPackage.'),
)

export type UnsubscribeAuctionPackageRequest = v.InferOutput<
  typeof UnsubscribeAuctionPackageRequestSchema
>

export const UnsubscribeClientsRequestSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
        ),
      ),
    }),
  ),
  v.description('Request message for UnsubscribeAuctionPackage.'),
)

export type UnsubscribeClientsRequest = v.InferOutput<typeof UnsubscribeClientsRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/authorized-buyers-marketplace':
          'See, create, edit, and delete your Authorized Buyers Marketplace entities.',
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
        'https://www.googleapis.com/auth/authorized-buyers-marketplace':
          'See, create, edit, and delete your Authorized Buyers Marketplace entities.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1AuctionPackageSubscribeClientsHandler = defineHandler({
  param: v.object({ auctionPackage: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SubscribeClientsRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1AuctionPackageUnsubscribeClientsHandler = defineHandler({
  param: v.object({ auctionPackage: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UnsubscribeClientsRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1BuyerProposalsSendRfpHandler = defineHandler({
  param: v.object({ buyer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SendRfpRequestSchema,
  response: ProposalSchema,
})

export const postV1DealAddCreativeHandler = defineHandler({
  param: v.object({ deal: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddCreativeRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1DealSetReadyToServeHandler = defineHandler({
  param: v.object({ deal: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetReadyToServeRequestSchema,
  response: FinalizedDealSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PublisherProfileSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: DealSchema,
  response: DealSchema,
})

export const postV1NameAcceptHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AcceptProposalRequestSchema,
  response: ProposalSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ActivateClientUserRequestSchema,
  response: ClientUserSchema,
})

export const postV1NameDeactivateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DeactivateClientUserRequestSchema,
  response: ClientUserSchema,
})

export const postV1NamePauseHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PauseFinalizedDealRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1NameResumeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResumeFinalizedDealRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1NameSubscribeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SubscribeAuctionPackageRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1NameUnsubscribeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UnsubscribeAuctionPackageRequestSchema,
  response: AuctionPackageSchema,
})

export const getV1ParentAuctionPackagesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAuctionPackagesResponseSchema,
})

export const getV1ParentClientsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListClientsResponseSchema,
})

export const postV1ParentClientsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ClientSchema,
  response: ClientSchema,
})

export const getV1ParentDealsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDealsResponseSchema,
})

export const postV1ParentDealsBatchUpdateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchUpdateDealsRequestSchema,
  response: BatchUpdateDealsResponseSchema,
})

export const getV1ParentFinalizedDealsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListFinalizedDealsResponseSchema,
})

export const getV1ParentProposalsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListProposalsResponseSchema,
})

export const getV1ParentPublisherProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPublisherProfilesResponseSchema,
})

export const getV1ParentUsersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListClientUsersResponseSchema,
})

export const postV1ParentUsersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ClientUserSchema,
  response: ClientUserSchema,
})

export const postV1ProposalAddNoteHandler = defineHandler({
  param: v.object({ proposal: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddNoteRequestSchema,
  response: ProposalSchema,
})

export const postV1ProposalCancelNegotiationHandler = defineHandler({
  param: v.object({ proposal: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelNegotiationRequestSchema,
  response: ProposalSchema,
})
