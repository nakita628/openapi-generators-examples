import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptProposalRequestSchema = z
  .object({
    proposalRevision: z
      .string()
      .meta({ description: 'The last known client revision number of the proposal.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
  })

export type AcceptProposalRequest = z.infer<typeof AcceptProposalRequestSchema>

export const ActivateClientRequestSchema = z
  .object({})
  .meta({ description: 'Request message for activating a client.' })

export type ActivateClientRequest = z.infer<typeof ActivateClientRequestSchema>

export const ActivateClientUserRequestSchema = z
  .object({})
  .meta({ description: 'Request message for activating a client user.' })

export type ActivateClientUserRequest = z.infer<typeof ActivateClientUserRequestSchema>

export const AdSizeSchema = z
  .object({
    height: z
      .string()
      .meta({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID'])
      .meta({ description: 'The type of the ad slot size.' })
      .exactOptional(),
    width: z
      .string()
      .meta({
        description:
          'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents size of a single ad slot, or a creative.' })

export type AdSize = z.infer<typeof AdSizeSchema>

export const AddCreativeRequestSchema = z
  .object({
    creative: z
      .string()
      .meta({
        description:
          'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for adding creative to be used in the bidding process for the finalized deal.',
  })

export type AddCreativeRequest = z.infer<typeof AddCreativeRequestSchema>

export const NoteSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. When this note was created.', readOnly: true })
      .exactOptional(),
    creatorRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({ description: 'Output only. The role who created the note.', readOnly: true })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'The text of the note. Maximum length is 1024 characters.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
  })

export type Note = z.infer<typeof NoteSchema>

export const AddNoteRequestSchema = z
  .object({ note: NoteSchema.meta({ description: 'The note to add.' }).exactOptional() })
  .meta({ description: 'Request to add a note.' })

export type AddNoteRequest = z.infer<typeof AddNoteRequestSchema>

export const AuctionPackageSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the auction package was created.', readOnly: true })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description:
          'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. A description of the auction package.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display_name assigned to the auction package.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
      })
      .exactOptional(),
    subscribedClients: z
      .array(z.string())
      .meta({
        description:
          'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
  })

export type AuctionPackage = z.infer<typeof AuctionPackageSchema>

export const CreativeRequirementsSchema = z
  .object({
    creativeFormat: z
      .enum(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO'])
      .meta({
        description:
          'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
        readOnly: true,
      })
      .exactOptional(),
    creativePreApprovalPolicy: z
      .enum([
        'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED',
        'SELLER_PRE_APPROVAL_REQUIRED',
        'SELLER_PRE_APPROVAL_NOT_REQUIRED',
      ])
      .meta({
        description: 'Output only. Specifies the creative pre-approval policy.',
        readOnly: true,
      })
      .exactOptional(),
    creativeSafeFrameCompatibility: z
      .enum(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'])
      .meta({
        description: 'Output only. Specifies whether the creative is safeFrame compatible.',
        readOnly: true,
      })
      .exactOptional(),
    maxAdDurationMs: z
      .string()
      .meta({
        description:
          'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
        readOnly: true,
      })
      .exactOptional(),
    programmaticCreativeSource: z
      .enum(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER'])
      .meta({
        description:
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
        readOnly: true,
      })
      .exactOptional(),
    skippableAdType: z
      .enum([
        'SKIPPABLE_AD_TYPE_UNSPECIFIED',
        'SKIPPABLE',
        'INSTREAM_SELECT',
        'NOT_SKIPPABLE',
        'ANY',
      ])
      .meta({
        description:
          'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Message captures data about the creatives in the deal.' })

export type CreativeRequirements = z.infer<typeof CreativeRequirementsSchema>

export const FrequencyCapSchema = z
  .object({
    maxImpressions: z
      .int32()
      .meta({
        description:
          'The maximum number of impressions that can be served to a user within the specified time period.',
      })
      .exactOptional(),
    timeUnitType: z
      .enum([
        'TIME_UNIT_TYPE_UNSPECIFIED',
        'MINUTE',
        'HOUR',
        'DAY',
        'WEEK',
        'MONTH',
        'LIFETIME',
        'POD',
        'STREAM',
      ])
      .meta({
        description:
          'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
      })
      .exactOptional(),
    timeUnitsCount: z
      .int32()
      .meta({
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Message contains details about publisher-set frequency caps of the delivery.',
  })

export type FrequencyCap = z.infer<typeof FrequencyCapSchema>

export const DeliveryControlSchema = z
  .object({
    companionDeliveryType: z
      .enum([
        'COMPANION_DELIVERY_TYPE_UNSPECIFIED',
        'DELIVERY_OPTIONAL',
        'DELIVERY_AT_LEAST_ONE',
        'DELIVERY_ALL',
      ])
      .meta({
        description: 'Output only. Specifies roadblocking in a main companion lineitem.',
        readOnly: true,
      })
      .exactOptional(),
    creativeRotationType: z
      .enum([
        'CREATIVE_ROTATION_TYPE_UNSPECIFIED',
        'ROTATION_EVEN',
        'ROTATION_OPTIMIZED',
        'ROTATION_MANUAL',
        'ROTATION_SEQUENTIAL',
      ])
      .meta({
        description:
          'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
        readOnly: true,
      })
      .exactOptional(),
    deliveryRateType: z
      .enum(['DELIVERY_RATE_TYPE_UNSPECIFIED', 'EVENLY', 'FRONT_LOADED', 'AS_FAST_AS_POSSIBLE'])
      .meta({
        description: 'Output only. Specifies how the impression delivery will be paced.',
        readOnly: true,
      })
      .exactOptional(),
    frequencyCap: z
      .array(FrequencyCapSchema)
      .meta({
        description:
          'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
        readOnly: true,
      })
      .exactOptional(),
    roadblockingType: z
      .enum([
        'ROADBLOCKING_TYPE_UNSPECIFIED',
        'ONLY_ONE',
        'ONE_OR_MORE',
        'AS_MANY_AS_POSSIBLE',
        'ALL_ROADBLOCK',
        'CREATIVE_SET',
      ])
      .meta({
        description: 'Output only. Specifies the roadblocking type in display creatives.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Message contains details about how the deal will be paced.' })

export type DeliveryControl = z.infer<typeof DeliveryControlSchema>

export const MoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type Money = z.infer<typeof MoneySchema>

export const PriceSchema = z
  .object({
    amount: MoneySchema.meta({
      description: 'The actual price with currency specified.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'CPM', 'CPD'])
      .meta({ description: 'The pricing type for the deal.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a price and a pricing type for a deal.' })

export type Price = z.infer<typeof PriceSchema>

export const PreferredDealTermsSchema = z
  .object({
    fixedPrice: PriceSchema.meta({ description: 'Fixed price for the deal.' }).exactOptional(),
  })
  .meta({ description: 'Pricing terms for Preferred Deals.' })

export type PreferredDealTerms = z.infer<typeof PreferredDealTermsSchema>

export const PrivateAuctionTermsSchema = z
  .object({
    floorPrice: PriceSchema.meta({
      description: 'The minimum price buyer has to bid to compete in the private auction.',
    }).exactOptional(),
    openAuctionAllowed: z
      .boolean()
      .meta({
        description:
          'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Pricing terms for Private Auctions.' })

export type PrivateAuctionTerms = z.infer<typeof PrivateAuctionTermsSchema>

export const ProgrammaticGuaranteedTermsSchema = z
  .object({
    fixedPrice: PriceSchema.meta({ description: 'Fixed price for the deal.' }).exactOptional(),
    guaranteedLooks: z.string().meta({ description: 'Count of guaranteed looks.' }).exactOptional(),
    impressionCap: z
      .string()
      .meta({
        description:
          'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
      })
      .exactOptional(),
    minimumDailyLooks: z
      .string()
      .meta({ description: 'Daily minimum looks for CPD deal types.' })
      .exactOptional(),
    percentShareOfVoice: z
      .string()
      .meta({
        description:
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
      })
      .exactOptional(),
    reservationType: z
      .enum(['RESERVATION_TYPE_UNSPECIFIED', 'STANDARD', 'SPONSORSHIP'])
      .meta({
        description:
          'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pricing terms for Programmatic Guaranteed Deals.' })

export type ProgrammaticGuaranteedTerms = z.infer<typeof ProgrammaticGuaranteedTermsSchema>

export const TimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const DayPartSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Day of week for the period.' })
      .exactOptional(),
    endTime: TimeOfDaySchema.meta({
      description:
        'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
    }).exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description:
        'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
    }).exactOptional(),
  })
  .meta({ description: 'Defines targeting for a period of time on a specific week day.' })

export type DayPart = z.infer<typeof DayPartSchema>

export const DayPartTargetingSchema = z
  .object({
    dayParts: z
      .array(DayPartSchema)
      .meta({ description: 'The targeted weekdays and times' })
      .exactOptional(),
    timeZoneType: z
      .enum(['TIME_ZONE_TYPE_UNSPECIFIED', 'SELLER', 'USER'])
      .meta({ description: 'The time zone type of the day parts' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Daypart targeting.' })

export type DayPartTargeting = z.infer<typeof DayPartTargetingSchema>

export const CriteriaTargetingSchema = z
  .object({
    excludedCriteriaIds: z
      .array(z.string())
      .meta({ description: 'A list of numeric IDs to be excluded.' })
      .exactOptional(),
    targetedCriteriaIds: z
      .array(z.string())
      .meta({ description: 'A list of numeric IDs to be included.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
  })

export type CriteriaTargeting = z.infer<typeof CriteriaTargetingSchema>

export const InventorySizeTargetingSchema = z
  .object({
    excludedInventorySizes: z
      .array(AdSizeSchema)
      .meta({ description: 'A list of inventory sizes to be excluded.' })
      .exactOptional(),
    targetedInventorySizes: z
      .array(AdSizeSchema)
      .meta({ description: 'A list of inventory sizes to be included.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the size of an ad unit that can be targeted on a bid request.' })

export type InventorySizeTargeting = z.infer<typeof InventorySizeTargetingSchema>

export const InventoryTypeTargetingSchema = z
  .object({
    inventoryTypes: z
      .array(z.enum(['INVENTORY_TYPE_UNSPECIFIED', 'BROWSER', 'MOBILE_APP', 'VIDEO_PLAYER']))
      .meta({ description: 'The list of targeted inventory types for the bid request.' })
      .exactOptional(),
  })
  .meta({ description: 'Targeting of the inventory types a bid request can originate from.' })

export type InventoryTypeTargeting = z.infer<typeof InventoryTypeTargetingSchema>

export const FirstPartyMobileApplicationTargetingSchema = z
  .object({
    excludedAppIds: z
      .array(z.string())
      .meta({ description: 'A list of application IDs to be excluded.' })
      .exactOptional(),
    targetedAppIds: z
      .array(z.string())
      .meta({ description: 'A list of application IDs to be included.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
  })

export type FirstPartyMobileApplicationTargeting = z.infer<
  typeof FirstPartyMobileApplicationTargetingSchema
>

export const MobileApplicationTargetingSchema = z
  .object({
    firstPartyTargeting: FirstPartyMobileApplicationTargetingSchema.meta({
      description:
        'Publisher owned apps to be targeted or excluded by the publisher to display the ads in.',
    }).exactOptional(),
  })
  .meta({ description: 'Mobile application targeting settings.' })

export type MobileApplicationTargeting = z.infer<typeof MobileApplicationTargetingSchema>

export const UriTargetingSchema = z
  .object({
    excludedUris: z
      .array(z.string())
      .meta({ description: 'A list of URLs to be excluded.' })
      .exactOptional(),
    targetedUris: z
      .array(z.string())
      .meta({ description: 'A list of URLs to be included.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  })

export type UriTargeting = z.infer<typeof UriTargetingSchema>

export const PlacementTargetingSchema = z
  .object({
    mobileApplicationTargeting: MobileApplicationTargetingSchema.meta({
      description:
        "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
    }).exactOptional(),
    uriTargeting: UriTargetingSchema.meta({
      description: 'URLs to be included/excluded.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
  })

export type PlacementTargeting = z.infer<typeof PlacementTargetingSchema>

export const OperatingSystemTargetingSchema = z
  .object({
    operatingSystemCriteria: CriteriaTargetingSchema.meta({
      description: 'IDs of operating systems to be included/excluded.',
    }).exactOptional(),
    operatingSystemVersionCriteria: CriteriaTargetingSchema.meta({
      description: 'IDs of operating system versions to be included/excluded.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents targeting information for operating systems.' })

export type OperatingSystemTargeting = z.infer<typeof OperatingSystemTargetingSchema>

export const TechnologyTargetingSchema = z
  .object({
    deviceCapabilityTargeting: CriteriaTargetingSchema.meta({
      description: 'IDs of device capabilities to be included/excluded.',
    }).exactOptional(),
    deviceCategoryTargeting: CriteriaTargetingSchema.meta({
      description: 'IDs of device categories to be included/excluded.',
    }).exactOptional(),
    operatingSystemTargeting: OperatingSystemTargetingSchema.meta({
      description: 'Operating system related targeting information.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents targeting about various types of technology.' })

export type TechnologyTargeting = z.infer<typeof TechnologyTargetingSchema>

export const VideoTargetingSchema = z
  .object({
    excludedPositionTypes: z
      .array(z.enum(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']))
      .meta({
        description:
          'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
      })
      .exactOptional(),
    targetedPositionTypes: z
      .array(z.enum(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']))
      .meta({
        description:
          'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents targeting information about video.' })

export type VideoTargeting = z.infer<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = z
  .object({
    daypartTargeting: DayPartTargetingSchema.meta({
      description: 'Daypart targeting information.',
    }).exactOptional(),
    geoTargeting: CriteriaTargetingSchema.meta({
      description: 'Output only. Geo criteria IDs to be included/excluded.',
      readOnly: true,
    }).exactOptional(),
    inventorySizeTargeting: InventorySizeTargetingSchema.meta({
      description: 'Output only. Inventory sizes to be included/excluded.',
      readOnly: true,
    }).exactOptional(),
    inventoryTypeTargeting: InventoryTypeTargetingSchema.meta({
      description: 'Output only. Inventory type targeting information.',
      readOnly: true,
    }).exactOptional(),
    placementTargeting: PlacementTargetingSchema.meta({
      description:
        'Output only. Placement targeting information, for example, URL, mobile applications.',
      readOnly: true,
    }).exactOptional(),
    technologyTargeting: TechnologyTargetingSchema.meta({
      description:
        'Output only. Technology targeting information, for example, operating system, device category.',
      readOnly: true,
    }).exactOptional(),
    userListTargeting: CriteriaTargetingSchema.meta({
      description:
        'Buyer user list targeting information. User lists can be uploaded using https://developers.google.com/authorized-buyers/rtb/bulk-uploader.',
    }).exactOptional(),
    videoTargeting: VideoTargetingSchema.meta({
      description: 'Output only. Video targeting information.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  })

export type MarketplaceTargeting = z.infer<typeof MarketplaceTargetingSchema>

export const DealSchema = z
  .object({
    billedBuyer: z
      .string()
      .meta({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    buyer: z
      .string()
      .meta({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    client: z
      .string()
      .meta({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time of the deal creation.', readOnly: true })
      .exactOptional(),
    creativeRequirements: CreativeRequirementsSchema.meta({
      description: 'Output only. Metadata about the creatives of this deal.',
      readOnly: true,
    }).exactOptional(),
    dealType: z
      .enum([
        'DEAL_TYPE_UNSPECIFIED',
        'PREFERRED_DEAL',
        'PRIVATE_AUCTION',
        'PROGRAMMATIC_GUARANTEED',
      ])
      .meta({ description: 'Output only. Type of deal.', readOnly: true })
      .exactOptional(),
    deliveryControl: DeliveryControlSchema.meta({
      description: 'Output only. Specifies the pacing set by the publisher.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Output only. Free text description for the deal terms.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
        readOnly: true,
      })
      .exactOptional(),
    estimatedGrossSpend: MoneySchema.meta({
      description:
        'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
    }).exactOptional(),
    flightEndTime: z
      .string()
      .meta({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
      })
      .exactOptional(),
    flightStartTime: z
      .string()
      .meta({
        description:
          'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
      })
      .exactOptional(),
    preferredDealTerms: PreferredDealTermsSchema.meta({
      description: 'The terms for preferred deals.',
    }).exactOptional(),
    privateAuctionTerms: PrivateAuctionTermsSchema.meta({
      description: 'The terms for private auction deals.',
    }).exactOptional(),
    programmaticGuaranteedTerms: ProgrammaticGuaranteedTermsSchema.meta({
      description: 'The terms for programmatic guaranteed deals.',
    }).exactOptional(),
    proposalRevision: z
      .string()
      .meta({
        description:
          'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      })
      .exactOptional(),
    publisherProfile: z
      .string()
      .meta({
        description:
          'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
      })
      .exactOptional(),
    sellerTimeZone: TimeZoneSchema.meta({
      description:
        'Output only. Time zone of the seller used to mark the boundaries of a day for daypart targeting and CPD billing.',
      readOnly: true,
    }).exactOptional(),
    targeting: MarketplaceTargetingSchema.meta({
      description:
        'Specifies the subset of inventory targeted by the deal. Can be updated by the buyer before the deal is finalized.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
  })

export type Deal = z.infer<typeof DealSchema>

export const UpdateDealRequestSchema = z
  .object({
    deal: DealSchema.meta({
      description:
        "Required. The deal to update. The deal's `name` field is used to identify the deal to be updated. Note: proposal_revision will have to be provided within the resource or else an error will be thrown. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}",
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for updating the deal at the given revision number.' })

export type UpdateDealRequest = z.infer<typeof UpdateDealRequestSchema>

export const BatchUpdateDealsRequestSchema = z
  .object({
    requests: z
      .array(UpdateDealRequestSchema)
      .meta({ description: 'Required. List of request messages to update deals.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for batch updating deals.' })

export type BatchUpdateDealsRequest = z.infer<typeof BatchUpdateDealsRequestSchema>

export const BatchUpdateDealsResponseSchema = z
  .object({ deals: z.array(DealSchema).meta({ description: 'Deals updated.' }).exactOptional() })
  .meta({ description: 'Response message for batch updating deals.' })

export type BatchUpdateDealsResponse = z.infer<typeof BatchUpdateDealsResponseSchema>

export const CancelNegotiationRequestSchema = z
  .object({})
  .meta({ description: 'Request to cancel an ongoing negotiation.' })

export type CancelNegotiationRequest = z.infer<typeof CancelNegotiationRequestSchema>

export const ClientSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    partnerClientId: z
      .string()
      .meta({
        description:
          'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
      })
      .exactOptional(),
    role: z
      .enum([
        'CLIENT_ROLE_UNSPECIFIED',
        'CLIENT_DEAL_VIEWER',
        'CLIENT_DEAL_NEGOTIATOR',
        'CLIENT_DEAL_APPROVER',
      ])
      .meta({
        description:
          'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
      })
      .exactOptional(),
    sellerVisible: z
      .boolean()
      .meta({ description: 'Whether the client will be visible to sellers.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'])
      .meta({ description: 'Output only. The state of the client.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
  })

export type Client = z.infer<typeof ClientSchema>

export const ClientUserSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          "Required. The client user's email address that has to be unique across all users for the same client.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'INACTIVE'])
      .meta({ description: 'Output only. The state of the client user.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
  })

export type ClientUser = z.infer<typeof ClientUserSchema>

export const ContactSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display_name of the contact.' })
      .exactOptional(),
    email: z.string().meta({ description: 'Email address for the contact.' }).exactOptional(),
  })
  .meta({ description: 'Contains information on how a buyer or seller can be reached.' })

export type Contact = z.infer<typeof ContactSchema>

export const DeactivateClientRequestSchema = z
  .object({})
  .meta({ description: 'Request message for disabling a client.' })

export type DeactivateClientRequest = z.infer<typeof DeactivateClientRequestSchema>

export const DeactivateClientUserRequestSchema = z
  .object({})
  .meta({ description: 'Request message for deactivating a client user.' })

export type DeactivateClientUserRequest = z.infer<typeof DeactivateClientUserRequestSchema>

export const DealPausingInfoSchema = z
  .object({
    pauseReason: z
      .string()
      .meta({ description: 'The reason for the pausing of the deal; empty for active deals.' })
      .exactOptional(),
    pauseRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({ description: 'The party that first paused the deal; unspecified for active deals.' })
      .exactOptional(),
    pausingConsented: z
      .boolean()
      .meta({ description: 'Whether pausing is consented between buyer and seller for the deal.' })
      .exactOptional(),
  })
  .meta({ description: 'Information related to deal pausing.' })

export type DealPausingInfo = z.infer<typeof DealPausingInfoSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const RtbMetricsSchema = z
  .object({
    adImpressions7Days: z
      .string()
      .meta({ description: 'Ad impressions in last 7 days.' })
      .exactOptional(),
    bidRate7Days: z
      .number()
      .meta({ description: 'Bid rate in last 7 days, calculated by (bids / bid requests).' })
      .exactOptional(),
    bidRequests7Days: z
      .string()
      .meta({ description: 'Bid requests in last 7 days.' })
      .exactOptional(),
    bids7Days: z.string().meta({ description: 'Bids in last 7 days.' }).exactOptional(),
    filteredBidRate7Days: z
      .number()
      .meta({
        description: 'Filtered bid rate in last 7 days, calculated by (filtered bids / bids).',
      })
      .exactOptional(),
    mustBidRateCurrentMonth: z
      .number()
      .meta({ description: 'Must bid rate for current month.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
  })

export type RtbMetrics = z.infer<typeof RtbMetricsSchema>

export const FinalizedDealSchema = z
  .object({
    deal: DealSchema.meta({
      description:
        'A copy of the Deal made upon finalization. During renegotiation, this will reflect the last finalized deal before renegotiation was initiated.',
    }).exactOptional(),
    dealPausingInfo: DealPausingInfoSchema.meta({
      description: 'Information related to deal pausing for the deal.',
    }).exactOptional(),
    dealServingStatus: z
      .enum([
        'DEAL_SERVING_STATUS_UNSPECIFIED',
        'ACTIVE',
        'ENDED',
        'PAUSED_BY_BUYER',
        'PAUSED_BY_SELLER',
      ])
      .meta({ description: 'Serving status of the deal.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
      })
      .exactOptional(),
    readyToServe: z
      .boolean()
      .meta({ description: 'Whether the Programmatic Guaranteed deal is ready for serving.' })
      .exactOptional(),
    rtbMetrics: RtbMetricsSchema.meta({
      description: 'Real-time bidding metrics for this deal.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
  })

export type FinalizedDeal = z.infer<typeof FinalizedDealSchema>

export const ListAuctionPackagesResponseSchema = z
  .object({
    auctionPackages: z
      .array(AuctionPackageSchema)
      .meta({ description: 'The list of auction packages.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing auction packages.' })

export type ListAuctionPackagesResponse = z.infer<typeof ListAuctionPackagesResponseSchema>

export const ListClientUsersResponseSchema = z
  .object({
    clientUsers: z
      .array(ClientUserSchema)
      .meta({ description: 'The returned list of client users.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the list method.' })

export type ListClientUsersResponse = z.infer<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = z
  .object({
    clients: z
      .array(ClientSchema)
      .meta({ description: 'The returned list of clients.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the list method.' })

export type ListClientsResponse = z.infer<typeof ListClientsResponseSchema>

export const ListDealsResponseSchema = z
  .object({
    deals: z.array(DealSchema).meta({ description: 'The list of deals.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing deals in a proposal.' })

export type ListDealsResponse = z.infer<typeof ListDealsResponseSchema>

export const ListFinalizedDealsResponseSchema = z
  .object({
    finalizedDeals: z
      .array(FinalizedDealSchema)
      .meta({ description: 'The list of finalized deals.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing finalized deals.' })

export type ListFinalizedDealsResponse = z.infer<typeof ListFinalizedDealsResponseSchema>

export const PrivateDataSchema = z
  .object({
    referenceId: z
      .string()
      .meta({
        description:
          'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Buyers are allowed to store certain types of private data in a proposal or deal.',
  })

export type PrivateData = z.infer<typeof PrivateDataSchema>

export const ProposalSchema = z
  .object({
    billedBuyer: z
      .string()
      .meta({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    buyer: z
      .string()
      .meta({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      })
      .exactOptional(),
    buyerContacts: z
      .array(ContactSchema)
      .meta({ description: 'Contact information for the buyer.' })
      .exactOptional(),
    buyerPrivateData: PrivateDataSchema.meta({
      description: 'Buyer private data (hidden from seller).',
    }).exactOptional(),
    client: z
      .string()
      .meta({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      })
      .exactOptional(),
    dealType: z
      .enum([
        'DEAL_TYPE_UNSPECIFIED',
        'PREFERRED_DEAL',
        'PRIVATE_AUCTION',
        'PROGRAMMATIC_GUARANTEED',
      ])
      .meta({ description: 'Output only. Type of deal the proposal contains.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
        readOnly: true,
      })
      .exactOptional(),
    isRenegotiating: z
      .boolean()
      .meta({
        description:
          'Output only. True if the proposal was previously finalized and is now being renegotiated.',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdaterOrCommentorRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({
        description:
          'Output only. The role of the last user that either updated the proposal or left a comment.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
      })
      .exactOptional(),
    notes: z
      .array(NoteSchema)
      .meta({
        description: 'A list of notes from the buyer and the seller attached to this proposal.',
      })
      .exactOptional(),
    originatorRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({
        description: 'Output only. Indicates whether the buyer/seller created the proposal.',
        readOnly: true,
      })
      .exactOptional(),
    pausingConsented: z
      .boolean()
      .meta({
        description:
          'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
      })
      .exactOptional(),
    proposalRevision: z
      .string()
      .meta({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      })
      .exactOptional(),
    publisherProfile: z
      .string()
      .meta({
        description:
          'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      })
      .exactOptional(),
    sellerContacts: z
      .array(ContactSchema)
      .meta({ description: 'Output only. Contact information for the seller.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'BUYER_REVIEW_REQUESTED',
        'SELLER_REVIEW_REQUESTED',
        'BUYER_ACCEPTANCE_REQUESTED',
        'FINALIZED',
        'TERMINATED',
      ])
      .meta({ description: 'Output only. Indicates the state of the proposal.', readOnly: true })
      .exactOptional(),
    termsAndConditions: z
      .string()
      .meta({
        description:
          'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the proposal was last revised.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
  })

export type Proposal = z.infer<typeof ProposalSchema>

export const ListProposalsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    proposals: z
      .array(ProposalSchema)
      .meta({ description: 'The list of proposals.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing proposals.' })

export type ListProposalsResponse = z.infer<typeof ListProposalsResponseSchema>

export const PublisherProfileMobileApplicationSchema = z
  .object({
    appStore: z
      .enum([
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
      ])
      .meta({
        description:
          'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
      })
      .exactOptional(),
    externalAppId: z
      .string()
      .meta({
        description:
          'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the app.' }).exactOptional(),
  })
  .meta({
    description: 'A mobile application that contains a external app ID, name, and app store.',
  })

export type PublisherProfileMobileApplication = z.infer<
  typeof PublisherProfileMobileApplicationSchema
>

export const PublisherProfileSchema = z
  .object({
    audienceDescription: z
      .string()
      .meta({ description: "Description on the publisher's audience." })
      .exactOptional(),
    directDealsContact: z
      .string()
      .meta({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
      })
      .exactOptional(),
    domains: z
      .array(z.string())
      .meta({
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
      })
      .exactOptional(),
    isParent: z
      .boolean()
      .meta({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
      })
      .exactOptional(),
    logoUrl: z
      .string()
      .meta({
        description:
          'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
      })
      .exactOptional(),
    mediaKitUrl: z
      .string()
      .meta({ description: 'URL to additional marketing and sales materials.' })
      .exactOptional(),
    mobileApps: z
      .array(PublisherProfileMobileApplicationSchema)
      .meta({
        description:
          'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
      })
      .exactOptional(),
    overview: z.string().meta({ description: 'Overview of the publisher.' }).exactOptional(),
    pitchStatement: z
      .string()
      .meta({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      })
      .exactOptional(),
    programmaticDealsContact: z
      .string()
      .meta({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      })
      .exactOptional(),
    publisherCode: z
      .string()
      .meta({
        description:
          "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
      })
      .exactOptional(),
    samplePageUrl: z
      .string()
      .meta({ description: 'URL to a sample content page.' })
      .exactOptional(),
    topHeadlines: z
      .array(z.string())
      .meta({
        description:
          'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
  })

export type PublisherProfile = z.infer<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page of results.' })
      .exactOptional(),
    publisherProfiles: z
      .array(PublisherProfileSchema)
      .meta({ description: 'The list of matching publisher profiles.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for profiles visible to the buyer.' })

export type ListPublisherProfilesResponse = z.infer<typeof ListPublisherProfilesResponseSchema>

export const PauseFinalizedDealRequestSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for pausing a finalized deal.' })

export type PauseFinalizedDealRequest = z.infer<typeof PauseFinalizedDealRequestSchema>

export const ResumeFinalizedDealRequestSchema = z
  .object({})
  .meta({ description: 'Request message for resuming a finalized deal.' })

export type ResumeFinalizedDealRequest = z.infer<typeof ResumeFinalizedDealRequestSchema>

export const SendRfpRequestSchema = z
  .object({
    buyerContacts: z
      .array(ContactSchema)
      .meta({ description: 'Contact information for the buyer.' })
      .exactOptional(),
    client: z
      .string()
      .meta({
        description:
          'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The display name of the proposal being created by this RFP.',
      })
      .exactOptional(),
    estimatedGrossSpend: MoneySchema.meta({
      description:
        'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
    }).exactOptional(),
    flightEndTime: z
      .string()
      .meta({
        description:
          'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      })
      .exactOptional(),
    flightStartTime: z
      .string()
      .meta({
        description:
          'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      })
      .exactOptional(),
    geoTargeting: CriteriaTargetingSchema.meta({
      description: 'Geo criteria IDs to be targeted. Refer to Geo tables.',
    }).exactOptional(),
    inventorySizeTargeting: InventorySizeTargetingSchema.meta({
      description: 'Inventory sizes to be targeted.',
    }).exactOptional(),
    note: z
      .string()
      .meta({
        description: 'A message that is sent to the publisher. Maximum length is 1024 characters.',
      })
      .exactOptional(),
    preferredDealTerms: PreferredDealTermsSchema.meta({
      description: 'The terms for preferred deals.',
    }).exactOptional(),
    programmaticGuaranteedTerms: ProgrammaticGuaranteedTermsSchema.meta({
      description: 'The terms for programmatic guaranteed deals.',
    }).exactOptional(),
    publisherProfile: z
      .string()
      .meta({
        description:
          'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
  })

export type SendRfpRequest = z.infer<typeof SendRfpRequestSchema>

export const SetReadyToServeRequestSchema = z
  .object({})
  .meta({ description: 'Request message for setting ready to serve for a finalized deal.' })

export type SetReadyToServeRequest = z.infer<typeof SetReadyToServeRequestSchema>

export const SubscribeAuctionPackageRequestSchema = z
  .object({})
  .meta({ description: 'Request message for SubscribeAuctionPackage.' })

export type SubscribeAuctionPackageRequest = z.infer<typeof SubscribeAuctionPackageRequestSchema>

export const SubscribeClientsRequestSchema = z
  .object({
    clients: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SubscribeAuctionPackageClients.' })

export type SubscribeClientsRequest = z.infer<typeof SubscribeClientsRequestSchema>

export const UnsubscribeAuctionPackageRequestSchema = z
  .object({})
  .meta({ description: 'Request message for UnsubscribeAuctionPackage.' })

export type UnsubscribeAuctionPackageRequest = z.infer<
  typeof UnsubscribeAuctionPackageRequestSchema
>

export const UnsubscribeClientsRequestSchema = z
  .object({
    clients: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UnsubscribeAuctionPackage.' })

export type UnsubscribeClientsRequest = z.infer<typeof UnsubscribeClientsRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ auctionPackage: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubscribeClientsRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1AuctionPackageUnsubscribeClientsHandler = defineHandler({
  param: z.object({ auctionPackage: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UnsubscribeClientsRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1BuyerProposalsSendRfpHandler = defineHandler({
  param: z.object({ buyer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendRfpRequestSchema,
  response: ProposalSchema,
})

export const postV1DealAddCreativeHandler = defineHandler({
  param: z.object({ deal: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddCreativeRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1DealSetReadyToServeHandler = defineHandler({
  param: z.object({ deal: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetReadyToServeRequestSchema,
  response: FinalizedDealSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PublisherProfileSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: DealSchema,
  response: DealSchema,
})

export const postV1NameAcceptHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AcceptProposalRequestSchema,
  response: ProposalSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ActivateClientUserRequestSchema,
  response: ClientUserSchema,
})

export const postV1NameDeactivateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeactivateClientUserRequestSchema,
  response: ClientUserSchema,
})

export const postV1NamePauseHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PauseFinalizedDealRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1NameResumeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResumeFinalizedDealRequestSchema,
  response: FinalizedDealSchema,
})

export const postV1NameSubscribeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubscribeAuctionPackageRequestSchema,
  response: AuctionPackageSchema,
})

export const postV1NameUnsubscribeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UnsubscribeAuctionPackageRequestSchema,
  response: AuctionPackageSchema,
})

export const getV1ParentAuctionPackagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAuctionPackagesResponseSchema,
})

export const getV1ParentClientsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListClientsResponseSchema,
})

export const postV1ParentClientsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ClientSchema,
  response: ClientSchema,
})

export const getV1ParentDealsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDealsResponseSchema,
})

export const postV1ParentDealsBatchUpdateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchUpdateDealsRequestSchema,
  response: BatchUpdateDealsResponseSchema,
})

export const getV1ParentFinalizedDealsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFinalizedDealsResponseSchema,
})

export const getV1ParentProposalsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListProposalsResponseSchema,
})

export const getV1ParentPublisherProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPublisherProfilesResponseSchema,
})

export const getV1ParentUsersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListClientUsersResponseSchema,
})

export const postV1ParentUsersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ClientUserSchema,
  response: ClientUserSchema,
})

export const postV1ProposalAddNoteHandler = defineHandler({
  param: z.object({ proposal: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddNoteRequestSchema,
  response: ProposalSchema,
})

export const postV1ProposalCancelNegotiationHandler = defineHandler({
  param: z.object({ proposal: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelNegotiationRequestSchema,
  response: ProposalSchema,
})
