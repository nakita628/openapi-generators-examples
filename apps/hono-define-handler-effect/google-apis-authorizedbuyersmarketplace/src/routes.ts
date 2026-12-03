import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceptProposalRequestSchema = Schema.Struct({
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last known client revision number of the proposal.',
    }),
  ),
}).annotate({
  description:
    'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
})

export type AcceptProposalRequest = Schema.Schema.Type<typeof AcceptProposalRequestSchema>

export const ActivateClientRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for activating a client.',
})

export type ActivateClientRequest = Schema.Schema.Type<typeof ActivateClientRequestSchema>

export const ActivateClientUserRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for activating a client user.',
})

export type ActivateClientUserRequest = Schema.Schema.Type<typeof ActivateClientUserRequestSchema>

export const AdSizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID']).annotate({
      description: 'The type of the ad slot size.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
    }),
  ),
}).annotate({ description: 'Represents size of a single ad slot, or a creative.' })

export type AdSize = Schema.Schema.Type<typeof AdSizeSchema>

export const AddCreativeRequestSchema = Schema.Struct({
  creative: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
    }),
  ),
}).annotate({
  description:
    'Request message for adding creative to be used in the bidding process for the finalized deal.',
})

export type AddCreativeRequest = Schema.Schema.Type<typeof AddCreativeRequestSchema>

export const NoteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When this note was created.',
      readOnly: true,
    }),
  ),
  creatorRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'Output only. The role who created the note.',
      readOnly: true,
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text of the note. Maximum length is 1024 characters.',
    }),
  ),
}).annotate({
  description:
    'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
})

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const AddNoteRequestSchema = Schema.Struct({
  note: Schema.optionalKey(NoteSchema.annotate({ description: 'The note to add.' })),
}).annotate({ description: 'Request to add a note.' })

export type AddNoteRequest = Schema.Schema.Type<typeof AddNoteRequestSchema>

export const AuctionPackageSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the auction package was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A description of the auction package.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display_name assigned to the auction package.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
    }),
  ),
  subscribedClients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
})

export type AuctionPackage = Schema.Schema.Type<typeof AuctionPackageSchema>

export const CreativeRequirementsSchema = Schema.Struct({
  creativeFormat: Schema.optionalKey(
    Schema.Literals(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO']).annotate({
      description:
        'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
      readOnly: true,
    }),
  ),
  creativePreApprovalPolicy: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED',
      'SELLER_PRE_APPROVAL_REQUIRED',
      'SELLER_PRE_APPROVAL_NOT_REQUIRED',
    ]).annotate({
      description: 'Output only. Specifies the creative pre-approval policy.',
      readOnly: true,
    }),
  ),
  creativeSafeFrameCompatibility: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED',
      'COMPATIBLE',
      'INCOMPATIBLE',
    ]).annotate({
      description: 'Output only. Specifies whether the creative is safeFrame compatible.',
      readOnly: true,
    }),
  ),
  maxAdDurationMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
      readOnly: true,
    }),
  ),
  programmaticCreativeSource: Schema.optionalKey(
    Schema.Literals([
      'PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED',
      'ADVERTISER',
      'PUBLISHER',
    ]).annotate({
      description:
        'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
      readOnly: true,
    }),
  ),
  skippableAdType: Schema.optionalKey(
    Schema.Literals([
      'SKIPPABLE_AD_TYPE_UNSPECIFIED',
      'SKIPPABLE',
      'INSTREAM_SELECT',
      'NOT_SKIPPABLE',
      'ANY',
    ]).annotate({
      description:
        'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message captures data about the creatives in the deal.' })

export type CreativeRequirements = Schema.Schema.Type<typeof CreativeRequirementsSchema>

export const FrequencyCapSchema = Schema.Struct({
  maxImpressions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of impressions that can be served to a user within the specified time period.',
    }),
  ),
  timeUnitType: Schema.optionalKey(
    Schema.Literals([
      'TIME_UNIT_TYPE_UNSPECIFIED',
      'MINUTE',
      'HOUR',
      'DAY',
      'WEEK',
      'MONTH',
      'LIFETIME',
      'POD',
      'STREAM',
    ]).annotate({
      description:
        'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
    }),
  ),
  timeUnitsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
    }),
  ),
}).annotate({
  description: 'Message contains details about publisher-set frequency caps of the delivery.',
})

export type FrequencyCap = Schema.Schema.Type<typeof FrequencyCapSchema>

export const DeliveryControlSchema = Schema.Struct({
  companionDeliveryType: Schema.optionalKey(
    Schema.Literals([
      'COMPANION_DELIVERY_TYPE_UNSPECIFIED',
      'DELIVERY_OPTIONAL',
      'DELIVERY_AT_LEAST_ONE',
      'DELIVERY_ALL',
    ]).annotate({
      description: 'Output only. Specifies roadblocking in a main companion lineitem.',
      readOnly: true,
    }),
  ),
  creativeRotationType: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_ROTATION_TYPE_UNSPECIFIED',
      'ROTATION_EVEN',
      'ROTATION_OPTIMIZED',
      'ROTATION_MANUAL',
      'ROTATION_SEQUENTIAL',
    ]).annotate({
      description:
        'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
      readOnly: true,
    }),
  ),
  deliveryRateType: Schema.optionalKey(
    Schema.Literals([
      'DELIVERY_RATE_TYPE_UNSPECIFIED',
      'EVENLY',
      'FRONT_LOADED',
      'AS_FAST_AS_POSSIBLE',
    ]).annotate({
      description: 'Output only. Specifies how the impression delivery will be paced.',
      readOnly: true,
    }),
  ),
  frequencyCap: Schema.optionalKey(
    Schema.Array(FrequencyCapSchema).annotate({
      description:
        'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
      readOnly: true,
    }),
  ),
  roadblockingType: Schema.optionalKey(
    Schema.Literals([
      'ROADBLOCKING_TYPE_UNSPECIFIED',
      'ONLY_ONE',
      'ONE_OR_MORE',
      'AS_MANY_AS_POSSIBLE',
      'ALL_ROADBLOCK',
      'CREATIVE_SET',
    ]).annotate({
      description: 'Output only. Specifies the roadblocking type in display creatives.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message contains details about how the deal will be paced.' })

export type DeliveryControl = Schema.Schema.Type<typeof DeliveryControlSchema>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const PriceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The actual price with currency specified.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'CPM', 'CPD']).annotate({
      description: 'The pricing type for the deal.',
    }),
  ),
}).annotate({ description: 'Represents a price and a pricing type for a deal.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const PreferredDealTermsSchema = Schema.Struct({
  fixedPrice: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Fixed price for the deal.' }),
  ),
}).annotate({ description: 'Pricing terms for Preferred Deals.' })

export type PreferredDealTerms = Schema.Schema.Type<typeof PreferredDealTermsSchema>

export const PrivateAuctionTermsSchema = Schema.Struct({
  floorPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The minimum price buyer has to bid to compete in the private auction.',
    }),
  ),
  openAuctionAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Pricing terms for Private Auctions.' })

export type PrivateAuctionTerms = Schema.Schema.Type<typeof PrivateAuctionTermsSchema>

export const ProgrammaticGuaranteedTermsSchema = Schema.Struct({
  fixedPrice: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Fixed price for the deal.' }),
  ),
  guaranteedLooks: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of guaranteed looks.' }),
  ),
  impressionCap: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
    }),
  ),
  minimumDailyLooks: Schema.optionalKey(
    Schema.String.annotate({ description: 'Daily minimum looks for CPD deal types.' }),
  ),
  percentShareOfVoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
    }),
  ),
  reservationType: Schema.optionalKey(
    Schema.Literals(['RESERVATION_TYPE_UNSPECIFIED', 'STANDARD', 'SPONSORSHIP']).annotate({
      description:
        'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
    }),
  ),
}).annotate({ description: 'Pricing terms for Programmatic Guaranteed Deals.' })

export type ProgrammaticGuaranteedTerms = Schema.Schema.Type<
  typeof ProgrammaticGuaranteedTermsSchema
>

export const TimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const DayPartSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Day of week for the period.' }),
  ),
  endTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
    }),
  ),
}).annotate({ description: 'Defines targeting for a period of time on a specific week day.' })

export type DayPart = Schema.Schema.Type<typeof DayPartSchema>

export const DayPartTargetingSchema = Schema.Struct({
  dayParts: Schema.optionalKey(
    Schema.Array(DayPartSchema).annotate({ description: 'The targeted weekdays and times' }),
  ),
  timeZoneType: Schema.optionalKey(
    Schema.Literals(['TIME_ZONE_TYPE_UNSPECIFIED', 'SELLER', 'USER']).annotate({
      description: 'The time zone type of the day parts',
    }),
  ),
}).annotate({ description: 'Represents Daypart targeting.' })

export type DayPartTargeting = Schema.Schema.Type<typeof DayPartTargetingSchema>

export const CriteriaTargetingSchema = Schema.Struct({
  excludedCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of numeric IDs to be excluded.' }),
  ),
  targetedCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of numeric IDs to be included.' }),
  ),
}).annotate({
  description:
    'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
})

export type CriteriaTargeting = Schema.Schema.Type<typeof CriteriaTargetingSchema>

export const InventorySizeTargetingSchema = Schema.Struct({
  excludedInventorySizes: Schema.optionalKey(
    Schema.Array(AdSizeSchema).annotate({
      description: 'A list of inventory sizes to be excluded.',
    }),
  ),
  targetedInventorySizes: Schema.optionalKey(
    Schema.Array(AdSizeSchema).annotate({
      description: 'A list of inventory sizes to be included.',
    }),
  ),
}).annotate({
  description: 'Represents the size of an ad unit that can be targeted on a bid request.',
})

export type InventorySizeTargeting = Schema.Schema.Type<typeof InventorySizeTargetingSchema>

export const InventoryTypeTargetingSchema = Schema.Struct({
  inventoryTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['INVENTORY_TYPE_UNSPECIFIED', 'BROWSER', 'MOBILE_APP', 'VIDEO_PLAYER']),
    ).annotate({ description: 'The list of targeted inventory types for the bid request.' }),
  ),
}).annotate({ description: 'Targeting of the inventory types a bid request can originate from.' })

export type InventoryTypeTargeting = Schema.Schema.Type<typeof InventoryTypeTargetingSchema>

export const FirstPartyMobileApplicationTargetingSchema = Schema.Struct({
  excludedAppIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of application IDs to be excluded.',
    }),
  ),
  targetedAppIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of application IDs to be included.',
    }),
  ),
}).annotate({
  description:
    'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
})

export type FirstPartyMobileApplicationTargeting = Schema.Schema.Type<
  typeof FirstPartyMobileApplicationTargetingSchema
>

export const MobileApplicationTargetingSchema = Schema.Struct({
  firstPartyTargeting: Schema.optionalKey(
    FirstPartyMobileApplicationTargetingSchema.annotate({
      description:
        'Publisher owned apps to be targeted or excluded by the publisher to display the ads in.',
    }),
  ),
}).annotate({ description: 'Mobile application targeting settings.' })

export type MobileApplicationTargeting = Schema.Schema.Type<typeof MobileApplicationTargetingSchema>

export const UriTargetingSchema = Schema.Struct({
  excludedUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of URLs to be excluded.' }),
  ),
  targetedUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of URLs to be included.' }),
  ),
}).annotate({
  description:
    "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
})

export type UriTargeting = Schema.Schema.Type<typeof UriTargetingSchema>

export const PlacementTargetingSchema = Schema.Struct({
  mobileApplicationTargeting: Schema.optionalKey(
    MobileApplicationTargetingSchema.annotate({
      description:
        "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
    }),
  ),
  uriTargeting: Schema.optionalKey(
    UriTargetingSchema.annotate({ description: 'URLs to be included/excluded.' }),
  ),
}).annotate({
  description:
    "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
})

export type PlacementTargeting = Schema.Schema.Type<typeof PlacementTargetingSchema>

export const OperatingSystemTargetingSchema = Schema.Struct({
  operatingSystemCriteria: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'IDs of operating systems to be included/excluded.',
    }),
  ),
  operatingSystemVersionCriteria: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'IDs of operating system versions to be included/excluded.',
    }),
  ),
}).annotate({ description: 'Represents targeting information for operating systems.' })

export type OperatingSystemTargeting = Schema.Schema.Type<typeof OperatingSystemTargetingSchema>

export const TechnologyTargetingSchema = Schema.Struct({
  deviceCapabilityTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'IDs of device capabilities to be included/excluded.',
    }),
  ),
  deviceCategoryTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'IDs of device categories to be included/excluded.',
    }),
  ),
  operatingSystemTargeting: Schema.optionalKey(
    OperatingSystemTargetingSchema.annotate({
      description: 'Operating system related targeting information.',
    }),
  ),
}).annotate({ description: 'Represents targeting about various types of technology.' })

export type TechnologyTargeting = Schema.Schema.Type<typeof TechnologyTargetingSchema>

export const VideoTargetingSchema = Schema.Struct({
  excludedPositionTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']),
    ).annotate({
      description:
        'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
    }),
  ),
  targetedPositionTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']),
    ).annotate({
      description:
        'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
    }),
  ),
}).annotate({ description: 'Represents targeting information about video.' })

export type VideoTargeting = Schema.Schema.Type<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = Schema.Struct({
  daypartTargeting: Schema.optionalKey(
    DayPartTargetingSchema.annotate({ description: 'Daypart targeting information.' }),
  ),
  geoTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'Output only. Geo criteria IDs to be included/excluded.',
      readOnly: true,
    }),
  ),
  inventorySizeTargeting: Schema.optionalKey(
    InventorySizeTargetingSchema.annotate({
      description: 'Output only. Inventory sizes to be included/excluded.',
      readOnly: true,
    }),
  ),
  inventoryTypeTargeting: Schema.optionalKey(
    InventoryTypeTargetingSchema.annotate({
      description: 'Output only. Inventory type targeting information.',
      readOnly: true,
    }),
  ),
  placementTargeting: Schema.optionalKey(
    PlacementTargetingSchema.annotate({
      description:
        'Output only. Placement targeting information, for example, URL, mobile applications.',
      readOnly: true,
    }),
  ),
  technologyTargeting: Schema.optionalKey(
    TechnologyTargetingSchema.annotate({
      description:
        'Output only. Technology targeting information, for example, operating system, device category.',
      readOnly: true,
    }),
  ),
  userListTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description:
        'Buyer user list targeting information. User lists can be uploaded using https://developers.google.com/authorized-buyers/rtb/bulk-uploader.',
    }),
  ),
  videoTargeting: Schema.optionalKey(
    VideoTargetingSchema.annotate({
      description: 'Output only. Video targeting information.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
})

export type MarketplaceTargeting = Schema.Schema.Type<typeof MarketplaceTargetingSchema>

export const DealSchema = Schema.Struct({
  billedBuyer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
      readOnly: true,
    }),
  ),
  buyer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
      readOnly: true,
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time of the deal creation.',
      readOnly: true,
    }),
  ),
  creativeRequirements: Schema.optionalKey(
    CreativeRequirementsSchema.annotate({
      description: 'Output only. Metadata about the creatives of this deal.',
      readOnly: true,
    }),
  ),
  dealType: Schema.optionalKey(
    Schema.Literals([
      'DEAL_TYPE_UNSPECIFIED',
      'PREFERRED_DEAL',
      'PRIVATE_AUCTION',
      'PROGRAMMATIC_GUARANTEED',
    ]).annotate({ description: 'Output only. Type of deal.', readOnly: true }),
  ),
  deliveryControl: Schema.optionalKey(
    DeliveryControlSchema.annotate({
      description: 'Output only. Specifies the pacing set by the publisher.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Free text description for the deal terms.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
      readOnly: true,
    }),
  ),
  estimatedGrossSpend: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
    }),
  ),
  flightEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
    }),
  ),
  flightStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
    }),
  ),
  preferredDealTerms: Schema.optionalKey(
    PreferredDealTermsSchema.annotate({ description: 'The terms for preferred deals.' }),
  ),
  privateAuctionTerms: Schema.optionalKey(
    PrivateAuctionTermsSchema.annotate({ description: 'The terms for private auction deals.' }),
  ),
  programmaticGuaranteedTerms: Schema.optionalKey(
    ProgrammaticGuaranteedTermsSchema.annotate({
      description: 'The terms for programmatic guaranteed deals.',
    }),
  ),
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
      readOnly: true,
    }),
  ),
  publisherProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
    }),
  ),
  sellerTimeZone: Schema.optionalKey(
    TimeZoneSchema.annotate({
      description:
        'Output only. Time zone of the seller used to mark the boundaries of a day for daypart targeting and CPD billing.',
      readOnly: true,
    }),
  ),
  targeting: Schema.optionalKey(
    MarketplaceTargetingSchema.annotate({
      description:
        'Specifies the subset of inventory targeted by the deal. Can be updated by the buyer before the deal is finalized.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the deal was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
})

export type Deal = Schema.Schema.Type<typeof DealSchema>

export const UpdateDealRequestSchema = Schema.Struct({
  deal: Schema.optionalKey(
    DealSchema.annotate({
      description:
        "Required. The deal to update. The deal's `name` field is used to identify the deal to be updated. Note: proposal_revision will have to be provided within the resource or else an error will be thrown. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}",
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
    }),
  ),
}).annotate({ description: 'Request message for updating the deal at the given revision number.' })

export type UpdateDealRequest = Schema.Schema.Type<typeof UpdateDealRequestSchema>

export const BatchUpdateDealsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateDealRequestSchema).annotate({
      description: 'Required. List of request messages to update deals.',
    }),
  ),
}).annotate({ description: 'Request message for batch updating deals.' })

export type BatchUpdateDealsRequest = Schema.Schema.Type<typeof BatchUpdateDealsRequestSchema>

export const BatchUpdateDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(Schema.Array(DealSchema).annotate({ description: 'Deals updated.' })),
}).annotate({ description: 'Response message for batch updating deals.' })

export type BatchUpdateDealsResponse = Schema.Schema.Type<typeof BatchUpdateDealsResponseSchema>

export const CancelNegotiationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to cancel an ongoing negotiation.',
})

export type CancelNegotiationRequest = Schema.Schema.Type<typeof CancelNegotiationRequestSchema>

export const ClientSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
      readOnly: true,
    }),
  ),
  partnerClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'CLIENT_ROLE_UNSPECIFIED',
      'CLIENT_DEAL_VIEWER',
      'CLIENT_DEAL_NEGOTIATOR',
      'CLIENT_DEAL_APPROVER',
    ]).annotate({
      description:
        'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
    }),
  ),
  sellerVisible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the client will be visible to sellers.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'Output only. The state of the client.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientUserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The client user's email address that has to be unique across all users for the same client.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'Output only. The state of the client user.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
})

export type ClientUser = Schema.Schema.Type<typeof ClientUserSchema>

export const ContactSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display_name of the contact.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address for the contact.' }),
  ),
}).annotate({ description: 'Contains information on how a buyer or seller can be reached.' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const DeactivateClientRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for disabling a client.',
})

export type DeactivateClientRequest = Schema.Schema.Type<typeof DeactivateClientRequestSchema>

export const DeactivateClientUserRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for deactivating a client user.',
})

export type DeactivateClientUserRequest = Schema.Schema.Type<
  typeof DeactivateClientUserRequestSchema
>

export const DealPausingInfoSchema = Schema.Struct({
  pauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason for the pausing of the deal; empty for active deals.',
    }),
  ),
  pauseRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'The party that first paused the deal; unspecified for active deals.',
    }),
  ),
  pausingConsented: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether pausing is consented between buyer and seller for the deal.',
    }),
  ),
}).annotate({ description: 'Information related to deal pausing.' })

export type DealPausingInfo = Schema.Schema.Type<typeof DealPausingInfoSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const RtbMetricsSchema = Schema.Struct({
  adImpressions7Days: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ad impressions in last 7 days.' }),
  ),
  bidRate7Days: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Bid rate in last 7 days, calculated by (bids / bid requests).',
    }),
  ),
  bidRequests7Days: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bid requests in last 7 days.' }),
  ),
  bids7Days: Schema.optionalKey(Schema.String.annotate({ description: 'Bids in last 7 days.' })),
  filteredBidRate7Days: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Filtered bid rate in last 7 days, calculated by (filtered bids / bids).',
    }),
  ),
  mustBidRateCurrentMonth: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Must bid rate for current month.' }),
  ),
}).annotate({
  description:
    'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
})

export type RtbMetrics = Schema.Schema.Type<typeof RtbMetricsSchema>

export const FinalizedDealSchema = Schema.Struct({
  deal: Schema.optionalKey(
    DealSchema.annotate({
      description:
        'A copy of the Deal made upon finalization. During renegotiation, this will reflect the last finalized deal before renegotiation was initiated.',
    }),
  ),
  dealPausingInfo: Schema.optionalKey(
    DealPausingInfoSchema.annotate({
      description: 'Information related to deal pausing for the deal.',
    }),
  ),
  dealServingStatus: Schema.optionalKey(
    Schema.Literals([
      'DEAL_SERVING_STATUS_UNSPECIFIED',
      'ACTIVE',
      'ENDED',
      'PAUSED_BY_BUYER',
      'PAUSED_BY_SELLER',
    ]).annotate({ description: 'Serving status of the deal.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
    }),
  ),
  readyToServe: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the Programmatic Guaranteed deal is ready for serving.',
    }),
  ),
  rtbMetrics: Schema.optionalKey(
    RtbMetricsSchema.annotate({ description: 'Real-time bidding metrics for this deal.' }),
  ),
}).annotate({
  description:
    "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
})

export type FinalizedDeal = Schema.Schema.Type<typeof FinalizedDealSchema>

export const ListAuctionPackagesResponseSchema = Schema.Struct({
  auctionPackages: Schema.optionalKey(
    Schema.Array(AuctionPackageSchema).annotate({ description: 'The list of auction packages.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for listing auction packages.' })

export type ListAuctionPackagesResponse = Schema.Schema.Type<
  typeof ListAuctionPackagesResponseSchema
>

export const ListClientUsersResponseSchema = Schema.Struct({
  clientUsers: Schema.optionalKey(
    Schema.Array(ClientUserSchema).annotate({ description: 'The returned list of client users.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for the list method.' })

export type ListClientUsersResponse = Schema.Schema.Type<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(ClientSchema).annotate({ description: 'The returned list of clients.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for the list method.' })

export type ListClientsResponse = Schema.Schema.Type<typeof ListClientsResponseSchema>

export const ListDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(DealSchema).annotate({ description: 'The list of deals.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to fetch the next page of results.' }),
  ),
}).annotate({ description: 'Response message for listing deals in a proposal.' })

export type ListDealsResponse = Schema.Schema.Type<typeof ListDealsResponseSchema>

export const ListFinalizedDealsResponseSchema = Schema.Struct({
  finalizedDeals: Schema.optionalKey(
    Schema.Array(FinalizedDealSchema).annotate({ description: 'The list of finalized deals.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to fetch the next page of results.' }),
  ),
}).annotate({ description: 'Response message for listing finalized deals.' })

export type ListFinalizedDealsResponse = Schema.Schema.Type<typeof ListFinalizedDealsResponseSchema>

export const PrivateDataSchema = Schema.Struct({
  referenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
    }),
  ),
}).annotate({
  description: 'Buyers are allowed to store certain types of private data in a proposal or deal.',
})

export type PrivateData = Schema.Schema.Type<typeof PrivateDataSchema>

export const ProposalSchema = Schema.Struct({
  billedBuyer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
      readOnly: true,
    }),
  ),
  buyer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
      readOnly: true,
    }),
  ),
  buyerContacts: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({ description: 'Contact information for the buyer.' }),
  ),
  buyerPrivateData: Schema.optionalKey(
    PrivateDataSchema.annotate({ description: 'Buyer private data (hidden from seller).' }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
      readOnly: true,
    }),
  ),
  dealType: Schema.optionalKey(
    Schema.Literals([
      'DEAL_TYPE_UNSPECIFIED',
      'PREFERRED_DEAL',
      'PRIVATE_AUCTION',
      'PROGRAMMATIC_GUARANTEED',
    ]).annotate({
      description: 'Output only. Type of deal the proposal contains.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
      readOnly: true,
    }),
  ),
  isRenegotiating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True if the proposal was previously finalized and is now being renegotiated.',
      readOnly: true,
    }),
  ),
  lastUpdaterOrCommentorRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description:
        'Output only. The role of the last user that either updated the proposal or left a comment.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(NoteSchema).annotate({
      description: 'A list of notes from the buyer and the seller attached to this proposal.',
    }),
  ),
  originatorRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'Output only. Indicates whether the buyer/seller created the proposal.',
      readOnly: true,
    }),
  ),
  pausingConsented: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
    }),
  ),
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
      readOnly: true,
    }),
  ),
  publisherProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  sellerContacts: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({
      description: 'Output only. Contact information for the seller.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'BUYER_REVIEW_REQUESTED',
      'SELLER_REVIEW_REQUESTED',
      'BUYER_ACCEPTANCE_REQUESTED',
      'FINALIZED',
      'TERMINATED',
    ]).annotate({
      description: 'Output only. Indicates the state of the proposal.',
      readOnly: true,
    }),
  ),
  termsAndConditions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the proposal was last revised.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
})

export type Proposal = Schema.Schema.Type<typeof ProposalSchema>

export const ListProposalsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  proposals: Schema.optionalKey(
    Schema.Array(ProposalSchema).annotate({ description: 'The list of proposals.' }),
  ),
}).annotate({ description: 'Response message for listing proposals.' })

export type ListProposalsResponse = Schema.Schema.Type<typeof ListProposalsResponseSchema>

export const PublisherProfileMobileApplicationSchema = Schema.Struct({
  appStore: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
    }),
  ),
  externalAppId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the app.' })),
}).annotate({
  description: 'A mobile application that contains a external app ID, name, and app store.',
})

export type PublisherProfileMobileApplication = Schema.Schema.Type<
  typeof PublisherProfileMobileApplicationSchema
>

export const PublisherProfileSchema = Schema.Struct({
  audienceDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "Description on the publisher's audience." }),
  ),
  directDealsContact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
    }),
  ),
  isParent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
    }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
    }),
  ),
  mediaKitUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to additional marketing and sales materials.' }),
  ),
  mobileApps: Schema.optionalKey(
    Schema.Array(PublisherProfileMobileApplicationSchema).annotate({
      description:
        'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
    }),
  ),
  overview: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overview of the publisher.' }),
  ),
  pitchStatement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
    }),
  ),
  programmaticDealsContact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
    }),
  ),
  publisherCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
    }),
  ),
  samplePageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to a sample content page.' }),
  ),
  topHeadlines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
    }),
  ),
}).annotate({
  description:
    'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
})

export type PublisherProfile = Schema.Schema.Type<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to fetch the next page of results.' }),
  ),
  publisherProfiles: Schema.optionalKey(
    Schema.Array(PublisherProfileSchema).annotate({
      description: 'The list of matching publisher profiles.',
    }),
  ),
}).annotate({ description: 'Response message for profiles visible to the buyer.' })

export type ListPublisherProfilesResponse = Schema.Schema.Type<
  typeof ListPublisherProfilesResponseSchema
>

export const PauseFinalizedDealRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
    }),
  ),
}).annotate({ description: 'Request message for pausing a finalized deal.' })

export type PauseFinalizedDealRequest = Schema.Schema.Type<typeof PauseFinalizedDealRequestSchema>

export const ResumeFinalizedDealRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for resuming a finalized deal.',
})

export type ResumeFinalizedDealRequest = Schema.Schema.Type<typeof ResumeFinalizedDealRequestSchema>

export const SendRfpRequestSchema = Schema.Struct({
  buyerContacts: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({ description: 'Contact information for the buyer.' }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the proposal being created by this RFP.',
    }),
  ),
  estimatedGrossSpend: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
    }),
  ),
  flightEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
    }),
  ),
  flightStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
    }),
  ),
  geoTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({
      description: 'Geo criteria IDs to be targeted. Refer to Geo tables.',
    }),
  ),
  inventorySizeTargeting: Schema.optionalKey(
    InventorySizeTargetingSchema.annotate({ description: 'Inventory sizes to be targeted.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message that is sent to the publisher. Maximum length is 1024 characters.',
    }),
  ),
  preferredDealTerms: Schema.optionalKey(
    PreferredDealTermsSchema.annotate({ description: 'The terms for preferred deals.' }),
  ),
  programmaticGuaranteedTerms: Schema.optionalKey(
    ProgrammaticGuaranteedTermsSchema.annotate({
      description: 'The terms for programmatic guaranteed deals.',
    }),
  ),
  publisherProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
    }),
  ),
}).annotate({
  description:
    'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
})

export type SendRfpRequest = Schema.Schema.Type<typeof SendRfpRequestSchema>

export const SetReadyToServeRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for setting ready to serve for a finalized deal.',
})

export type SetReadyToServeRequest = Schema.Schema.Type<typeof SetReadyToServeRequestSchema>

export const SubscribeAuctionPackageRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for SubscribeAuctionPackage.',
})

export type SubscribeAuctionPackageRequest = Schema.Schema.Type<
  typeof SubscribeAuctionPackageRequestSchema
>

export const SubscribeClientsRequestSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
    }),
  ),
}).annotate({ description: 'Request message for SubscribeAuctionPackageClients.' })

export type SubscribeClientsRequest = Schema.Schema.Type<typeof SubscribeClientsRequestSchema>

export const UnsubscribeAuctionPackageRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for UnsubscribeAuctionPackage.',
})

export type UnsubscribeAuctionPackageRequest = Schema.Schema.Type<
  typeof UnsubscribeAuctionPackageRequestSchema
>

export const UnsubscribeClientsRequestSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
    }),
  ),
}).annotate({ description: 'Request message for UnsubscribeAuctionPackage.' })

export type UnsubscribeClientsRequest = Schema.Schema.Type<typeof UnsubscribeClientsRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ auctionPackage: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscribeClientsRequestSchema),
  response: Schema.toStandardSchemaV1(AuctionPackageSchema),
})

export const postV1AuctionPackageUnsubscribeClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ auctionPackage: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UnsubscribeClientsRequestSchema),
  response: Schema.toStandardSchemaV1(AuctionPackageSchema),
})

export const postV1BuyerProposalsSendRfpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buyer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendRfpRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV1DealAddCreativeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deal: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddCreativeRequestSchema),
  response: Schema.toStandardSchemaV1(FinalizedDealSchema),
})

export const postV1DealSetReadyToServeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deal: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetReadyToServeRequestSchema),
  response: Schema.toStandardSchemaV1(FinalizedDealSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublisherProfileSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DealSchema),
  response: Schema.toStandardSchemaV1(DealSchema),
})

export const postV1NameAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AcceptProposalRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV1NameActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActivateClientUserRequestSchema),
  response: Schema.toStandardSchemaV1(ClientUserSchema),
})

export const postV1NameDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeactivateClientUserRequestSchema),
  response: Schema.toStandardSchemaV1(ClientUserSchema),
})

export const postV1NamePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PauseFinalizedDealRequestSchema),
  response: Schema.toStandardSchemaV1(FinalizedDealSchema),
})

export const postV1NameResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResumeFinalizedDealRequestSchema),
  response: Schema.toStandardSchemaV1(FinalizedDealSchema),
})

export const postV1NameSubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscribeAuctionPackageRequestSchema),
  response: Schema.toStandardSchemaV1(AuctionPackageSchema),
})

export const postV1NameUnsubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UnsubscribeAuctionPackageRequestSchema),
  response: Schema.toStandardSchemaV1(AuctionPackageSchema),
})

export const getV1ParentAuctionPackagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAuctionPackagesResponseSchema),
})

export const getV1ParentClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClientsResponseSchema),
})

export const postV1ParentClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientSchema),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const getV1ParentDealsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDealsResponseSchema),
})

export const postV1ParentDealsBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateDealsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateDealsResponseSchema),
})

export const getV1ParentFinalizedDealsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFinalizedDealsResponseSchema),
})

export const getV1ParentProposalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListProposalsResponseSchema),
})

export const getV1ParentPublisherProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPublisherProfilesResponseSchema),
})

export const getV1ParentUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClientUsersResponseSchema),
})

export const postV1ParentUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientUserSchema),
  response: Schema.toStandardSchemaV1(ClientUserSchema),
})

export const postV1ProposalAddNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposal: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddNoteRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV1ProposalCancelNegotiationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposal: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelNegotiationRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})
