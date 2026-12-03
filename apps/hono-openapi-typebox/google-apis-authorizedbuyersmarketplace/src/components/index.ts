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

export const AcceptProposalRequestSchema = Type.Object(
  {
    proposalRevision: Type.Optional(
      Type.String({ description: 'The last known client revision number of the proposal.' }),
    ),
  },
  {
    ref: 'AcceptProposalRequest',
    description:
      'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
  },
)

export type AcceptProposalRequest = Static<typeof AcceptProposalRequestSchema>

export const ActivateClientRequestSchema = Type.Object(
  {},
  { ref: 'ActivateClientRequest', description: 'Request message for activating a client.' },
)

export type ActivateClientRequest = Static<typeof ActivateClientRequestSchema>

export const ActivateClientUserRequestSchema = Type.Object(
  {},
  {
    ref: 'ActivateClientUserRequest',
    description: 'Request message for activating a client user.',
  },
)

export type ActivateClientUserRequest = Static<typeof ActivateClientUserRequestSchema>

export const AdSizeSchema = Type.Object(
  {
    height: Type.Optional(
      Type.String({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PIXEL'),
          Type.Literal('INTERSTITIAL'),
          Type.Literal('NATIVE'),
          Type.Literal('FLUID'),
        ],
        { description: 'The type of the ad slot size.' },
      ),
    ),
    width: Type.Optional(
      Type.String({
        description:
          'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
  },
  { ref: 'AdSize', description: 'Represents size of a single ad slot, or a creative.' },
)

export type AdSize = Static<typeof AdSizeSchema>

export const AddCreativeRequestSchema = Type.Object(
  {
    creative: Type.Optional(
      Type.String({
        description:
          'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
      }),
    ),
  },
  {
    ref: 'AddCreativeRequest',
    description:
      'Request message for adding creative to be used in the bidding process for the finalized deal.',
  },
)

export type AddCreativeRequest = Static<typeof AddCreativeRequestSchema>

export const NoteSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. When this note was created.', readOnly: true }),
    ),
    creatorRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        { description: 'Output only. The role who created the note.', readOnly: true },
      ),
    ),
    note: Type.Optional(
      Type.String({ description: 'The text of the note. Maximum length is 1024 characters.' }),
    ),
  },
  {
    ref: 'Note',
    description:
      'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
  },
)

export type Note = Static<typeof NoteSchema>

export const AddNoteRequestSchema = Type.Object(
  { note: Type.Optional(NoteSchema) },
  { ref: 'AddNoteRequest', description: 'Request to add a note.' },
)

export type AddNoteRequest = Static<typeof AddNoteRequestSchema>

export const AuctionPackageSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time the auction package was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(
      Type.String({
        description:
          'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Output only. A description of the auction package.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display_name assigned to the auction package.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
      }),
    ),
    subscribedClients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AuctionPackage',
    description:
      "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
  },
)

export type AuctionPackage = Static<typeof AuctionPackageSchema>

export const CreativeRequirementsSchema = Type.Object(
  {
    creativeFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_FORMAT_UNSPECIFIED'),
          Type.Literal('DISPLAY'),
          Type.Literal('VIDEO'),
        ],
        {
          description:
            'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
          readOnly: true,
        },
      ),
    ),
    creativePreApprovalPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED'),
          Type.Literal('SELLER_PRE_APPROVAL_REQUIRED'),
          Type.Literal('SELLER_PRE_APPROVAL_NOT_REQUIRED'),
        ],
        { description: 'Output only. Specifies the creative pre-approval policy.', readOnly: true },
      ),
    ),
    creativeSafeFrameCompatibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED'),
          Type.Literal('COMPATIBLE'),
          Type.Literal('INCOMPATIBLE'),
        ],
        {
          description: 'Output only. Specifies whether the creative is safeFrame compatible.',
          readOnly: true,
        },
      ),
    ),
    maxAdDurationMs: Type.Optional(
      Type.String({
        description:
          'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
        readOnly: true,
      }),
    ),
    programmaticCreativeSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED'),
          Type.Literal('ADVERTISER'),
          Type.Literal('PUBLISHER'),
        ],
        {
          description:
            'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
          readOnly: true,
        },
      ),
    ),
    skippableAdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SKIPPABLE_AD_TYPE_UNSPECIFIED'),
          Type.Literal('SKIPPABLE'),
          Type.Literal('INSTREAM_SELECT'),
          Type.Literal('NOT_SKIPPABLE'),
          Type.Literal('ANY'),
        ],
        {
          description:
            'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'CreativeRequirements',
    description: 'Message captures data about the creatives in the deal.',
  },
)

export type CreativeRequirements = Static<typeof CreativeRequirementsSchema>

export const FrequencyCapSchema = Type.Object(
  {
    maxImpressions: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of impressions that can be served to a user within the specified time period.',
      }),
    ),
    timeUnitType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_UNIT_TYPE_UNSPECIFIED'),
          Type.Literal('MINUTE'),
          Type.Literal('HOUR'),
          Type.Literal('DAY'),
          Type.Literal('WEEK'),
          Type.Literal('MONTH'),
          Type.Literal('LIFETIME'),
          Type.Literal('POD'),
          Type.Literal('STREAM'),
        ],
        {
          description:
            'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
        },
      ),
    ),
    timeUnitsCount: Type.Optional(
      Type.Integer({
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
      }),
    ),
  },
  {
    ref: 'FrequencyCap',
    description: 'Message contains details about publisher-set frequency caps of the delivery.',
  },
)

export type FrequencyCap = Static<typeof FrequencyCapSchema>

export const DeliveryControlSchema = Type.Object(
  {
    companionDeliveryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPANION_DELIVERY_TYPE_UNSPECIFIED'),
          Type.Literal('DELIVERY_OPTIONAL'),
          Type.Literal('DELIVERY_AT_LEAST_ONE'),
          Type.Literal('DELIVERY_ALL'),
        ],
        {
          description: 'Output only. Specifies roadblocking in a main companion lineitem.',
          readOnly: true,
        },
      ),
    ),
    creativeRotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_ROTATION_TYPE_UNSPECIFIED'),
          Type.Literal('ROTATION_EVEN'),
          Type.Literal('ROTATION_OPTIMIZED'),
          Type.Literal('ROTATION_MANUAL'),
          Type.Literal('ROTATION_SEQUENTIAL'),
        ],
        {
          description:
            'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
          readOnly: true,
        },
      ),
    ),
    deliveryRateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DELIVERY_RATE_TYPE_UNSPECIFIED'),
          Type.Literal('EVENLY'),
          Type.Literal('FRONT_LOADED'),
          Type.Literal('AS_FAST_AS_POSSIBLE'),
        ],
        {
          description: 'Output only. Specifies how the impression delivery will be paced.',
          readOnly: true,
        },
      ),
    ),
    frequencyCap: Type.Optional(
      Type.Array(FrequencyCapSchema, {
        description:
          'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
        readOnly: true,
      }),
    ),
    roadblockingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROADBLOCKING_TYPE_UNSPECIFIED'),
          Type.Literal('ONLY_ONE'),
          Type.Literal('ONE_OR_MORE'),
          Type.Literal('AS_MANY_AS_POSSIBLE'),
          Type.Literal('ALL_ROADBLOCK'),
          Type.Literal('CREATIVE_SET'),
        ],
        {
          description: 'Output only. Specifies the roadblocking type in display creatives.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'DeliveryControl',
    description: 'Message contains details about how the deal will be paced.',
  },
)

export type DeliveryControl = Static<typeof DeliveryControlSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const PriceSchema = Type.Object(
  {
    amount: Type.Optional(MoneySchema),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('CPM'), Type.Literal('CPD')], {
        description: 'The pricing type for the deal.',
      }),
    ),
  },
  { ref: 'Price', description: 'Represents a price and a pricing type for a deal.' },
)

export type Price = Static<typeof PriceSchema>

export const PreferredDealTermsSchema = Type.Object(
  { fixedPrice: Type.Optional(PriceSchema) },
  { ref: 'PreferredDealTerms', description: 'Pricing terms for Preferred Deals.' },
)

export type PreferredDealTerms = Static<typeof PreferredDealTermsSchema>

export const PrivateAuctionTermsSchema = Type.Object(
  {
    floorPrice: Type.Optional(PriceSchema),
    openAuctionAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PrivateAuctionTerms', description: 'Pricing terms for Private Auctions.' },
)

export type PrivateAuctionTerms = Static<typeof PrivateAuctionTermsSchema>

export const ProgrammaticGuaranteedTermsSchema = Type.Object(
  {
    fixedPrice: Type.Optional(PriceSchema),
    guaranteedLooks: Type.Optional(Type.String({ description: 'Count of guaranteed looks.' })),
    impressionCap: Type.Optional(
      Type.String({
        description:
          'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
      }),
    ),
    minimumDailyLooks: Type.Optional(
      Type.String({ description: 'Daily minimum looks for CPD deal types.' }),
    ),
    percentShareOfVoice: Type.Optional(
      Type.String({
        description:
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
      }),
    ),
    reservationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESERVATION_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('SPONSORSHIP'),
        ],
        {
          description:
            'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
        },
      ),
    ),
  },
  {
    ref: 'ProgrammaticGuaranteedTerms',
    description: 'Pricing terms for Programmatic Guaranteed Deals.',
  },
)

export type ProgrammaticGuaranteedTerms = Static<typeof ProgrammaticGuaranteedTermsSchema>

export const TimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const DayPartSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Day of week for the period.' },
      ),
    ),
    endTime: Type.Optional(TimeOfDaySchema),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'DayPart', description: 'Defines targeting for a period of time on a specific week day.' },
)

export type DayPart = Static<typeof DayPartSchema>

export const DayPartTargetingSchema = Type.Object(
  {
    dayParts: Type.Optional(
      Type.Array(DayPartSchema, { description: 'The targeted weekdays and times' }),
    ),
    timeZoneType: Type.Optional(
      Type.Union(
        [Type.Literal('TIME_ZONE_TYPE_UNSPECIFIED'), Type.Literal('SELLER'), Type.Literal('USER')],
        { description: 'The time zone type of the day parts' },
      ),
    ),
  },
  { ref: 'DayPartTargeting', description: 'Represents Daypart targeting.' },
)

export type DayPartTargeting = Static<typeof DayPartTargetingSchema>

export const CriteriaTargetingSchema = Type.Object(
  {
    excludedCriteriaIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of numeric IDs to be excluded.' }),
    ),
    targetedCriteriaIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of numeric IDs to be included.' }),
    ),
  },
  {
    ref: 'CriteriaTargeting',
    description:
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
  },
)

export type CriteriaTargeting = Static<typeof CriteriaTargetingSchema>

export const InventorySizeTargetingSchema = Type.Object(
  {
    excludedInventorySizes: Type.Optional(
      Type.Array(AdSizeSchema, { description: 'A list of inventory sizes to be excluded.' }),
    ),
    targetedInventorySizes: Type.Optional(
      Type.Array(AdSizeSchema, { description: 'A list of inventory sizes to be included.' }),
    ),
  },
  {
    ref: 'InventorySizeTargeting',
    description: 'Represents the size of an ad unit that can be targeted on a bid request.',
  },
)

export type InventorySizeTargeting = Static<typeof InventorySizeTargetingSchema>

export const InventoryTypeTargetingSchema = Type.Object(
  {
    inventoryTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('INVENTORY_TYPE_UNSPECIFIED'),
          Type.Literal('BROWSER'),
          Type.Literal('MOBILE_APP'),
          Type.Literal('VIDEO_PLAYER'),
        ]),
        { description: 'The list of targeted inventory types for the bid request.' },
      ),
    ),
  },
  {
    ref: 'InventoryTypeTargeting',
    description: 'Targeting of the inventory types a bid request can originate from.',
  },
)

export type InventoryTypeTargeting = Static<typeof InventoryTypeTargetingSchema>

export const FirstPartyMobileApplicationTargetingSchema = Type.Object(
  {
    excludedAppIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of application IDs to be excluded.' }),
    ),
    targetedAppIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of application IDs to be included.' }),
    ),
  },
  {
    ref: 'FirstPartyMobileApplicationTargeting',
    description:
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
  },
)

export type FirstPartyMobileApplicationTargeting = Static<
  typeof FirstPartyMobileApplicationTargetingSchema
>

export const MobileApplicationTargetingSchema = Type.Object(
  { firstPartyTargeting: Type.Optional(FirstPartyMobileApplicationTargetingSchema) },
  { ref: 'MobileApplicationTargeting', description: 'Mobile application targeting settings.' },
)

export type MobileApplicationTargeting = Static<typeof MobileApplicationTargetingSchema>

export const UriTargetingSchema = Type.Object(
  {
    excludedUris: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of URLs to be excluded.' }),
    ),
    targetedUris: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of URLs to be included.' }),
    ),
  },
  {
    ref: 'UriTargeting',
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  },
)

export type UriTargeting = Static<typeof UriTargetingSchema>

export const PlacementTargetingSchema = Type.Object(
  {
    mobileApplicationTargeting: Type.Optional(MobileApplicationTargetingSchema),
    uriTargeting: Type.Optional(UriTargetingSchema),
  },
  {
    ref: 'PlacementTargeting',
    description:
      "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
  },
)

export type PlacementTargeting = Static<typeof PlacementTargetingSchema>

export const OperatingSystemTargetingSchema = Type.Object(
  {
    operatingSystemCriteria: Type.Optional(CriteriaTargetingSchema),
    operatingSystemVersionCriteria: Type.Optional(CriteriaTargetingSchema),
  },
  {
    ref: 'OperatingSystemTargeting',
    description: 'Represents targeting information for operating systems.',
  },
)

export type OperatingSystemTargeting = Static<typeof OperatingSystemTargetingSchema>

export const TechnologyTargetingSchema = Type.Object(
  {
    deviceCapabilityTargeting: Type.Optional(CriteriaTargetingSchema),
    deviceCategoryTargeting: Type.Optional(CriteriaTargetingSchema),
    operatingSystemTargeting: Type.Optional(OperatingSystemTargetingSchema),
  },
  {
    ref: 'TechnologyTargeting',
    description: 'Represents targeting about various types of technology.',
  },
)

export type TechnologyTargeting = Static<typeof TechnologyTargetingSchema>

export const VideoTargetingSchema = Type.Object(
  {
    excludedPositionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('POSITION_TYPE_UNSPECIFIED'),
          Type.Literal('PREROLL'),
          Type.Literal('MIDROLL'),
          Type.Literal('POSTROLL'),
        ]),
        {
          description:
            'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
        },
      ),
    ),
    targetedPositionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('POSITION_TYPE_UNSPECIFIED'),
          Type.Literal('PREROLL'),
          Type.Literal('MIDROLL'),
          Type.Literal('POSTROLL'),
        ]),
        {
          description:
            'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
        },
      ),
    ),
  },
  { ref: 'VideoTargeting', description: 'Represents targeting information about video.' },
)

export type VideoTargeting = Static<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = Type.Object(
  {
    daypartTargeting: Type.Optional(DayPartTargetingSchema),
    geoTargeting: Type.Optional(CriteriaTargetingSchema),
    inventorySizeTargeting: Type.Optional(InventorySizeTargetingSchema),
    inventoryTypeTargeting: Type.Optional(InventoryTypeTargetingSchema),
    placementTargeting: Type.Optional(PlacementTargetingSchema),
    technologyTargeting: Type.Optional(TechnologyTargetingSchema),
    userListTargeting: Type.Optional(CriteriaTargetingSchema),
    videoTargeting: Type.Optional(VideoTargetingSchema),
  },
  {
    ref: 'MarketplaceTargeting',
    description:
      'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  },
)

export type MarketplaceTargeting = Static<typeof MarketplaceTargetingSchema>

export const DealSchema = Type.Object(
  {
    billedBuyer: Type.Optional(
      Type.String({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyer: Type.Optional(
      Type.String({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    client: Type.Optional(
      Type.String({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time of the deal creation.', readOnly: true }),
    ),
    creativeRequirements: Type.Optional(CreativeRequirementsSchema),
    dealType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEAL_TYPE_UNSPECIFIED'),
          Type.Literal('PREFERRED_DEAL'),
          Type.Literal('PRIVATE_AUCTION'),
          Type.Literal('PROGRAMMATIC_GUARANTEED'),
        ],
        { description: 'Output only. Type of deal.', readOnly: true },
      ),
    ),
    deliveryControl: Type.Optional(DeliveryControlSchema),
    description: Type.Optional(
      Type.String({
        description: 'Output only. Free text description for the deal terms.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
        readOnly: true,
      }),
    ),
    estimatedGrossSpend: Type.Optional(MoneySchema),
    flightEndTime: Type.Optional(
      Type.String({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
      }),
    ),
    flightStartTime: Type.Optional(
      Type.String({
        description:
          'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
      }),
    ),
    preferredDealTerms: Type.Optional(PreferredDealTermsSchema),
    privateAuctionTerms: Type.Optional(PrivateAuctionTermsSchema),
    programmaticGuaranteedTerms: Type.Optional(ProgrammaticGuaranteedTermsSchema),
    proposalRevision: Type.Optional(
      Type.String({
        description:
          'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    publisherProfile: Type.Optional(
      Type.String({
        description:
          'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
      }),
    ),
    sellerTimeZone: Type.Optional(TimeZoneSchema),
    targeting: Type.Optional(MarketplaceTargetingSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Deal',
    description:
      'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
  },
)

export type Deal = Static<typeof DealSchema>

export const UpdateDealRequestSchema = Type.Object(
  {
    deal: Type.Optional(DealSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
      }),
    ),
  },
  {
    ref: 'UpdateDealRequest',
    description: 'Request message for updating the deal at the given revision number.',
  },
)

export type UpdateDealRequest = Static<typeof UpdateDealRequestSchema>

export const BatchUpdateDealsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(UpdateDealRequestSchema, {
        description: 'Required. List of request messages to update deals.',
      }),
    ),
  },
  { ref: 'BatchUpdateDealsRequest', description: 'Request message for batch updating deals.' },
)

export type BatchUpdateDealsRequest = Static<typeof BatchUpdateDealsRequestSchema>

export const BatchUpdateDealsResponseSchema = Type.Object(
  { deals: Type.Optional(Type.Array(DealSchema, { description: 'Deals updated.' })) },
  { ref: 'BatchUpdateDealsResponse', description: 'Response message for batch updating deals.' },
)

export type BatchUpdateDealsResponse = Static<typeof BatchUpdateDealsResponseSchema>

export const CancelNegotiationRequestSchema = Type.Object(
  {},
  { ref: 'CancelNegotiationRequest', description: 'Request to cancel an ongoing negotiation.' },
)

export type CancelNegotiationRequest = Static<typeof CancelNegotiationRequestSchema>

export const ClientSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
        readOnly: true,
      }),
    ),
    partnerClientId: Type.Optional(
      Type.String({
        description:
          'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_ROLE_UNSPECIFIED'),
          Type.Literal('CLIENT_DEAL_VIEWER'),
          Type.Literal('CLIENT_DEAL_NEGOTIATOR'),
          Type.Literal('CLIENT_DEAL_APPROVER'),
        ],
        {
          description:
            'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
        },
      ),
    ),
    sellerVisible: Type.Optional(
      Type.Boolean({ description: 'Whether the client will be visible to sellers.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
        { description: 'Output only. The state of the client.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'Client',
    description:
      "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
  },
)

export type Client = Static<typeof ClientSchema>

export const ClientUserSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          "Required. The client user's email address that has to be unique across all users for the same client.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('INVITED'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
        ],
        { description: 'Output only. The state of the client user.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ClientUser',
    description:
      'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
  },
)

export type ClientUser = Static<typeof ClientUserSchema>

export const ContactSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display_name of the contact.' })),
    email: Type.Optional(Type.String({ description: 'Email address for the contact.' })),
  },
  { ref: 'Contact', description: 'Contains information on how a buyer or seller can be reached.' },
)

export type Contact = Static<typeof ContactSchema>

export const DeactivateClientRequestSchema = Type.Object(
  {},
  { ref: 'DeactivateClientRequest', description: 'Request message for disabling a client.' },
)

export type DeactivateClientRequest = Static<typeof DeactivateClientRequestSchema>

export const DeactivateClientUserRequestSchema = Type.Object(
  {},
  {
    ref: 'DeactivateClientUserRequest',
    description: 'Request message for deactivating a client user.',
  },
)

export type DeactivateClientUserRequest = Static<typeof DeactivateClientUserRequestSchema>

export const DealPausingInfoSchema = Type.Object(
  {
    pauseReason: Type.Optional(
      Type.String({
        description: 'The reason for the pausing of the deal; empty for active deals.',
      }),
    ),
    pauseRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        { description: 'The party that first paused the deal; unspecified for active deals.' },
      ),
    ),
    pausingConsented: Type.Optional(
      Type.Boolean({
        description: 'Whether pausing is consented between buyer and seller for the deal.',
      }),
    ),
  },
  { ref: 'DealPausingInfo', description: 'Information related to deal pausing.' },
)

export type DealPausingInfo = Static<typeof DealPausingInfoSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const RtbMetricsSchema = Type.Object(
  {
    adImpressions7Days: Type.Optional(
      Type.String({ description: 'Ad impressions in last 7 days.' }),
    ),
    bidRate7Days: Type.Optional(
      Type.Number({ description: 'Bid rate in last 7 days, calculated by (bids / bid requests).' }),
    ),
    bidRequests7Days: Type.Optional(Type.String({ description: 'Bid requests in last 7 days.' })),
    bids7Days: Type.Optional(Type.String({ description: 'Bids in last 7 days.' })),
    filteredBidRate7Days: Type.Optional(
      Type.Number({
        description: 'Filtered bid rate in last 7 days, calculated by (filtered bids / bids).',
      }),
    ),
    mustBidRateCurrentMonth: Type.Optional(
      Type.Number({ description: 'Must bid rate for current month.' }),
    ),
  },
  {
    ref: 'RtbMetrics',
    description:
      'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
  },
)

export type RtbMetrics = Static<typeof RtbMetricsSchema>

export const FinalizedDealSchema = Type.Object(
  {
    deal: Type.Optional(DealSchema),
    dealPausingInfo: Type.Optional(DealPausingInfoSchema),
    dealServingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEAL_SERVING_STATUS_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('ENDED'),
          Type.Literal('PAUSED_BY_BUYER'),
          Type.Literal('PAUSED_BY_SELLER'),
        ],
        { description: 'Serving status of the deal.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
      }),
    ),
    readyToServe: Type.Optional(
      Type.Boolean({
        description: 'Whether the Programmatic Guaranteed deal is ready for serving.',
      }),
    ),
    rtbMetrics: Type.Optional(RtbMetricsSchema),
  },
  {
    ref: 'FinalizedDeal',
    description:
      "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
  },
)

export type FinalizedDeal = Static<typeof FinalizedDealSchema>

export const ListAuctionPackagesResponseSchema = Type.Object(
  {
    auctionPackages: Type.Optional(
      Type.Array(AuctionPackageSchema, { description: 'The list of auction packages.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAuctionPackagesResponse',
    description: 'Response message for listing auction packages.',
  },
)

export type ListAuctionPackagesResponse = Static<typeof ListAuctionPackagesResponseSchema>

export const ListClientUsersResponseSchema = Type.Object(
  {
    clientUsers: Type.Optional(
      Type.Array(ClientUserSchema, { description: 'The returned list of client users.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListClientUsersResponse', description: 'Response message for the list method.' },
)

export type ListClientUsersResponse = Static<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = Type.Object(
  {
    clients: Type.Optional(
      Type.Array(ClientSchema, { description: 'The returned list of clients.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListClientsResponse', description: 'Response message for the list method.' },
)

export type ListClientsResponse = Static<typeof ListClientsResponseSchema>

export const ListDealsResponseSchema = Type.Object(
  {
    deals: Type.Optional(Type.Array(DealSchema, { description: 'The list of deals.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page of results.' }),
    ),
  },
  { ref: 'ListDealsResponse', description: 'Response message for listing deals in a proposal.' },
)

export type ListDealsResponse = Static<typeof ListDealsResponseSchema>

export const ListFinalizedDealsResponseSchema = Type.Object(
  {
    finalizedDeals: Type.Optional(
      Type.Array(FinalizedDealSchema, { description: 'The list of finalized deals.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page of results.' }),
    ),
  },
  {
    ref: 'ListFinalizedDealsResponse',
    description: 'Response message for listing finalized deals.',
  },
)

export type ListFinalizedDealsResponse = Static<typeof ListFinalizedDealsResponseSchema>

export const PrivateDataSchema = Type.Object(
  {
    referenceId: Type.Optional(
      Type.String({
        description:
          'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      }),
    ),
  },
  {
    ref: 'PrivateData',
    description: 'Buyers are allowed to store certain types of private data in a proposal or deal.',
  },
)

export type PrivateData = Static<typeof PrivateDataSchema>

export const ProposalSchema = Type.Object(
  {
    billedBuyer: Type.Optional(
      Type.String({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyer: Type.Optional(
      Type.String({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyerContacts: Type.Optional(
      Type.Array(ContactSchema, { description: 'Contact information for the buyer.' }),
    ),
    buyerPrivateData: Type.Optional(PrivateDataSchema),
    client: Type.Optional(
      Type.String({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      }),
    ),
    dealType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEAL_TYPE_UNSPECIFIED'),
          Type.Literal('PREFERRED_DEAL'),
          Type.Literal('PRIVATE_AUCTION'),
          Type.Literal('PROGRAMMATIC_GUARANTEED'),
        ],
        { description: 'Output only. Type of deal the proposal contains.', readOnly: true },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
        readOnly: true,
      }),
    ),
    isRenegotiating: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True if the proposal was previously finalized and is now being renegotiated.',
        readOnly: true,
      }),
    ),
    lastUpdaterOrCommentorRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        {
          description:
            'Output only. The role of the last user that either updated the proposal or left a comment.',
          readOnly: true,
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
      }),
    ),
    notes: Type.Optional(
      Type.Array(NoteSchema, {
        description: 'A list of notes from the buyer and the seller attached to this proposal.',
      }),
    ),
    originatorRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        {
          description: 'Output only. Indicates whether the buyer/seller created the proposal.',
          readOnly: true,
        },
      ),
    ),
    pausingConsented: Type.Optional(
      Type.Boolean({
        description:
          'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
      }),
    ),
    proposalRevision: Type.Optional(
      Type.String({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    publisherProfile: Type.Optional(
      Type.String({
        description:
          'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    sellerContacts: Type.Optional(
      Type.Array(ContactSchema, {
        description: 'Output only. Contact information for the seller.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('BUYER_REVIEW_REQUESTED'),
          Type.Literal('SELLER_REVIEW_REQUESTED'),
          Type.Literal('BUYER_ACCEPTANCE_REQUESTED'),
          Type.Literal('FINALIZED'),
          Type.Literal('TERMINATED'),
        ],
        { description: 'Output only. Indicates the state of the proposal.', readOnly: true },
      ),
    ),
    termsAndConditions: Type.Optional(
      Type.String({
        description:
          'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the proposal was last revised.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Proposal',
    description:
      'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
  },
)

export type Proposal = Static<typeof ProposalSchema>

export const ListProposalsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    proposals: Type.Optional(Type.Array(ProposalSchema, { description: 'The list of proposals.' })),
  },
  { ref: 'ListProposalsResponse', description: 'Response message for listing proposals.' },
)

export type ListProposalsResponse = Static<typeof ListProposalsResponseSchema>

export const PublisherProfileMobileApplicationSchema = Type.Object(
  {
    appStore: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_STORE_TYPE_UNSPECIFIED'),
          Type.Literal('APPLE_ITUNES'),
          Type.Literal('GOOGLE_PLAY'),
          Type.Literal('ROKU'),
          Type.Literal('AMAZON_FIRE_TV'),
          Type.Literal('PLAYSTATION'),
          Type.Literal('XBOX'),
          Type.Literal('SAMSUNG_TV'),
          Type.Literal('AMAZON'),
          Type.Literal('OPPO'),
          Type.Literal('SAMSUNG'),
          Type.Literal('VIVO'),
          Type.Literal('XIAOMI'),
        ],
        {
          description:
            'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
        },
      ),
    ),
    externalAppId: Type.Optional(
      Type.String({
        description:
          'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the app.' })),
  },
  {
    ref: 'PublisherProfileMobileApplication',
    description: 'A mobile application that contains a external app ID, name, and app store.',
  },
)

export type PublisherProfileMobileApplication = Static<
  typeof PublisherProfileMobileApplicationSchema
>

export const PublisherProfileSchema = Type.Object(
  {
    audienceDescription: Type.Optional(
      Type.String({ description: "Description on the publisher's audience." }),
    ),
    directDealsContact: Type.Optional(
      Type.String({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    isParent: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
      }),
    ),
    logoUrl: Type.Optional(
      Type.String({
        description:
          'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
      }),
    ),
    mediaKitUrl: Type.Optional(
      Type.String({ description: 'URL to additional marketing and sales materials.' }),
    ),
    mobileApps: Type.Optional(
      Type.Array(PublisherProfileMobileApplicationSchema, {
        description:
          'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
      }),
    ),
    overview: Type.Optional(Type.String({ description: 'Overview of the publisher.' })),
    pitchStatement: Type.Optional(
      Type.String({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      }),
    ),
    programmaticDealsContact: Type.Optional(
      Type.String({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    publisherCode: Type.Optional(
      Type.String({
        description:
          "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
      }),
    ),
    samplePageUrl: Type.Optional(Type.String({ description: 'URL to a sample content page.' })),
    topHeadlines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
      }),
    ),
  },
  {
    ref: 'PublisherProfile',
    description:
      'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
  },
)

export type PublisherProfile = Static<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page of results.' }),
    ),
    publisherProfiles: Type.Optional(
      Type.Array(PublisherProfileSchema, {
        description: 'The list of matching publisher profiles.',
      }),
    ),
  },
  {
    ref: 'ListPublisherProfilesResponse',
    description: 'Response message for profiles visible to the buyer.',
  },
)

export type ListPublisherProfilesResponse = Static<typeof ListPublisherProfilesResponseSchema>

export const PauseFinalizedDealRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
      }),
    ),
  },
  {
    ref: 'PauseFinalizedDealRequest',
    description: 'Request message for pausing a finalized deal.',
  },
)

export type PauseFinalizedDealRequest = Static<typeof PauseFinalizedDealRequestSchema>

export const ResumeFinalizedDealRequestSchema = Type.Object(
  {},
  {
    ref: 'ResumeFinalizedDealRequest',
    description: 'Request message for resuming a finalized deal.',
  },
)

export type ResumeFinalizedDealRequest = Static<typeof ResumeFinalizedDealRequestSchema>

export const SendRfpRequestSchema = Type.Object(
  {
    buyerContacts: Type.Optional(
      Type.Array(ContactSchema, { description: 'Contact information for the buyer.' }),
    ),
    client: Type.Optional(
      Type.String({
        description:
          'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the proposal being created by this RFP.',
      }),
    ),
    estimatedGrossSpend: Type.Optional(MoneySchema),
    flightEndTime: Type.Optional(
      Type.String({
        description:
          'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      }),
    ),
    flightStartTime: Type.Optional(
      Type.String({
        description:
          'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      }),
    ),
    geoTargeting: Type.Optional(CriteriaTargetingSchema),
    inventorySizeTargeting: Type.Optional(InventorySizeTargetingSchema),
    note: Type.Optional(
      Type.String({
        description: 'A message that is sent to the publisher. Maximum length is 1024 characters.',
      }),
    ),
    preferredDealTerms: Type.Optional(PreferredDealTermsSchema),
    programmaticGuaranteedTerms: Type.Optional(ProgrammaticGuaranteedTermsSchema),
    publisherProfile: Type.Optional(
      Type.String({
        description:
          'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
      }),
    ),
  },
  {
    ref: 'SendRfpRequest',
    description:
      'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
  },
)

export type SendRfpRequest = Static<typeof SendRfpRequestSchema>

export const SetReadyToServeRequestSchema = Type.Object(
  {},
  {
    ref: 'SetReadyToServeRequest',
    description: 'Request message for setting ready to serve for a finalized deal.',
  },
)

export type SetReadyToServeRequest = Static<typeof SetReadyToServeRequestSchema>

export const SubscribeAuctionPackageRequestSchema = Type.Object(
  {},
  {
    ref: 'SubscribeAuctionPackageRequest',
    description: 'Request message for SubscribeAuctionPackage.',
  },
)

export type SubscribeAuctionPackageRequest = Static<typeof SubscribeAuctionPackageRequestSchema>

export const SubscribeClientsRequestSchema = Type.Object(
  {
    clients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
      }),
    ),
  },
  {
    ref: 'SubscribeClientsRequest',
    description: 'Request message for SubscribeAuctionPackageClients.',
  },
)

export type SubscribeClientsRequest = Static<typeof SubscribeClientsRequestSchema>

export const UnsubscribeAuctionPackageRequestSchema = Type.Object(
  {},
  {
    ref: 'UnsubscribeAuctionPackageRequest',
    description: 'Request message for UnsubscribeAuctionPackage.',
  },
)

export type UnsubscribeAuctionPackageRequest = Static<typeof UnsubscribeAuctionPackageRequestSchema>

export const UnsubscribeClientsRequestSchema = Type.Object(
  {
    clients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
      }),
    ),
  },
  {
    ref: 'UnsubscribeClientsRequest',
    description: 'Request message for UnsubscribeAuctionPackage.',
  },
)

export type UnsubscribeClientsRequest = Static<typeof UnsubscribeClientsRequestSchema>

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
