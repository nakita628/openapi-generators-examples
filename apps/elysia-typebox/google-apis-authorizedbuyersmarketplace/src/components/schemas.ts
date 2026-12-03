import { t } from 'elysia'

export const AcceptProposalRequestSchema = t.Object(
  {
    proposalRevision: t.Optional(
      t.String({ description: 'The last known client revision number of the proposal.' }),
    ),
  },
  {
    description:
      'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
  },
)

export const ActivateClientRequestSchema = t.Object(
  {},
  { description: 'Request message for activating a client.' },
)

export const ActivateClientUserRequestSchema = t.Object(
  {},
  { description: 'Request message for activating a client user.' },
)

export const AdSizeSchema = t.Object(
  {
    height: t.Optional(
      t.String({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID'], {
        description: 'The type of the ad slot size.',
        default: undefined,
      }),
    ),
    width: t.Optional(
      t.String({
        description:
          'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
  },
  { description: 'Represents size of a single ad slot, or a creative.' },
)

export const AddCreativeRequestSchema = t.Object(
  {
    creative: t.Optional(
      t.String({
        description:
          'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
      }),
    ),
  },
  {
    description:
      'Request message for adding creative to be used in the bidding process for the finalized deal.',
  },
)

export const NoteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When this note was created.', readOnly: true }),
    ),
    creatorRole: t.ReadonlyOptional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'Output only. The role who created the note.',
        readOnly: true,
        default: undefined,
      }),
    ),
    note: t.Optional(
      t.String({ description: 'The text of the note. Maximum length is 1024 characters.' }),
    ),
  },
  {
    description:
      'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
  },
)

export const AddNoteRequestSchema = t.Object(
  { note: t.Optional(NoteSchema) },
  { description: 'Request to add a note.' },
)

export const AuctionPackageSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time the auction package was created.',
        readOnly: true,
      }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A description of the auction package.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The display_name assigned to the auction package.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
      }),
    ),
    subscribedClients: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
  },
)

export const CreativeRequirementsSchema = t.Object(
  {
    creativeFormat: t.ReadonlyOptional(
      t.UnionEnum(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO'], {
        description:
          'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
        readOnly: true,
        default: undefined,
      }),
    ),
    creativePreApprovalPolicy: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED',
          'SELLER_PRE_APPROVAL_REQUIRED',
          'SELLER_PRE_APPROVAL_NOT_REQUIRED',
        ],
        {
          description: 'Output only. Specifies the creative pre-approval policy.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    creativeSafeFrameCompatibility: t.ReadonlyOptional(
      t.UnionEnum(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'], {
        description: 'Output only. Specifies whether the creative is safeFrame compatible.',
        readOnly: true,
        default: undefined,
      }),
    ),
    maxAdDurationMs: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
        readOnly: true,
      }),
    ),
    programmaticCreativeSource: t.ReadonlyOptional(
      t.UnionEnum(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER'], {
        description:
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
        readOnly: true,
        default: undefined,
      }),
    ),
    skippableAdType: t.ReadonlyOptional(
      t.UnionEnum(
        ['SKIPPABLE_AD_TYPE_UNSPECIFIED', 'SKIPPABLE', 'INSTREAM_SELECT', 'NOT_SKIPPABLE', 'ANY'],
        {
          description:
            'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Message captures data about the creatives in the deal.' },
)

export const FrequencyCapSchema = t.Object(
  {
    maxImpressions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of impressions that can be served to a user within the specified time period.',
      }),
    ),
    timeUnitType: t.Optional(
      t.UnionEnum(
        [
          'TIME_UNIT_TYPE_UNSPECIFIED',
          'MINUTE',
          'HOUR',
          'DAY',
          'WEEK',
          'MONTH',
          'LIFETIME',
          'POD',
          'STREAM',
        ],
        {
          description:
            'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
          default: undefined,
        },
      ),
    ),
    timeUnitsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
      }),
    ),
  },
  { description: 'Message contains details about publisher-set frequency caps of the delivery.' },
)

export const DeliveryControlSchema = t.Object(
  {
    companionDeliveryType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'COMPANION_DELIVERY_TYPE_UNSPECIFIED',
          'DELIVERY_OPTIONAL',
          'DELIVERY_AT_LEAST_ONE',
          'DELIVERY_ALL',
        ],
        {
          description: 'Output only. Specifies roadblocking in a main companion lineitem.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    creativeRotationType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CREATIVE_ROTATION_TYPE_UNSPECIFIED',
          'ROTATION_EVEN',
          'ROTATION_OPTIMIZED',
          'ROTATION_MANUAL',
          'ROTATION_SEQUENTIAL',
        ],
        {
          description:
            'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    deliveryRateType: t.ReadonlyOptional(
      t.UnionEnum(
        ['DELIVERY_RATE_TYPE_UNSPECIFIED', 'EVENLY', 'FRONT_LOADED', 'AS_FAST_AS_POSSIBLE'],
        {
          description: 'Output only. Specifies how the impression delivery will be paced.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    frequencyCap: t.ReadonlyOptional(
      t.Array(FrequencyCapSchema, {
        description:
          'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
        readOnly: true,
      }),
    ),
    roadblockingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ROADBLOCKING_TYPE_UNSPECIFIED',
          'ONLY_ONE',
          'ONE_OR_MORE',
          'AS_MANY_AS_POSSIBLE',
          'ALL_ROADBLOCK',
          'CREATIVE_SET',
        ],
        {
          description: 'Output only. Specifies the roadblocking type in display creatives.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Message contains details about how the deal will be paced.' },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const PriceSchema = t.Object(
  {
    amount: t.Optional(MoneySchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'CPM', 'CPD'], {
        description: 'The pricing type for the deal.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a price and a pricing type for a deal.' },
)

export const PreferredDealTermsSchema = t.Object(
  { fixedPrice: t.Optional(PriceSchema) },
  { description: 'Pricing terms for Preferred Deals.' },
)

export const PrivateAuctionTermsSchema = t.Object(
  {
    floorPrice: t.Optional(PriceSchema),
    openAuctionAllowed: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Pricing terms for Private Auctions.' },
)

export const ProgrammaticGuaranteedTermsSchema = t.Object(
  {
    fixedPrice: t.Optional(PriceSchema),
    guaranteedLooks: t.Optional(t.String({ description: 'Count of guaranteed looks.' })),
    impressionCap: t.Optional(
      t.String({
        description:
          'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
      }),
    ),
    minimumDailyLooks: t.Optional(
      t.String({ description: 'Daily minimum looks for CPD deal types.' }),
    ),
    percentShareOfVoice: t.Optional(
      t.String({
        description:
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
      }),
    ),
    reservationType: t.Optional(
      t.UnionEnum(['RESERVATION_TYPE_UNSPECIFIED', 'STANDARD', 'SPONSORSHIP'], {
        description:
          'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
        default: undefined,
      }),
    ),
  },
  { description: 'Pricing terms for Programmatic Guaranteed Deals.' },
)

export const TimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const DayPartSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Day of week for the period.', default: undefined },
      ),
    ),
    endTime: t.Optional(TimeOfDaySchema),
    startTime: t.Optional(TimeOfDaySchema),
  },
  { description: 'Defines targeting for a period of time on a specific week day.' },
)

export const DayPartTargetingSchema = t.Object(
  {
    dayParts: t.Optional(
      t.Array(DayPartSchema, { description: 'The targeted weekdays and times' }),
    ),
    timeZoneType: t.Optional(
      t.UnionEnum(['TIME_ZONE_TYPE_UNSPECIFIED', 'SELLER', 'USER'], {
        description: 'The time zone type of the day parts',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents Daypart targeting.' },
)

export const CriteriaTargetingSchema = t.Object(
  {
    excludedCriteriaIds: t.Optional(
      t.Array(t.String(), { description: 'A list of numeric IDs to be excluded.' }),
    ),
    targetedCriteriaIds: t.Optional(
      t.Array(t.String(), { description: 'A list of numeric IDs to be included.' }),
    ),
  },
  {
    description:
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
  },
)

export const InventorySizeTargetingSchema = t.Object(
  {
    excludedInventorySizes: t.Optional(
      t.Array(AdSizeSchema, { description: 'A list of inventory sizes to be excluded.' }),
    ),
    targetedInventorySizes: t.Optional(
      t.Array(AdSizeSchema, { description: 'A list of inventory sizes to be included.' }),
    ),
  },
  { description: 'Represents the size of an ad unit that can be targeted on a bid request.' },
)

export const InventoryTypeTargetingSchema = t.Object(
  {
    inventoryTypes: t.Optional(
      t.Array(
        t.UnionEnum(['INVENTORY_TYPE_UNSPECIFIED', 'BROWSER', 'MOBILE_APP', 'VIDEO_PLAYER'], {
          default: undefined,
        }),
        { description: 'The list of targeted inventory types for the bid request.' },
      ),
    ),
  },
  { description: 'Targeting of the inventory types a bid request can originate from.' },
)

export const FirstPartyMobileApplicationTargetingSchema = t.Object(
  {
    excludedAppIds: t.Optional(
      t.Array(t.String(), { description: 'A list of application IDs to be excluded.' }),
    ),
    targetedAppIds: t.Optional(
      t.Array(t.String(), { description: 'A list of application IDs to be included.' }),
    ),
  },
  {
    description:
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
  },
)

export const MobileApplicationTargetingSchema = t.Object(
  { firstPartyTargeting: t.Optional(FirstPartyMobileApplicationTargetingSchema) },
  { description: 'Mobile application targeting settings.' },
)

export const UriTargetingSchema = t.Object(
  {
    excludedUris: t.Optional(
      t.Array(t.String(), { description: 'A list of URLs to be excluded.' }),
    ),
    targetedUris: t.Optional(
      t.Array(t.String(), { description: 'A list of URLs to be included.' }),
    ),
  },
  {
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  },
)

export const PlacementTargetingSchema = t.Object(
  {
    mobileApplicationTargeting: t.Optional(MobileApplicationTargetingSchema),
    uriTargeting: t.Optional(UriTargetingSchema),
  },
  {
    description:
      "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
  },
)

export const OperatingSystemTargetingSchema = t.Object(
  {
    operatingSystemCriteria: t.Optional(CriteriaTargetingSchema),
    operatingSystemVersionCriteria: t.Optional(CriteriaTargetingSchema),
  },
  { description: 'Represents targeting information for operating systems.' },
)

export const TechnologyTargetingSchema = t.Object(
  {
    deviceCapabilityTargeting: t.Optional(CriteriaTargetingSchema),
    deviceCategoryTargeting: t.Optional(CriteriaTargetingSchema),
    operatingSystemTargeting: t.Optional(OperatingSystemTargetingSchema),
  },
  { description: 'Represents targeting about various types of technology.' },
)

export const VideoTargetingSchema = t.Object(
  {
    excludedPositionTypes: t.Optional(
      t.Array(
        t.UnionEnum(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL'], {
          default: undefined,
        }),
        {
          description:
            'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
        },
      ),
    ),
    targetedPositionTypes: t.Optional(
      t.Array(
        t.UnionEnum(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL'], {
          default: undefined,
        }),
        {
          description:
            'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
        },
      ),
    ),
  },
  { description: 'Represents targeting information about video.' },
)

export const MarketplaceTargetingSchema = t.Object(
  {
    daypartTargeting: t.Optional(DayPartTargetingSchema),
    geoTargeting: t.ReadonlyOptional(CriteriaTargetingSchema),
    inventorySizeTargeting: t.ReadonlyOptional(InventorySizeTargetingSchema),
    inventoryTypeTargeting: t.ReadonlyOptional(InventoryTypeTargetingSchema),
    placementTargeting: t.ReadonlyOptional(PlacementTargetingSchema),
    technologyTargeting: t.ReadonlyOptional(TechnologyTargetingSchema),
    userListTargeting: t.Optional(CriteriaTargetingSchema),
    videoTargeting: t.ReadonlyOptional(VideoTargetingSchema),
  },
  {
    description:
      'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  },
)

export const DealSchema = t.Object(
  {
    billedBuyer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    client: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time of the deal creation.', readOnly: true }),
    ),
    creativeRequirements: t.ReadonlyOptional(CreativeRequirementsSchema),
    dealType: t.ReadonlyOptional(
      t.UnionEnum(
        ['DEAL_TYPE_UNSPECIFIED', 'PREFERRED_DEAL', 'PRIVATE_AUCTION', 'PROGRAMMATIC_GUARANTEED'],
        { description: 'Output only. Type of deal.', readOnly: true, default: undefined },
      ),
    ),
    deliveryControl: t.ReadonlyOptional(DeliveryControlSchema),
    description: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Free text description for the deal terms.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
        readOnly: true,
      }),
    ),
    estimatedGrossSpend: t.Optional(MoneySchema),
    flightEndTime: t.Optional(
      t.String({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
      }),
    ),
    flightStartTime: t.Optional(
      t.String({
        description:
          'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
      }),
    ),
    preferredDealTerms: t.Optional(PreferredDealTermsSchema),
    privateAuctionTerms: t.Optional(PrivateAuctionTermsSchema),
    programmaticGuaranteedTerms: t.Optional(ProgrammaticGuaranteedTermsSchema),
    proposalRevision: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    publisherProfile: t.Optional(
      t.String({
        description:
          'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
      }),
    ),
    sellerTimeZone: t.ReadonlyOptional(TimeZoneSchema),
    targeting: t.Optional(MarketplaceTargetingSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
  },
)

export const UpdateDealRequestSchema = t.Object(
  {
    deal: t.Optional(DealSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
      }),
    ),
  },
  { description: 'Request message for updating the deal at the given revision number.' },
)

export const BatchUpdateDealsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(UpdateDealRequestSchema, {
        description: 'Required. List of request messages to update deals.',
      }),
    ),
  },
  { description: 'Request message for batch updating deals.' },
)

export const BatchUpdateDealsResponseSchema = t.Object(
  { deals: t.Optional(t.Array(DealSchema, { description: 'Deals updated.' })) },
  { description: 'Response message for batch updating deals.' },
)

export const CancelNegotiationRequestSchema = t.Object(
  {},
  { description: 'Request to cancel an ongoing negotiation.' },
)

export const ClientSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
        readOnly: true,
      }),
    ),
    partnerClientId: t.Optional(
      t.String({
        description:
          'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
          'CLIENT_ROLE_UNSPECIFIED',
          'CLIENT_DEAL_VIEWER',
          'CLIENT_DEAL_NEGOTIATOR',
          'CLIENT_DEAL_APPROVER',
        ],
        {
          description:
            'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
          default: undefined,
        },
      ),
    ),
    sellerVisible: t.Optional(
      t.Boolean({ description: 'Whether the client will be visible to sellers.' }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'], {
        description: 'Output only. The state of the client.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
  },
)

export const ClientUserSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          "Required. The client user's email address that has to be unique across all users for the same client.",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'INACTIVE'], {
        description: 'Output only. The state of the client user.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
  },
)

export const ContactSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display_name of the contact.' })),
    email: t.Optional(t.String({ description: 'Email address for the contact.' })),
  },
  { description: 'Contains information on how a buyer or seller can be reached.' },
)

export const DeactivateClientRequestSchema = t.Object(
  {},
  { description: 'Request message for disabling a client.' },
)

export const DeactivateClientUserRequestSchema = t.Object(
  {},
  { description: 'Request message for deactivating a client user.' },
)

export const DealPausingInfoSchema = t.Object(
  {
    pauseReason: t.Optional(
      t.String({ description: 'The reason for the pausing of the deal; empty for active deals.' }),
    ),
    pauseRole: t.Optional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'The party that first paused the deal; unspecified for active deals.',
        default: undefined,
      }),
    ),
    pausingConsented: t.Optional(
      t.Boolean({
        description: 'Whether pausing is consented between buyer and seller for the deal.',
      }),
    ),
  },
  { description: 'Information related to deal pausing.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const RtbMetricsSchema = t.Object(
  {
    adImpressions7Days: t.Optional(t.String({ description: 'Ad impressions in last 7 days.' })),
    bidRate7Days: t.Optional(
      t.Number({
        format: 'double',
        description: 'Bid rate in last 7 days, calculated by (bids / bid requests).',
      }),
    ),
    bidRequests7Days: t.Optional(t.String({ description: 'Bid requests in last 7 days.' })),
    bids7Days: t.Optional(t.String({ description: 'Bids in last 7 days.' })),
    filteredBidRate7Days: t.Optional(
      t.Number({
        format: 'double',
        description: 'Filtered bid rate in last 7 days, calculated by (filtered bids / bids).',
      }),
    ),
    mustBidRateCurrentMonth: t.Optional(
      t.Number({ format: 'double', description: 'Must bid rate for current month.' }),
    ),
  },
  {
    description:
      'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
  },
)

export const FinalizedDealSchema = t.Object(
  {
    deal: t.Optional(DealSchema),
    dealPausingInfo: t.Optional(DealPausingInfoSchema),
    dealServingStatus: t.Optional(
      t.UnionEnum(
        [
          'DEAL_SERVING_STATUS_UNSPECIFIED',
          'ACTIVE',
          'ENDED',
          'PAUSED_BY_BUYER',
          'PAUSED_BY_SELLER',
        ],
        { description: 'Serving status of the deal.', default: undefined },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
      }),
    ),
    readyToServe: t.Optional(
      t.Boolean({ description: 'Whether the Programmatic Guaranteed deal is ready for serving.' }),
    ),
    rtbMetrics: t.Optional(RtbMetricsSchema),
  },
  {
    description:
      "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
  },
)

export const ListAuctionPackagesResponseSchema = t.Object(
  {
    auctionPackages: t.Optional(
      t.Array(AuctionPackageSchema, { description: 'The list of auction packages.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for listing auction packages.' },
)

export const ListClientUsersResponseSchema = t.Object(
  {
    clientUsers: t.Optional(
      t.Array(ClientUserSchema, { description: 'The returned list of client users.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for the list method.' },
)

export const ListClientsResponseSchema = t.Object(
  {
    clients: t.Optional(t.Array(ClientSchema, { description: 'The returned list of clients.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for the list method.' },
)

export const ListDealsResponseSchema = t.Object(
  {
    deals: t.Optional(t.Array(DealSchema, { description: 'The list of deals.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page of results.' }),
    ),
  },
  { description: 'Response message for listing deals in a proposal.' },
)

export const ListFinalizedDealsResponseSchema = t.Object(
  {
    finalizedDeals: t.Optional(
      t.Array(FinalizedDealSchema, { description: 'The list of finalized deals.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page of results.' }),
    ),
  },
  { description: 'Response message for listing finalized deals.' },
)

export const PrivateDataSchema = t.Object(
  {
    referenceId: t.Optional(
      t.String({
        description:
          'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      }),
    ),
  },
  {
    description: 'Buyers are allowed to store certain types of private data in a proposal or deal.',
  },
)

export const ProposalSchema = t.Object(
  {
    billedBuyer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
        readOnly: true,
      }),
    ),
    buyerContacts: t.Optional(
      t.Array(ContactSchema, { description: 'Contact information for the buyer.' }),
    ),
    buyerPrivateData: t.Optional(PrivateDataSchema),
    client: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
        readOnly: true,
      }),
    ),
    dealType: t.ReadonlyOptional(
      t.UnionEnum(
        ['DEAL_TYPE_UNSPECIFIED', 'PREFERRED_DEAL', 'PRIVATE_AUCTION', 'PROGRAMMATIC_GUARANTEED'],
        {
          description: 'Output only. Type of deal the proposal contains.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
        readOnly: true,
      }),
    ),
    isRenegotiating: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True if the proposal was previously finalized and is now being renegotiated.',
        readOnly: true,
      }),
    ),
    lastUpdaterOrCommentorRole: t.ReadonlyOptional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description:
          'Output only. The role of the last user that either updated the proposal or left a comment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
      }),
    ),
    notes: t.Optional(
      t.Array(NoteSchema, {
        description: 'A list of notes from the buyer and the seller attached to this proposal.',
      }),
    ),
    originatorRole: t.ReadonlyOptional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'Output only. Indicates whether the buyer/seller created the proposal.',
        readOnly: true,
        default: undefined,
      }),
    ),
    pausingConsented: t.Optional(
      t.Boolean({
        description:
          'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
      }),
    ),
    proposalRevision: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    publisherProfile: t.Optional(
      t.String({
        description:
          'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    sellerContacts: t.ReadonlyOptional(
      t.Array(ContactSchema, {
        description: 'Output only. Contact information for the seller.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'BUYER_REVIEW_REQUESTED',
          'SELLER_REVIEW_REQUESTED',
          'BUYER_ACCEPTANCE_REQUESTED',
          'FINALIZED',
          'TERMINATED',
        ],
        {
          description: 'Output only. Indicates the state of the proposal.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    termsAndConditions: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the proposal was last revised.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
  },
)

export const ListProposalsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    proposals: t.Optional(t.Array(ProposalSchema, { description: 'The list of proposals.' })),
  },
  { description: 'Response message for listing proposals.' },
)

export const PublisherProfileMobileApplicationSchema = t.Object(
  {
    appStore: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
          default: undefined,
        },
      ),
    ),
    externalAppId: t.Optional(
      t.String({
        description:
          'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the app.' })),
  },
  { description: 'A mobile application that contains a external app ID, name, and app store.' },
)

export const PublisherProfileSchema = t.Object(
  {
    audienceDescription: t.Optional(
      t.String({ description: "Description on the publisher's audience." }),
    ),
    directDealsContact: t.Optional(
      t.String({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    domains: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
      }),
    ),
    isParent: t.Optional(
      t.Boolean({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
      }),
    ),
    logoUrl: t.Optional(
      t.String({
        description:
          'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
      }),
    ),
    mediaKitUrl: t.Optional(
      t.String({ description: 'URL to additional marketing and sales materials.' }),
    ),
    mobileApps: t.Optional(
      t.Array(PublisherProfileMobileApplicationSchema, {
        description:
          'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
      }),
    ),
    overview: t.Optional(t.String({ description: 'Overview of the publisher.' })),
    pitchStatement: t.Optional(
      t.String({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      }),
    ),
    programmaticDealsContact: t.Optional(
      t.String({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    publisherCode: t.Optional(
      t.String({
        description:
          "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
      }),
    ),
    samplePageUrl: t.Optional(t.String({ description: 'URL to a sample content page.' })),
    topHeadlines: t.Optional(
      t.Array(t.String(), {
        description:
          'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
      }),
    ),
  },
  {
    description:
      'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
  },
)

export const ListPublisherProfilesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page of results.' }),
    ),
    publisherProfiles: t.Optional(
      t.Array(PublisherProfileSchema, { description: 'The list of matching publisher profiles.' }),
    ),
  },
  { description: 'Response message for profiles visible to the buyer.' },
)

export const PauseFinalizedDealRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        description:
          'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
      }),
    ),
  },
  { description: 'Request message for pausing a finalized deal.' },
)

export const ResumeFinalizedDealRequestSchema = t.Object(
  {},
  { description: 'Request message for resuming a finalized deal.' },
)

export const SendRfpRequestSchema = t.Object(
  {
    buyerContacts: t.Optional(
      t.Array(ContactSchema, { description: 'Contact information for the buyer.' }),
    ),
    client: t.Optional(
      t.String({
        description:
          'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Required. The display name of the proposal being created by this RFP.',
      }),
    ),
    estimatedGrossSpend: t.Optional(MoneySchema),
    flightEndTime: t.Optional(
      t.String({
        description:
          'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      }),
    ),
    flightStartTime: t.Optional(
      t.String({
        description:
          'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
      }),
    ),
    geoTargeting: t.Optional(CriteriaTargetingSchema),
    inventorySizeTargeting: t.Optional(InventorySizeTargetingSchema),
    note: t.Optional(
      t.String({
        description: 'A message that is sent to the publisher. Maximum length is 1024 characters.',
      }),
    ),
    preferredDealTerms: t.Optional(PreferredDealTermsSchema),
    programmaticGuaranteedTerms: t.Optional(ProgrammaticGuaranteedTermsSchema),
    publisherProfile: t.Optional(
      t.String({
        description:
          'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
      }),
    ),
  },
  {
    description:
      'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
  },
)

export const SetReadyToServeRequestSchema = t.Object(
  {},
  { description: 'Request message for setting ready to serve for a finalized deal.' },
)

export const SubscribeAuctionPackageRequestSchema = t.Object(
  {},
  { description: 'Request message for SubscribeAuctionPackage.' },
)

export const SubscribeClientsRequestSchema = t.Object(
  {
    clients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
      }),
    ),
  },
  { description: 'Request message for SubscribeAuctionPackageClients.' },
)

export const UnsubscribeAuctionPackageRequestSchema = t.Object(
  {},
  { description: 'Request message for UnsubscribeAuctionPackage.' },
)

export const UnsubscribeClientsRequestSchema = t.Object(
  {
    clients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
      }),
    ),
  },
  { description: 'Request message for UnsubscribeAuctionPackage.' },
)
