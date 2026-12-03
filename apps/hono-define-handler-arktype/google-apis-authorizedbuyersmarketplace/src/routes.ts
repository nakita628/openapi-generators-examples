import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptProposalRequestSchema = type({
  'proposalRevision?': type('string').describe(
    'The last known client revision number of the proposal.',
  ),
}).describe(
  'Request to accept a proposal. Accepting a proposal implies acceptance of the publisher terms_and_conditions, if any.',
)

export type AcceptProposalRequest = typeof AcceptProposalRequestSchema.infer

export const ActivateClientRequestSchema = type({}).describe(
  'Request message for activating a client.',
)

export type ActivateClientRequest = typeof ActivateClientRequestSchema.infer

export const ActivateClientUserRequestSchema = type({}).describe(
  'Request message for activating a client user.',
)

export type ActivateClientUserRequest = typeof ActivateClientUserRequestSchema.infer

export const AdSizeSchema = type({
  'height?': type('string').describe(
    'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'PIXEL' | 'INTERSTITIAL' | 'NATIVE' | 'FLUID'").describe(
    'The type of the ad slot size.',
  ),
  'width?': type('string').describe(
    'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
  ),
}).describe('Represents size of a single ad slot, or a creative.')

export type AdSize = typeof AdSizeSchema.infer

export const AddCreativeRequestSchema = type({
  'creative?': type('string').describe(
    'Name of the creative to add to the finalized deal, in the format `buyers/{buyerAccountId}/creatives/{creativeId}`. See creative.name.',
  ),
}).describe(
  'Request message for adding creative to be used in the bidding process for the finalized deal.',
)

export type AddCreativeRequest = typeof AddCreativeRequestSchema.infer

export const NoteSchema = type({
  'createTime?': type('string').describe('Output only. When this note was created.'),
  'creatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'Output only. The role who created the note.',
  ),
  'note?': type('string').describe('The text of the note. Maximum length is 1024 characters.'),
}).describe(
  'A text note attached to the proposal to facilitate the communication between buyers and sellers.',
)

export type Note = typeof NoteSchema.infer

export const AddNoteRequestSchema = type({
  'note?': NoteSchema.describe('The note to add.'),
}).describe('Request to add a note.')

export type AddNoteRequest = typeof AddNoteRequestSchema.infer

export const AuctionPackageSchema = type({
  'createTime?': type('string').describe('Output only. Time the auction package was created.'),
  'creator?': type('string').describe(
    'Output only. The buyer that created this auction package. Format: `buyers/{buyerAccountId}`',
  ),
  'description?': type('string').describe('Output only. A description of the auction package.'),
  'displayName?': type('string').describe('The display_name assigned to the auction package.'),
  'name?': type('string').describe(
    'Immutable. The unique identifier for the auction package. Format: `buyers/{accountId}/auctionPackages/{auctionPackageId}` The auction_package_id part of name is sent in the BidRequest to all RTB bidders and is returned as deal_id by the bidder in the BidResponse.',
  ),
  'subscribedClients?': type('string[]').describe(
    'Output only. The list of clients of the current buyer that are subscribed to the AuctionPackage. Format: `buyers/{buyerAccountId}/clients/{clientAccountId}`',
  ),
  'updateTime?': type('string').describe(
    'Output only. Time the auction package was last updated. This value is only increased when this auction package is updated but never when a buyer subscribed.',
  ),
}).describe(
  "Defines a segment of inventory that buyer wants to buy. It's created by buyer and could be shared with multiple buyers.",
)

export type AuctionPackage = typeof AuctionPackageSchema.infer

export const CreativeRequirementsSchema = type({
  'creativeFormat?': type("'CREATIVE_FORMAT_UNSPECIFIED' | 'DISPLAY' | 'VIDEO'").describe(
    'Output only. The format of the creative, only applicable for programmatic guaranteed and preferred deals.',
  ),
  'creativePreApprovalPolicy?': type(
    "'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED' | 'SELLER_PRE_APPROVAL_REQUIRED' | 'SELLER_PRE_APPROVAL_NOT_REQUIRED'",
  ).describe('Output only. Specifies the creative pre-approval policy.'),
  'creativeSafeFrameCompatibility?': type(
    "'CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED' | 'COMPATIBLE' | 'INCOMPATIBLE'",
  ).describe('Output only. Specifies whether the creative is safeFrame compatible.'),
  'maxAdDurationMs?': type('string').describe(
    'Output only. The max duration of the video creative in milliseconds. only applicable for deals with video creatives.',
  ),
  'programmaticCreativeSource?': type(
    "'PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED' | 'ADVERTISER' | 'PUBLISHER'",
  ).describe(
    'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by the buyer.',
  ),
  'skippableAdType?': type(
    "'SKIPPABLE_AD_TYPE_UNSPECIFIED' | 'SKIPPABLE' | 'INSTREAM_SELECT' | 'NOT_SKIPPABLE' | 'ANY'",
  ).describe(
    'Output only. Skippable video ads allow viewers to skip ads after 5 seconds. Only applicable for deals with video creatives.',
  ),
}).describe('Message captures data about the creatives in the deal.')

export type CreativeRequirements = typeof CreativeRequirementsSchema.infer

export const FrequencyCapSchema = type({
  'maxImpressions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of impressions that can be served to a user within the specified time period.',
  ),
  'timeUnitType?': type(
    "'TIME_UNIT_TYPE_UNSPECIFIED' | 'MINUTE' | 'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'LIFETIME' | 'POD' | 'STREAM'",
  ).describe(
    'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
  ),
  'timeUnitsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
  ),
}).describe('Message contains details about publisher-set frequency caps of the delivery.')

export type FrequencyCap = typeof FrequencyCapSchema.infer

export const DeliveryControlSchema = type({
  'companionDeliveryType?': type(
    "'COMPANION_DELIVERY_TYPE_UNSPECIFIED' | 'DELIVERY_OPTIONAL' | 'DELIVERY_AT_LEAST_ONE' | 'DELIVERY_ALL'",
  ).describe('Output only. Specifies roadblocking in a main companion lineitem.'),
  'creativeRotationType?': type(
    "'CREATIVE_ROTATION_TYPE_UNSPECIFIED' | 'ROTATION_EVEN' | 'ROTATION_OPTIMIZED' | 'ROTATION_MANUAL' | 'ROTATION_SEQUENTIAL'",
  ).describe(
    'Output only. Specifies strategy to use for selecting a creative when multiple creatives of the same size are available.',
  ),
  'deliveryRateType?': type(
    "'DELIVERY_RATE_TYPE_UNSPECIFIED' | 'EVENLY' | 'FRONT_LOADED' | 'AS_FAST_AS_POSSIBLE'",
  ).describe('Output only. Specifies how the impression delivery will be paced.'),
  'frequencyCap?': type(FrequencyCapSchema)
    .array()
    .describe(
      'Output only. Specifies any frequency caps. Cannot be filtered within ListDealsRequest.',
    ),
  'roadblockingType?': type(
    "'ROADBLOCKING_TYPE_UNSPECIFIED' | 'ONLY_ONE' | 'ONE_OR_MORE' | 'AS_MANY_AS_POSSIBLE' | 'ALL_ROADBLOCK' | 'CREATIVE_SET'",
  ).describe('Output only. Specifies the roadblocking type in display creatives.'),
}).describe('Message contains details about how the deal will be paced.')

export type DeliveryControl = typeof DeliveryControlSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type Money = typeof MoneySchema.infer

export const PriceSchema = type({
  'amount?': MoneySchema.describe('The actual price with currency specified.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'CPM' | 'CPD'").describe('The pricing type for the deal.'),
}).describe('Represents a price and a pricing type for a deal.')

export type Price = typeof PriceSchema.infer

export const PreferredDealTermsSchema = type({
  'fixedPrice?': PriceSchema.describe('Fixed price for the deal.'),
}).describe('Pricing terms for Preferred Deals.')

export type PreferredDealTerms = typeof PreferredDealTermsSchema.infer

export const PrivateAuctionTermsSchema = type({
  'floorPrice?': PriceSchema.describe(
    'The minimum price buyer has to bid to compete in the private auction.',
  ),
  'openAuctionAllowed?': type('boolean').describe(
    'Output only. True if open auction buyers are allowed to compete with invited buyers in this private auction.',
  ),
}).describe('Pricing terms for Private Auctions.')

export type PrivateAuctionTerms = typeof PrivateAuctionTermsSchema.infer

export const ProgrammaticGuaranteedTermsSchema = type({
  'fixedPrice?': PriceSchema.describe('Fixed price for the deal.'),
  'guaranteedLooks?': type('string').describe('Count of guaranteed looks.'),
  'impressionCap?': type('string').describe(
    'The lifetime impression cap for CPM Sponsorship deals. Deal will stop serving when cap is reached.',
  ),
  'minimumDailyLooks?': type('string').describe('Daily minimum looks for CPD deal types.'),
  'percentShareOfVoice?': type('string').describe(
    "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached. Valid value is within range 0~100.",
  ),
  'reservationType?': type("'RESERVATION_TYPE_UNSPECIFIED' | 'STANDARD' | 'SPONSORSHIP'").describe(
    'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
  ),
}).describe('Pricing terms for Programmatic Guaranteed Deals.')

export type ProgrammaticGuaranteedTerms = typeof ProgrammaticGuaranteedTermsSchema.infer

export const TimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type TimeZone = typeof TimeZoneSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const DayPartSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Day of week for the period.'),
  'endTime?': TimeOfDaySchema.describe(
    'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
  ),
  'startTime?': TimeOfDaySchema.describe(
    'Hours in 24 hour time between 0 and 24, inclusive. Note: 24 is logically equivalent to 0, but is supported since in some cases there may need to be differentiation made between midnight on one day and midnight on the next day. Accepted values for minutes are [0, 15, 30, 45]. 0 is the only acceptable minute value for hour 24. Seconds and nanos are ignored.',
  ),
}).describe('Defines targeting for a period of time on a specific week day.')

export type DayPart = typeof DayPartSchema.infer

export const DayPartTargetingSchema = type({
  'dayParts?': type(DayPartSchema).array().describe('The targeted weekdays and times'),
  'timeZoneType?': type("'TIME_ZONE_TYPE_UNSPECIFIED' | 'SELLER' | 'USER'").describe(
    'The time zone type of the day parts',
  ),
}).describe('Represents Daypart targeting.')

export type DayPartTargeting = typeof DayPartTargetingSchema.infer

export const CriteriaTargetingSchema = type({
  'excludedCriteriaIds?': type('string[]').describe('A list of numeric IDs to be excluded.'),
  'targetedCriteriaIds?': type('string[]').describe('A list of numeric IDs to be included.'),
}).describe(
  'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs. This cannot be filtered using list filter syntax.',
)

export type CriteriaTargeting = typeof CriteriaTargetingSchema.infer

export const InventorySizeTargetingSchema = type({
  'excludedInventorySizes?': type(AdSizeSchema)
    .array()
    .describe('A list of inventory sizes to be excluded.'),
  'targetedInventorySizes?': type(AdSizeSchema)
    .array()
    .describe('A list of inventory sizes to be included.'),
}).describe('Represents the size of an ad unit that can be targeted on a bid request.')

export type InventorySizeTargeting = typeof InventorySizeTargetingSchema.infer

export const InventoryTypeTargetingSchema = type({
  'inventoryTypes?': type(
    "'INVENTORY_TYPE_UNSPECIFIED' | 'BROWSER' | 'MOBILE_APP' | 'VIDEO_PLAYER'",
  )
    .array()
    .describe('The list of targeted inventory types for the bid request.'),
}).describe('Targeting of the inventory types a bid request can originate from.')

export type InventoryTypeTargeting = typeof InventoryTypeTargetingSchema.infer

export const FirstPartyMobileApplicationTargetingSchema = type({
  'excludedAppIds?': type('string[]').describe('A list of application IDs to be excluded.'),
  'targetedAppIds?': type('string[]').describe('A list of application IDs to be included.'),
}).describe(
  'Represents a list of targeted and excluded mobile application IDs that publishers own. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
)

export type FirstPartyMobileApplicationTargeting =
  typeof FirstPartyMobileApplicationTargetingSchema.infer

export const MobileApplicationTargetingSchema = type({
  'firstPartyTargeting?': FirstPartyMobileApplicationTargetingSchema.describe(
    'Publisher owned apps to be targeted or excluded by the publisher to display the ads in.',
  ),
}).describe('Mobile application targeting settings.')

export type MobileApplicationTargeting = typeof MobileApplicationTargetingSchema.infer

export const UriTargetingSchema = type({
  'excludedUris?': type('string[]').describe('A list of URLs to be excluded.'),
  'targetedUris?': type('string[]').describe('A list of URLs to be included.'),
}).describe(
  "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
)

export type UriTargeting = typeof UriTargetingSchema.infer

export const PlacementTargetingSchema = type({
  'mobileApplicationTargeting?': MobileApplicationTargetingSchema.describe(
    "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
  ),
  'uriTargeting?': UriTargetingSchema.describe('URLs to be included/excluded.'),
}).describe(
  "Represents targeting about where the ads can appear, for example, certain sites or mobile applications. Different placement targeting types will be logically OR'ed.",
)

export type PlacementTargeting = typeof PlacementTargetingSchema.infer

export const OperatingSystemTargetingSchema = type({
  'operatingSystemCriteria?': CriteriaTargetingSchema.describe(
    'IDs of operating systems to be included/excluded.',
  ),
  'operatingSystemVersionCriteria?': CriteriaTargetingSchema.describe(
    'IDs of operating system versions to be included/excluded.',
  ),
}).describe('Represents targeting information for operating systems.')

export type OperatingSystemTargeting = typeof OperatingSystemTargetingSchema.infer

export const TechnologyTargetingSchema = type({
  'deviceCapabilityTargeting?': CriteriaTargetingSchema.describe(
    'IDs of device capabilities to be included/excluded.',
  ),
  'deviceCategoryTargeting?': CriteriaTargetingSchema.describe(
    'IDs of device categories to be included/excluded.',
  ),
  'operatingSystemTargeting?': OperatingSystemTargetingSchema.describe(
    'Operating system related targeting information.',
  ),
}).describe('Represents targeting about various types of technology.')

export type TechnologyTargeting = typeof TechnologyTargetingSchema.infer

export const VideoTargetingSchema = type({
  'excludedPositionTypes?': type("'POSITION_TYPE_UNSPECIFIED' | 'PREROLL' | 'MIDROLL' | 'POSTROLL'")
    .array()
    .describe(
      'A list of video positions to be excluded. When this field is populated, the targeted_position_types field must be empty.',
    ),
  'targetedPositionTypes?': type("'POSITION_TYPE_UNSPECIFIED' | 'PREROLL' | 'MIDROLL' | 'POSTROLL'")
    .array()
    .describe(
      'A list of video positions to be included. When this field is populated, the excluded_position_types field must be empty.',
    ),
}).describe('Represents targeting information about video.')

export type VideoTargeting = typeof VideoTargetingSchema.infer

export const MarketplaceTargetingSchema = type({
  'daypartTargeting?': DayPartTargetingSchema.describe('Daypart targeting information.'),
  'geoTargeting?': CriteriaTargetingSchema.describe(
    'Output only. Geo criteria IDs to be included/excluded.',
  ),
  'inventorySizeTargeting?': InventorySizeTargetingSchema.describe(
    'Output only. Inventory sizes to be included/excluded.',
  ),
  'inventoryTypeTargeting?': InventoryTypeTargetingSchema.describe(
    'Output only. Inventory type targeting information.',
  ),
  'placementTargeting?': PlacementTargetingSchema.describe(
    'Output only. Placement targeting information, for example, URL, mobile applications.',
  ),
  'technologyTargeting?': TechnologyTargetingSchema.describe(
    'Output only. Technology targeting information, for example, operating system, device category.',
  ),
  'userListTargeting?': CriteriaTargetingSchema.describe(
    'Buyer user list targeting information. User lists can be uploaded using https://developers.google.com/authorized-buyers/rtb/bulk-uploader.',
  ),
  'videoTargeting?': VideoTargetingSchema.describe('Output only. Video targeting information.'),
}).describe(
  'Targeting represents different criteria that can be used to target inventory. For example, they can choose to target inventory only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
)

export type MarketplaceTargeting = typeof MarketplaceTargetingSchema.infer

export const DealSchema = type({
  'billedBuyer?': type('string').describe(
    'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
  ),
  'buyer?': type('string').describe(
    'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
  ),
  'client?': type('string').describe(
    'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
  ),
  'createTime?': type('string').describe('Output only. The time of the deal creation.'),
  'creativeRequirements?': CreativeRequirementsSchema.describe(
    'Output only. Metadata about the creatives of this deal.',
  ),
  'dealType?': type(
    "'DEAL_TYPE_UNSPECIFIED' | 'PREFERRED_DEAL' | 'PRIVATE_AUCTION' | 'PROGRAMMATIC_GUARANTEED'",
  ).describe('Output only. Type of deal.'),
  'deliveryControl?': DeliveryControlSchema.describe(
    'Output only. Specifies the pacing set by the publisher.',
  ),
  'description?': type('string').describe('Output only. Free text description for the deal terms.'),
  'displayName?': type('string').describe(
    'Output only. The name of the deal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the deal.',
  ),
  'estimatedGrossSpend?': MoneySchema.describe(
    'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
  ),
  'flightEndTime?': type('string').describe(
    'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not necessary for Private Auction deals.',
  ),
  'flightStartTime?': type('string').describe(
    'Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
  ),
  'name?': type('string').describe(
    'Immutable. The unique identifier of the deal. Auto-generated by the server when a deal is created. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}',
  ),
  'preferredDealTerms?': PreferredDealTermsSchema.describe('The terms for preferred deals.'),
  'privateAuctionTerms?': PrivateAuctionTermsSchema.describe(
    'The terms for private auction deals.',
  ),
  'programmaticGuaranteedTerms?': ProgrammaticGuaranteedTermsSchema.describe(
    'The terms for programmatic guaranteed deals.',
  ),
  'proposalRevision?': type('string').describe(
    'Output only. The revision number for the proposal and is the same value as proposal.proposal_revision. Each update to deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
  ),
  'publisherProfile?': type('string').describe(
    'Immutable. Reference to the seller on the deal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}`',
  ),
  'sellerTimeZone?': TimeZoneSchema.describe(
    'Output only. Time zone of the seller used to mark the boundaries of a day for daypart targeting and CPD billing.',
  ),
  'targeting?': MarketplaceTargetingSchema.describe(
    'Specifies the subset of inventory targeted by the deal. Can be updated by the buyer before the deal is finalized.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the deal was last updated.'),
}).describe(
  'A deal represents a segment of inventory for displaying ads that contains the terms and targeting information that is used for serving as well as the deal stats and status. Note: A proposal may contain multiple deals.',
)

export type Deal = typeof DealSchema.infer

export const UpdateDealRequestSchema = type({
  'deal?': DealSchema.describe(
    "Required. The deal to update. The deal's `name` field is used to identify the deal to be updated. Note: proposal_revision will have to be provided within the resource or else an error will be thrown. Format: buyers/{accountId}/proposals/{proposalId}/deals/{dealId}",
  ),
  'updateMask?': type('string').describe(
    'List of fields to be updated. If empty or unspecified, the service will update all fields populated in the update request excluding the output only fields and primitive fields with default value. Note that explicit field mask is required in order to reset a primitive field back to its default value, for example, false for boolean fields, 0 for integer fields. A special field mask consisting of a single path "*" can be used to indicate full replacement(the equivalent of PUT method), updatable fields unset or unspecified in the input will be cleared or set to default value. Output only fields will be ignored regardless of the value of updateMask.',
  ),
}).describe('Request message for updating the deal at the given revision number.')

export type UpdateDealRequest = typeof UpdateDealRequestSchema.infer

export const BatchUpdateDealsRequestSchema = type({
  'requests?': type(UpdateDealRequestSchema)
    .array()
    .describe('Required. List of request messages to update deals.'),
}).describe('Request message for batch updating deals.')

export type BatchUpdateDealsRequest = typeof BatchUpdateDealsRequestSchema.infer

export const BatchUpdateDealsResponseSchema = type({
  'deals?': type(DealSchema).array().describe('Deals updated.'),
}).describe('Response message for batch updating deals.')

export type BatchUpdateDealsResponse = typeof BatchUpdateDealsResponseSchema.infer

export const CancelNegotiationRequestSchema = type({}).describe(
  'Request to cancel an ongoing negotiation.',
)

export type CancelNegotiationRequest = typeof CancelNegotiationRequestSchema.infer

export const ClientSchema = type({
  'displayName?': type('string').describe(
    'Required. Display name shown to publishers. Must be unique for clients without partnerClientId specified. Maximum length of 255 characters is allowed.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the client. Format: `buyers/{accountId}/clients/{clientAccountId}`',
  ),
  'partnerClientId?': type('string').describe(
    'Arbitrary unique identifier provided by the buyer. This field can be used to associate a client with an identifier in the namespace of the buyer, lookup clients by that identifier and verify whether an Authorized Buyers account of the client already exists. If present, must be unique across all the clients.',
  ),
  'role?': type(
    "'CLIENT_ROLE_UNSPECIFIED' | 'CLIENT_DEAL_VIEWER' | 'CLIENT_DEAL_NEGOTIATOR' | 'CLIENT_DEAL_APPROVER'",
  ).describe(
    'Required. The role assigned to the client. Each role implies a set of permissions granted to the client.',
  ),
  'sellerVisible?': type('boolean').describe('Whether the client will be visible to sellers.'),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'INACTIVE'").describe(
    'Output only. The state of the client.',
  ),
}).describe(
  "A client represents an agency, a brand, or an advertiser customer of the buyer. Based on the client's role, its client users will have varying levels of restricted access to the Marketplace and certain other sections of the Authorized Buyers UI.",
)

export type Client = typeof ClientSchema.infer

export const ClientUserSchema = type({
  'email?': type('string').describe(
    "Required. The client user's email address that has to be unique across all users for the same client.",
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the client user. Format: `buyers/{accountId}/clients/{clientAccountId}/users/{userId}`',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'INVITED' | 'ACTIVE' | 'INACTIVE'").describe(
    'Output only. The state of the client user.',
  ),
}).describe(
  'A user of a client who has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client.',
)

export type ClientUser = typeof ClientUserSchema.infer

export const ContactSchema = type({
  'displayName?': type('string').describe('The display_name of the contact.'),
  'email?': type('string').describe('Email address for the contact.'),
}).describe('Contains information on how a buyer or seller can be reached.')

export type Contact = typeof ContactSchema.infer

export const DeactivateClientRequestSchema = type({}).describe(
  'Request message for disabling a client.',
)

export type DeactivateClientRequest = typeof DeactivateClientRequestSchema.infer

export const DeactivateClientUserRequestSchema = type({}).describe(
  'Request message for deactivating a client user.',
)

export type DeactivateClientUserRequest = typeof DeactivateClientUserRequestSchema.infer

export const DealPausingInfoSchema = type({
  'pauseReason?': type('string').describe(
    'The reason for the pausing of the deal; empty for active deals.',
  ),
  'pauseRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'The party that first paused the deal; unspecified for active deals.',
  ),
  'pausingConsented?': type('boolean').describe(
    'Whether pausing is consented between buyer and seller for the deal.',
  ),
}).describe('Information related to deal pausing.')

export type DealPausingInfo = typeof DealPausingInfoSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const RtbMetricsSchema = type({
  'adImpressions7Days?': type('string').describe('Ad impressions in last 7 days.'),
  'bidRate7Days?': type('number').describe(
    'Bid rate in last 7 days, calculated by (bids / bid requests).',
  ),
  'bidRequests7Days?': type('string').describe('Bid requests in last 7 days.'),
  'bids7Days?': type('string').describe('Bids in last 7 days.'),
  'filteredBidRate7Days?': type('number').describe(
    'Filtered bid rate in last 7 days, calculated by (filtered bids / bids).',
  ),
  'mustBidRateCurrentMonth?': type('number').describe('Must bid rate for current month.'),
}).describe(
  'Real-time bidding metrics. For what each metric means refer to [Report metrics](https://support.google.com/adxbuyer/answer/6115195#report-metrics)',
)

export type RtbMetrics = typeof RtbMetricsSchema.infer

export const FinalizedDealSchema = type({
  'deal?': DealSchema.describe(
    'A copy of the Deal made upon finalization. During renegotiation, this will reflect the last finalized deal before renegotiation was initiated.',
  ),
  'dealPausingInfo?': DealPausingInfoSchema.describe(
    'Information related to deal pausing for the deal.',
  ),
  'dealServingStatus?': type(
    "'DEAL_SERVING_STATUS_UNSPECIFIED' | 'ACTIVE' | 'ENDED' | 'PAUSED_BY_BUYER' | 'PAUSED_BY_SELLER'",
  ).describe('Serving status of the deal.'),
  'name?': type('string').describe(
    'The resource name of the finalized deal. Format: `buyers/{accountId}/finalizeddeals/{finalizedDealId}`',
  ),
  'readyToServe?': type('boolean').describe(
    'Whether the Programmatic Guaranteed deal is ready for serving.',
  ),
  'rtbMetrics?': RtbMetricsSchema.describe('Real-time bidding metrics for this deal.'),
}).describe(
  "A finalized deal is a snapshot of the deal when both buyer and seller accept the deal. The buyer or seller can update the deal after it's been finalized and renegotiate on the deal targeting, terms and other fields, while at the same time the finalized snapshot of the deal can still be retrieved using this API. The finalized deal contains a copy of the deal as it existed when most recently finalized, as well as fields related to deal serving such as pause/resume status, RTB metrics, and more.",
)

export type FinalizedDeal = typeof FinalizedDealSchema.infer

export const ListAuctionPackagesResponseSchema = type({
  'auctionPackages?': type(AuctionPackageSchema).array().describe('The list of auction packages.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results. Pass this value in the ListAuctionPackagesRequest.pageToken field in the subsequent call to the `ListAuctionPackages` method to retrieve the next page of results.',
  ),
}).describe('Response message for listing auction packages.')

export type ListAuctionPackagesResponse = typeof ListAuctionPackagesResponseSchema.infer

export const ListClientUsersResponseSchema = type({
  'clientUsers?': type(ClientUserSchema).array().describe('The returned list of client users.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
  ),
}).describe('Response message for the list method.')

export type ListClientUsersResponse = typeof ListClientUsersResponseSchema.infer

export const ListClientsResponseSchema = type({
  'clients?': type(ClientSchema).array().describe('The returned list of clients.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the list method to retrieve the next page of results.',
  ),
}).describe('Response message for the list method.')

export type ListClientsResponse = typeof ListClientsResponseSchema.infer

export const ListDealsResponseSchema = type({
  'deals?': type(DealSchema).array().describe('The list of deals.'),
  'nextPageToken?': type('string').describe('Token to fetch the next page of results.'),
}).describe('Response message for listing deals in a proposal.')

export type ListDealsResponse = typeof ListDealsResponseSchema.infer

export const ListFinalizedDealsResponseSchema = type({
  'finalizedDeals?': type(FinalizedDealSchema).array().describe('The list of finalized deals.'),
  'nextPageToken?': type('string').describe('Token to fetch the next page of results.'),
}).describe('Response message for listing finalized deals.')

export type ListFinalizedDealsResponse = typeof ListFinalizedDealsResponseSchema.infer

export const PrivateDataSchema = type({
  'referenceId?': type('string').describe(
    'A buyer specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
  ),
}).describe('Buyers are allowed to store certain types of private data in a proposal or deal.')

export type PrivateData = typeof PrivateDataSchema.infer

export const ProposalSchema = type({
  'billedBuyer?': type('string').describe(
    'Output only. When the client field is populated, this field refers to the buyer who creates and manages the client buyer and gets billed on behalf of the client buyer; when the buyer field is populated, this field is the same value as buyer. Format : `buyers/{buyerAccountId}`',
  ),
  'buyer?': type('string').describe(
    'Output only. Refers to a buyer in The Realtime-bidding API. Format: `buyers/{buyerAccountId}`',
  ),
  'buyerContacts?': type(ContactSchema).array().describe('Contact information for the buyer.'),
  'buyerPrivateData?': PrivateDataSchema.describe('Buyer private data (hidden from seller).'),
  'client?': type('string').describe(
    'Output only. Refers to a Client. Format: `buyers/{buyerAccountId}/clients/{clientAccountid}`',
  ),
  'dealType?': type(
    "'DEAL_TYPE_UNSPECIFIED' | 'PREFERRED_DEAL' | 'PRIVATE_AUCTION' | 'PROGRAMMATIC_GUARANTEED'",
  ).describe('Output only. Type of deal the proposal contains.'),
  'displayName?': type('string').describe(
    'Output only. The descriptive name for the proposal. Maximum length of 255 unicode characters is allowed. Control characters are not allowed. Buyers cannot update this field. Note: Not to be confused with name, which is a unique identifier of the proposal.',
  ),
  'isRenegotiating?': type('boolean').describe(
    'Output only. True if the proposal was previously finalized and is now being renegotiated.',
  ),
  'lastUpdaterOrCommentorRole?': type(
    "'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'",
  ).describe(
    'Output only. The role of the last user that either updated the proposal or left a comment.',
  ),
  'name?': type('string').describe(
    'Immutable. The name of the proposal serving as a unique identifier. Format: buyers/{accountId}/proposals/{proposalId}',
  ),
  'notes?': type(NoteSchema)
    .array()
    .describe('A list of notes from the buyer and the seller attached to this proposal.'),
  'originatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'Output only. Indicates whether the buyer/seller created the proposal.',
  ),
  'pausingConsented?': type('boolean').describe(
    'Whether pausing is allowed for the proposal. This is a negotiable term between buyers and publishers.',
  ),
  'proposalRevision?': type('string').describe(
    'Output only. The revision number for the proposal. Each update to the proposal or deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
  ),
  'publisherProfile?': type('string').describe(
    'Immutable. Reference to the seller on the proposal. Format: `buyers/{buyerAccountId}/publisherProfiles/{publisherProfileId}` Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'sellerContacts?': type(ContactSchema)
    .array()
    .describe('Output only. Contact information for the seller.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'BUYER_REVIEW_REQUESTED' | 'SELLER_REVIEW_REQUESTED' | 'BUYER_ACCEPTANCE_REQUESTED' | 'FINALIZED' | 'TERMINATED'",
  ).describe('Output only. Indicates the state of the proposal.'),
  'termsAndConditions?': type('string').describe(
    'Output only. The terms and conditions associated with this proposal. Accepting a proposal implies acceptance of this field. This is created by the seller, the buyer can only view it.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the proposal was last revised.',
  ),
}).describe(
  'Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer.',
)

export type Proposal = typeof ProposalSchema.infer

export const ListProposalsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'proposals?': type(ProposalSchema).array().describe('The list of proposals.'),
}).describe('Response message for listing proposals.')

export type ListProposalsResponse = typeof ListProposalsResponseSchema.infer

export const PublisherProfileMobileApplicationSchema = type({
  'appStore?': type(
    "'APP_STORE_TYPE_UNSPECIFIED' | 'APPLE_ITUNES' | 'GOOGLE_PLAY' | 'ROKU' | 'AMAZON_FIRE_TV' | 'PLAYSTATION' | 'XBOX' | 'SAMSUNG_TV' | 'AMAZON' | 'OPPO' | 'SAMSUNG' | 'VIVO' | 'XIAOMI'",
  ).describe(
    'The app store the app belongs to. Can be used to filter the response of the publisherProfiles.list method.',
  ),
  'externalAppId?': type('string').describe(
    'The external ID for the app from its app store. Can be used to filter the response of the publisherProfiles.list method.',
  ),
  'name?': type('string').describe('The name of the app.'),
}).describe('A mobile application that contains a external app ID, name, and app store.')

export type PublisherProfileMobileApplication = typeof PublisherProfileMobileApplicationSchema.infer

export const PublisherProfileSchema = type({
  'audienceDescription?': type('string').describe("Description on the publisher's audience."),
  'directDealsContact?': type('string').describe(
    'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
  ),
  'displayName?': type('string').describe(
    'Display name of the publisher profile. Can be used to filter the response of the publisherProfiles.list method.',
  ),
  'domains?': type('string[]').describe(
    'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk". Can be used to filter the response of the publisherProfiles.list method.',
  ),
  'isParent?': type('boolean').describe(
    'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller has only one parent publisher profile, and can have multiple child profiles. See https://support.google.com/admanager/answer/6035806 for details. Can be used to filter the response of the publisherProfiles.list method by setting the filter to "is_parent: true".',
  ),
  'logoUrl?': type('string').describe(
    'A Google public URL to the logo for this publisher profile. The logo is stored as a PNG, JPG, or GIF image.',
  ),
  'mediaKitUrl?': type('string').describe('URL to additional marketing and sales materials.'),
  'mobileApps?': type(PublisherProfileMobileApplicationSchema)
    .array()
    .describe(
      'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    ),
  'name?': type('string').describe(
    'Name of the publisher profile. Format: `buyers/{buyer}/publisherProfiles/{publisher_profile}`',
  ),
  'overview?': type('string').describe('Overview of the publisher.'),
  'pitchStatement?': type('string').describe(
    "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
  ),
  'programmaticDealsContact?': type('string').describe(
    'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
  ),
  'publisherCode?': type('string').describe(
    "A unique identifying code for the seller. This value is the same for all of the seller's parent and child publisher profiles. Can be used to filter the response of the publisherProfiles.list method.",
  ),
  'samplePageUrl?': type('string').describe('URL to a sample content page.'),
  'topHeadlines?': type('string[]').describe(
    'Up to three key metrics and rankings. For example, "#1 Mobile News Site for 20 Straight Months".',
  ),
}).describe(
  'The values in the publisher profile are supplied by the publisher. All fields are not filterable unless stated otherwise.',
)

export type PublisherProfile = typeof PublisherProfileSchema.infer

export const ListPublisherProfilesResponseSchema = type({
  'nextPageToken?': type('string').describe('Token to fetch the next page of results.'),
  'publisherProfiles?': type(PublisherProfileSchema)
    .array()
    .describe('The list of matching publisher profiles.'),
}).describe('Response message for profiles visible to the buyer.')

export type ListPublisherProfilesResponse = typeof ListPublisherProfilesResponseSchema.infer

export const PauseFinalizedDealRequestSchema = type({
  'reason?': type('string').describe(
    'The reason to pause the finalized deal, will be displayed to the seller. Maximum length is 1000 characters.',
  ),
}).describe('Request message for pausing a finalized deal.')

export type PauseFinalizedDealRequest = typeof PauseFinalizedDealRequestSchema.infer

export const ResumeFinalizedDealRequestSchema = type({}).describe(
  'Request message for resuming a finalized deal.',
)

export type ResumeFinalizedDealRequest = typeof ResumeFinalizedDealRequestSchema.infer

export const SendRfpRequestSchema = type({
  'buyerContacts?': type(ContactSchema).array().describe('Contact information for the buyer.'),
  'client?': type('string').describe(
    'If the current buyer is sending the RFP on behalf of its client, use this field to specify the name of the client in the format: `buyers/{accountId}/clients/{clientAccountid}`.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the proposal being created by this RFP.',
  ),
  'estimatedGrossSpend?': MoneySchema.describe(
    'Specified by buyers in request for proposal (RFP) to notify publisher the total estimated spend for the proposal. Publishers will receive this information and send back proposed deals accordingly.',
  ),
  'flightEndTime?': type('string').describe(
    'Required. Proposed flight end time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
  ),
  'flightStartTime?': type('string').describe(
    'Required. Proposed flight start time of the RFP. A timestamp in RFC3339 UTC "Zulu" format. Note that the specified value will be truncated to a granularity of one second.',
  ),
  'geoTargeting?': CriteriaTargetingSchema.describe(
    'Geo criteria IDs to be targeted. Refer to Geo tables.',
  ),
  'inventorySizeTargeting?': InventorySizeTargetingSchema.describe(
    'Inventory sizes to be targeted.',
  ),
  'note?': type('string').describe(
    'A message that is sent to the publisher. Maximum length is 1024 characters.',
  ),
  'preferredDealTerms?': PreferredDealTermsSchema.describe('The terms for preferred deals.'),
  'programmaticGuaranteedTerms?': ProgrammaticGuaranteedTermsSchema.describe(
    'The terms for programmatic guaranteed deals.',
  ),
  'publisherProfile?': type('string').describe(
    'Required. The profile of the publisher who will receive this RFP in the format: `buyers/{accountId}/publisherProfiles/{publisherProfileId}`.',
  ),
}).describe(
  'Request to send an RFP. All fields in this request are proposed to publisher and subject to changes by publisher during later negotiation.',
)

export type SendRfpRequest = typeof SendRfpRequestSchema.infer

export const SetReadyToServeRequestSchema = type({}).describe(
  'Request message for setting ready to serve for a finalized deal.',
)

export type SetReadyToServeRequest = typeof SetReadyToServeRequestSchema.infer

export const SubscribeAuctionPackageRequestSchema = type({}).describe(
  'Request message for SubscribeAuctionPackage.',
)

export type SubscribeAuctionPackageRequest = typeof SubscribeAuctionPackageRequestSchema.infer

export const SubscribeClientsRequestSchema = type({
  'clients?': type('string[]').describe(
    'Optional. A list of client buyers to subscribe to the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`. The current buyer will be subscribed to the auction package regardless of the list contents if not already.',
  ),
}).describe('Request message for SubscribeAuctionPackageClients.')

export type SubscribeClientsRequest = typeof SubscribeClientsRequestSchema.infer

export const UnsubscribeAuctionPackageRequestSchema = type({}).describe(
  'Request message for UnsubscribeAuctionPackage.',
)

export type UnsubscribeAuctionPackageRequest = typeof UnsubscribeAuctionPackageRequestSchema.infer

export const UnsubscribeClientsRequestSchema = type({
  'clients?': type('string[]').describe(
    'Optional. A list of client buyers to unsubscribe from the auction package, with client buyer in the format `buyers/{accountId}/clients/{clientAccountId}`.',
  ),
}).describe('Request message for UnsubscribeAuctionPackage.')

export type UnsubscribeClientsRequest = typeof UnsubscribeClientsRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ auctionPackage: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscribeClientsRequestSchema['~standard'] },
  response: { '~standard': AuctionPackageSchema['~standard'] },
})

export const postV1AuctionPackageUnsubscribeClientsHandler = defineHandler({
  param: { '~standard': type({ auctionPackage: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UnsubscribeClientsRequestSchema['~standard'] },
  response: { '~standard': AuctionPackageSchema['~standard'] },
})

export const postV1BuyerProposalsSendRfpHandler = defineHandler({
  param: { '~standard': type({ buyer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SendRfpRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV1DealAddCreativeHandler = defineHandler({
  param: { '~standard': type({ deal: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddCreativeRequestSchema['~standard'] },
  response: { '~standard': FinalizedDealSchema['~standard'] },
})

export const postV1DealSetReadyToServeHandler = defineHandler({
  param: { '~standard': type({ deal: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetReadyToServeRequestSchema['~standard'] },
  response: { '~standard': FinalizedDealSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PublisherProfileSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': DealSchema['~standard'] },
  response: { '~standard': DealSchema['~standard'] },
})

export const postV1NameAcceptHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AcceptProposalRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV1NameActivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ActivateClientUserRequestSchema['~standard'] },
  response: { '~standard': ClientUserSchema['~standard'] },
})

export const postV1NameDeactivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeactivateClientUserRequestSchema['~standard'] },
  response: { '~standard': ClientUserSchema['~standard'] },
})

export const postV1NamePauseHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PauseFinalizedDealRequestSchema['~standard'] },
  response: { '~standard': FinalizedDealSchema['~standard'] },
})

export const postV1NameResumeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResumeFinalizedDealRequestSchema['~standard'] },
  response: { '~standard': FinalizedDealSchema['~standard'] },
})

export const postV1NameSubscribeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscribeAuctionPackageRequestSchema['~standard'] },
  response: { '~standard': AuctionPackageSchema['~standard'] },
})

export const postV1NameUnsubscribeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UnsubscribeAuctionPackageRequestSchema['~standard'] },
  response: { '~standard': AuctionPackageSchema['~standard'] },
})

export const getV1ParentAuctionPackagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAuctionPackagesResponseSchema['~standard'] },
})

export const getV1ParentClientsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClientsResponseSchema['~standard'] },
})

export const postV1ParentClientsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClientSchema['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const getV1ParentDealsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDealsResponseSchema['~standard'] },
})

export const postV1ParentDealsBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdateDealsRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateDealsResponseSchema['~standard'] },
})

export const getV1ParentFinalizedDealsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFinalizedDealsResponseSchema['~standard'] },
})

export const getV1ParentProposalsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProposalsResponseSchema['~standard'] },
})

export const getV1ParentPublisherProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPublisherProfilesResponseSchema['~standard'] },
})

export const getV1ParentUsersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClientUsersResponseSchema['~standard'] },
})

export const postV1ParentUsersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClientUserSchema['~standard'] },
  response: { '~standard': ClientUserSchema['~standard'] },
})

export const postV1ProposalAddNoteHandler = defineHandler({
  param: { '~standard': type({ proposal: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddNoteRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV1ProposalCancelNegotiationHandler = defineHandler({
  param: { '~standard': type({ proposal: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelNegotiationRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})
