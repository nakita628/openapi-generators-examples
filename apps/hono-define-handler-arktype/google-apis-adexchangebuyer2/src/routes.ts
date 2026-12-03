import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const AbsoluteDateRangeSchema = type({
  'endDate?': DateSchema.describe(
    'The end date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or after start_date.',
  ),
  'startDate?': DateSchema.describe(
    'The start date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or before end_date.',
  ),
}).describe(
  'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
)

export type AbsoluteDateRange = typeof AbsoluteDateRangeSchema.infer

export const AcceptProposalRequestSchema = type({
  'proposalRevision?': type('string').describe(
    'The last known client revision number of the proposal.',
  ),
}).describe('Request to accept a proposal.')

export type AcceptProposalRequest = typeof AcceptProposalRequestSchema.infer

export const AdSizeSchema = type({
  'height?': type('string').describe(
    'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
  ),
  'sizeType?': type(
    "'SIZE_TYPE_UNSPECIFIED' | 'PIXEL' | 'INTERSTITIAL' | 'NATIVE' | 'FLUID'",
  ).describe('The size type of the ad slot.'),
  'width?': type('string').describe(
    'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
  ),
}).describe('Represents size of a single ad slot, or a creative.')

export type AdSize = typeof AdSizeSchema.infer

export const AdTechnologyProvidersSchema = type({
  'detectedProviderIds?': type('string[]').describe(
    'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
  ),
  'hasUnidentifiedProvider?': type('boolean').describe(
    'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
  ),
}).describe('Detected ad technology provider information.')

export type AdTechnologyProviders = typeof AdTechnologyProvidersSchema.infer

export const CreativeDealAssociationSchema = type({
  'accountId?': type('string').describe('The account the creative belongs to.'),
  'creativeId?': type('string').describe('The ID of the creative associated with the deal.'),
  'dealsId?': type('string').describe(
    'The externalDealId for the deal associated with the creative.',
  ),
}).describe('The association between a creative and a deal.')

export type CreativeDealAssociation = typeof CreativeDealAssociationSchema.infer

export const AddDealAssociationRequestSchema = type({
  'association?': CreativeDealAssociationSchema.describe(
    'The association between a creative and a deal that should be added.',
  ),
}).describe('A request for associating a deal and a creative.')

export type AddDealAssociationRequest = typeof AddDealAssociationRequestSchema.infer

export const NoteSchema = type({
  'createTime?': type('string').describe(
    'Output only. The timestamp for when this note was created.',
  ),
  'creatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'Output only. The role of the person (buyer/seller) creating the note.',
  ),
  'note?': type('string').describe(
    'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'noteId?': type('string').describe('Output only. The unique ID for the note.'),
  'proposalRevision?': type('string').describe(
    'Output only. The revision number of the proposal when the note is created.',
  ),
}).describe('A proposal may be associated to several notes.')

export type Note = typeof NoteSchema.infer

export const AddNoteRequestSchema = type({
  'note?': NoteSchema.describe('Details of the note to add.'),
}).describe('Request message for adding a note to a given proposal.')

export type AddNoteRequest = typeof AddNoteRequestSchema.infer

export const AppContextSchema = type({
  'appTypes?': type("'NATIVE' | 'WEB'")
    .array()
    .describe('The app types this restriction applies to.'),
}).describe('Output only. The app type the restriction applies to for mobile device.')

export type AppContext = typeof AppContextSchema.infer

export const AuctionContextSchema = type({
  'auctionTypes?': type("'OPEN_AUCTION' | 'DIRECT_DEALS'")
    .array()
    .describe('The auction types this restriction applies to.'),
}).describe('Output only. The auction type the restriction applies to.')

export type AuctionContext = typeof AuctionContextSchema.infer

export const MetricValueSchema = type({
  'value?': type('string').describe('The expected value of the metric.'),
  'variance?': type('string').describe(
    'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
  ),
}).describe(
  'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
)

export type MetricValue = typeof MetricValueSchema.infer

export const TimeIntervalSchema = type({
  'endTime?': type('string').describe(
    'The timestamp marking the end of the range (exclusive) for which data is included.',
  ),
  'startTime?': type('string').describe(
    'The timestamp marking the start of the range (inclusive) for which data is included.',
  ),
}).describe('An interval of time, with an absolute start and end.')

export type TimeInterval = typeof TimeIntervalSchema.infer

export const RowDimensionsSchema = type({
  'publisherIdentifier?': type('string').describe(
    'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
  ),
  'timeInterval?': TimeIntervalSchema.describe('The time interval that this row represents.'),
}).describe(
  'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
)

export type RowDimensions = typeof RowDimensionsSchema.infer

export const BidMetricsRowSchema = type({
  'bids?': MetricValueSchema.describe(
    'The number of bids that Ad Exchange received from the buyer.',
  ),
  'bidsInAuction?': MetricValueSchema.describe(
    'The number of bids that were permitted to compete in the auction.',
  ),
  'billedImpressions?': MetricValueSchema.describe(
    'The number of bids for which the buyer was billed. Also called valid impressions as invalid impressions are not billed.',
  ),
  'impressionsWon?': MetricValueSchema.describe('The number of bids that won the auction.'),
  'measurableImpressions?': MetricValueSchema.describe(
    'The number of bids for which the corresponding impression was measurable for viewability (as defined by Active View).',
  ),
  'reachedQueries?': MetricValueSchema.describe(
    'The number of bids that won the auction and also won the mediation waterfall (if any).',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
  'viewableImpressions?': MetricValueSchema.describe(
    'The number of bids for which the corresponding impression was viewable (as defined by Active View).',
  ),
}).describe(
  'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
)

export type BidMetricsRow = typeof BidMetricsRowSchema.infer

export const BidResponseWithoutBidsStatusRowSchema = type({
  'impressionCount?': MetricValueSchema.describe(
    'The number of impressions for which there was a bid response with the specified status.',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'RESPONSES_WITHOUT_BIDS' | 'RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT' | 'RESPONSES_WITHOUT_BIDS_FOR_DEAL'",
  ).describe(
    'The status specifying why the bid responses were considered to have no applicable bids.',
  ),
}).describe(
  'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
)

export type BidResponseWithoutBidsStatusRow = typeof BidResponseWithoutBidsStatusRowSchema.infer

export const BuyerSchema = type({
  'accountId?': type('string').describe('Authorized Buyers account ID of the buyer.'),
}).describe(
  'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
)

export type Buyer = typeof BuyerSchema.infer

export const CalloutStatusRowSchema = type({
  'calloutStatusId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
  ),
  'impressionCount?': MetricValueSchema.describe(
    'The number of impressions for which there was a bid request or bid response with the specified callout status.',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
}).describe(
  'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
)

export type CalloutStatusRow = typeof CalloutStatusRowSchema.infer

export const CancelNegotiationRequestSchema = type({}).describe(
  'Request to cancel an ongoing negotiation.',
)

export type CancelNegotiationRequest = typeof CancelNegotiationRequestSchema.infer

export const ClientSchema = type({
  'clientAccountId?': type('string').describe(
    'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
  ),
  'clientName?': type('string').describe(
    'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
  ),
  'entityId?': type('string').describe(
    'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
  ),
  'entityName?': type('string').describe(
    'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
  ),
  'entityType?': type(
    "'ENTITY_TYPE_UNSPECIFIED' | 'ADVERTISER' | 'BRAND' | 'AGENCY' | 'ENTITY_TYPE_UNCLASSIFIED'",
  ).describe(
    'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
  ),
  'partnerClientId?': type('string').describe(
    'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
  ),
  'role?': type(
    "'CLIENT_ROLE_UNSPECIFIED' | 'CLIENT_DEAL_VIEWER' | 'CLIENT_DEAL_NEGOTIATOR' | 'CLIENT_DEAL_APPROVER'",
  ).describe(
    'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
  ),
  'status?': type("'CLIENT_STATUS_UNSPECIFIED' | 'DISABLED' | 'ACTIVE'").describe(
    'The status of the client buyer.',
  ),
  'visibleToSeller?': type('boolean').describe(
    'Whether the client buyer will be visible to sellers.',
  ),
}).describe(
  'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
)

export type Client = typeof ClientSchema.infer

export const ClientUserSchema = type({
  'clientAccountId?': type('string').describe(
    'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
  ),
  'email?': type('string').describe(
    "User's email address. The value of this field is ignored in an update operation.",
  ),
  'status?': type("'USER_STATUS_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'DISABLED'").describe(
    'The status of the client user.',
  ),
  'userId?': type('string').describe(
    'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
  ),
}).describe(
  'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
)

export type ClientUser = typeof ClientUserSchema.infer

export const ClientUserInvitationSchema = type({
  'clientAccountId?': type('string').describe(
    'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
  ),
  'email?': type('string').describe(
    'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
  ),
  'invitationId?': type('string').describe(
    'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
  ),
}).describe(
  'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
)

export type ClientUserInvitation = typeof ClientUserInvitationSchema.infer

export const CompleteSetupRequestSchema = type({}).describe(
  "Request message for indicating that the proposal's setup step is complete.",
)

export type CompleteSetupRequest = typeof CompleteSetupRequestSchema.infer

export const ContactInformationSchema = type({
  'email?': type('string').describe('Email address for the contact.'),
  'name?': type('string').describe('The name of the contact.'),
}).describe('Contains information on how a buyer or seller can be reached.')

export type ContactInformation = typeof ContactInformationSchema.infer

export const LocationContextSchema = type({
  'geoCriteriaIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
    ),
}).describe('Output only. The Geo criteria the restriction applies to.')

export type LocationContext = typeof LocationContextSchema.infer

export const PlatformContextSchema = type({
  'platforms?': type("'DESKTOP' | 'ANDROID' | 'IOS'")
    .array()
    .describe('The platforms this restriction applies to.'),
}).describe('Output only. The type of platform the restriction applies to.')

export type PlatformContext = typeof PlatformContextSchema.infer

export const SecurityContextSchema = type({
  'securities?': type("'INSECURE' | 'SSL'").array().describe('The security types in this context.'),
}).describe('Output only. A security context.')

export type SecurityContext = typeof SecurityContextSchema.infer

export const ServingContextSchema = type({
  'all?': type("'SIMPLE_CONTEXT'").describe('Matches all contexts.'),
  'appType?': AppContextSchema.describe('Matches impressions for a particular app type.'),
  'auctionType?': AuctionContextSchema.describe(
    'Matches impressions for a particular auction type.',
  ),
  'location?': LocationContextSchema.describe(
    'Matches impressions coming from users *or* publishers in a specific location.',
  ),
  'platform?': PlatformContextSchema.describe(
    'Matches impressions coming from a particular platform.',
  ),
  'securityType?': SecurityContextSchema.describe(
    'Matches impressions for a particular security type.',
  ),
}).describe('The serving context for this restriction.')

export type ServingContext = typeof ServingContextSchema.infer

export const CorrectionSchema = type({
  'contexts?': type(ServingContextSchema).array().describe('The contexts for the correction.'),
  'details?': type('string[]').describe('Additional details about what was corrected.'),
  'type?': type(
    "'CORRECTION_TYPE_UNSPECIFIED' | 'VENDOR_IDS_ADDED' | 'SSL_ATTRIBUTE_REMOVED' | 'FLASH_FREE_ATTRIBUTE_REMOVED' | 'FLASH_FREE_ATTRIBUTE_ADDED' | 'REQUIRED_ATTRIBUTE_ADDED' | 'REQUIRED_VENDOR_ADDED' | 'SSL_ATTRIBUTE_ADDED' | 'IN_BANNER_VIDEO_ATTRIBUTE_ADDED' | 'MRAID_ATTRIBUTE_ADDED' | 'FLASH_ATTRIBUTE_REMOVED' | 'VIDEO_IN_SNIPPET_ATTRIBUTE_ADDED'",
  ).describe('The type of correction that was applied to the creative.'),
}).describe('Output only. Shows any corrections that were applied to this creative.')

export type Correction = typeof CorrectionSchema.infer

export const HtmlContentSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the HTML snippet in pixels.',
  ),
  'snippet?': type('string').describe(
    'The HTML snippet that displays the ad when inserted in the web page.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the HTML snippet in pixels.',
  ),
}).describe('HTML content for a creative.')

export type HtmlContent = typeof HtmlContentSchema.infer

export const ImageSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Image height in pixels.',
  ),
  'url?': type('string').describe('The URL of the image.'),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Image width in pixels.',
  ),
}).describe(
  'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
)

export type Image = typeof ImageSchema.infer

export const NativeContentSchema = type({
  'advertiserName?': type('string').describe(
    'The name of the advertiser or sponsor, to be displayed in the ad creative.',
  ),
  'appIcon?': ImageSchema.describe('The app icon, for app download ads.'),
  'body?': type('string').describe('A long description of the ad.'),
  'callToAction?': type('string').describe(
    'A label for the button that the user is supposed to click.',
  ),
  'clickLinkUrl?': type('string').describe(
    'The URL that the browser/SDK will load when the user clicks the ad.',
  ),
  'clickTrackingUrl?': type('string').describe('The URL to use for click tracking.'),
  'headline?': type('string').describe('A short title for the ad.'),
  'image?': ImageSchema.describe('A large image.'),
  'logo?': ImageSchema.describe("A smaller image, for the advertiser's logo."),
  'priceDisplayText?': type('string').describe(
    'The price of the promoted app including currency info.',
  ),
  'starRating?': type('number').describe(
    'The app rating in the app store. Must be in the range [0-5].',
  ),
  'storeUrl?': type('string').describe(
    'The URL to the app store to purchase/download the promoted app.',
  ),
  'videoUrl?': type('string').describe('The URL to fetch a native video ad.'),
}).describe('Native content for a creative.')

export type NativeContent = typeof NativeContentSchema.infer

export const DisapprovalSchema = type({
  'details?': type('string[]').describe('Additional details about the reason for disapproval.'),
  'reason?': type
    .enumerated(
      'LENGTH_OF_IMAGE_ANIMATION',
      'BROKEN_URL',
      'MEDIA_NOT_FUNCTIONAL',
      'INVALID_FOURTH_PARTY_CALL',
      'INCORRECT_REMARKETING_DECLARATION',
      'LANDING_PAGE_ERROR',
      'AD_SIZE_DOES_NOT_MATCH_AD_SLOT',
      'NO_BORDER',
      'FOURTH_PARTY_BROWSER_COOKIES',
      'LSO_OBJECTS',
      'BLANK_CREATIVE',
      'DESTINATION_URLS_UNDECLARED',
      'PROBLEM_WITH_CLICK_MACRO',
      'INCORRECT_AD_TECHNOLOGY_DECLARATION',
      'INCORRECT_DESTINATION_URL_DECLARATION',
      'EXPANDABLE_INCORRECT_DIRECTION',
      'EXPANDABLE_DIRECTION_NOT_SUPPORTED',
      'EXPANDABLE_INVALID_VENDOR',
      'EXPANDABLE_FUNCTIONALITY',
      'VIDEO_INVALID_VENDOR',
      'VIDEO_UNSUPPORTED_LENGTH',
      'VIDEO_UNSUPPORTED_FORMAT',
      'VIDEO_FUNCTIONALITY',
      'LANDING_PAGE_DISABLED',
      'MALWARE_SUSPECTED',
      'ADULT_IMAGE_OR_VIDEO',
      'INACCURATE_AD_TEXT',
      'COUNTERFEIT_DESIGNER_GOODS',
      'POP_UP',
      'INVALID_RTB_PROTOCOL_USAGE',
      'RAW_IP_ADDRESS_IN_SNIPPET',
      'UNACCEPTABLE_CONTENT_SOFTWARE',
      'UNAUTHORIZED_COOKIE_ON_GOOGLE_DOMAIN',
      'UNDECLARED_FLASH_OBJECTS',
      'INVALID_SSL_DECLARATION',
      'DIRECT_DOWNLOAD_IN_AD',
      'MAXIMUM_DOWNLOAD_SIZE_EXCEEDED',
      'DESTINATION_URL_SITE_NOT_CRAWLABLE',
      'BAD_URL_LEGAL_DISAPPROVAL',
      'PHARMA_GAMBLING_ALCOHOL_NOT_ALLOWED',
      'DYNAMIC_DNS_AT_DESTINATION_URL',
      'POOR_IMAGE_OR_VIDEO_QUALITY',
      'UNACCEPTABLE_IMAGE_CONTENT',
      'INCORRECT_IMAGE_LAYOUT',
      'IRRELEVANT_IMAGE_OR_VIDEO',
      'DESTINATION_SITE_DOES_NOT_ALLOW_GOING_BACK',
      'MISLEADING_CLAIMS_IN_AD',
      'RESTRICTED_PRODUCTS',
      'UNACCEPTABLE_CONTENT',
      'AUTOMATED_AD_CLICKING',
      'INVALID_URL_PROTOCOL',
      'UNDECLARED_RESTRICTED_CONTENT',
      'INVALID_REMARKETING_LIST_USAGE',
      'DESTINATION_SITE_NOT_CRAWLABLE_ROBOTS_TXT',
      'CLICK_TO_DOWNLOAD_NOT_AN_APP',
      'INACCURATE_REVIEW_EXTENSION',
      'SEXUALLY_EXPLICIT_CONTENT',
      'GAINING_AN_UNFAIR_ADVANTAGE',
      'GAMING_THE_GOOGLE_NETWORK',
      'DANGEROUS_PRODUCTS_KNIVES',
      'DANGEROUS_PRODUCTS_EXPLOSIVES',
      'DANGEROUS_PRODUCTS_GUNS',
      'DANGEROUS_PRODUCTS_DRUGS',
      'DANGEROUS_PRODUCTS_TOBACCO',
      'DANGEROUS_PRODUCTS_WEAPONS',
      'UNCLEAR_OR_IRRELEVANT_AD',
      'PROFESSIONAL_STANDARDS',
      'DYSFUNCTIONAL_PROMOTION',
      'INVALID_INTEREST_BASED_AD',
      'MISUSE_OF_PERSONAL_INFORMATION',
      'OMISSION_OF_RELEVANT_INFORMATION',
      'UNAVAILABLE_PROMOTIONS',
      'MISLEADING_PROMOTIONS',
      'INAPPROPRIATE_CONTENT',
      'SENSITIVE_EVENTS',
      'SHOCKING_CONTENT',
      'ENABLING_DISHONEST_BEHAVIOR',
      'TECHNICAL_REQUIREMENTS',
      'RESTRICTED_POLITICAL_CONTENT',
      'UNSUPPORTED_CONTENT',
      'INVALID_BIDDING_METHOD',
      'VIDEO_TOO_LONG',
      'VIOLATES_JAPANESE_PHARMACY_LAW',
      'UNACCREDITED_PET_PHARMACY',
      'ABORTION',
      'CONTRACEPTIVES',
      'NEED_CERTIFICATES_TO_ADVERTISE_IN_CHINA',
      'KCDSP_REGISTRATION',
      'NOT_FAMILY_SAFE',
      'CLINICAL_TRIAL_RECRUITMENT',
      'MAXIMUM_NUMBER_OF_HTTP_CALLS_EXCEEDED',
      'MAXIMUM_NUMBER_OF_COOKIES_EXCEEDED',
      'PERSONAL_LOANS',
      'UNSUPPORTED_FLASH_CONTENT',
      'MISUSE_BY_OMID_SCRIPT',
      'NON_WHITELISTED_OMID_VENDOR',
      'DESTINATION_EXPERIENCE',
      'UNSUPPORTED_LANGUAGE',
      'NON_SSL_COMPLIANT',
      'TEMPORARY_PAUSE',
      'BAIL_BONDS',
      'EXPERIMENTAL_MEDICAL_TREATMENT',
    )
    .describe('The categorized reason for disapproval.'),
}).describe('Output only. The reason and details for a disapproval.')

export type Disapproval = typeof DisapprovalSchema.infer

export const ServingRestrictionSchema = type({
  'contexts?': type(ServingContextSchema).array().describe('The contexts for the restriction.'),
  'disapproval?': DisapprovalSchema.describe(
    'Disapproval bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method.',
  ),
  'disapprovalReasons?': type(DisapprovalSchema)
    .array()
    .describe(
      'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
    ),
  'status?': type("'STATUS_UNSPECIFIED' | 'DISAPPROVAL' | 'PENDING_REVIEW'").describe(
    'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
  ),
}).describe(
  'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
)

export type ServingRestriction = typeof ServingRestrictionSchema.infer

export const VideoContentSchema = type({
  'videoUrl?': type('string').describe('The URL to fetch a video ad.'),
  'videoVastXml?': type('string').describe(
    'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
  ),
}).describe('Video content for a creative.')

export type VideoContent = typeof VideoContentSchema.infer

export const CreativeSchema = type({
  'accountId?': type('string').describe(
    'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
  ),
  'adChoicesDestinationUrl?': type('string').describe('The link to AdChoices destination page.'),
  'adTechnologyProviders?': AdTechnologyProvidersSchema.describe(
    'Output only. The detected ad technology providers.',
  ),
  'advertiserName?': type('string').describe(
    'The name of the company being advertised in the creative.',
  ),
  'agencyId?': type('string').describe('The agency ID for this creative.'),
  'apiUpdateTime?': type('string').describe(
    'Output only. The last update timestamp of the creative through the API.',
  ),
  'attributes?': type(
    type.enumerated(
      'ATTRIBUTE_UNSPECIFIED',
      'IMAGE_RICH_MEDIA',
      'ADOBE_FLASH_FLV',
      'IS_TAGGED',
      'IS_COOKIE_TARGETED',
      'IS_USER_INTEREST_TARGETED',
      'EXPANDING_DIRECTION_NONE',
      'EXPANDING_DIRECTION_UP',
      'EXPANDING_DIRECTION_DOWN',
      'EXPANDING_DIRECTION_LEFT',
      'EXPANDING_DIRECTION_RIGHT',
      'EXPANDING_DIRECTION_UP_LEFT',
      'EXPANDING_DIRECTION_UP_RIGHT',
      'EXPANDING_DIRECTION_DOWN_LEFT',
      'EXPANDING_DIRECTION_DOWN_RIGHT',
      'CREATIVE_TYPE_HTML',
      'CREATIVE_TYPE_VAST_VIDEO',
      'EXPANDING_DIRECTION_UP_OR_DOWN',
      'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
      'EXPANDING_DIRECTION_ANY_DIAGONAL',
      'EXPANDING_ACTION_ROLLOVER_TO_EXPAND',
      'INSTREAM_VAST_VIDEO_TYPE_VPAID_FLASH',
      'RICH_MEDIA_CAPABILITY_TYPE_MRAID',
      'RICH_MEDIA_CAPABILITY_TYPE_FLASH',
      'RICH_MEDIA_CAPABILITY_TYPE_HTML5',
      'SKIPPABLE_INSTREAM_VIDEO',
      'RICH_MEDIA_CAPABILITY_TYPE_SSL',
      'RICH_MEDIA_CAPABILITY_TYPE_NON_SSL',
      'RICH_MEDIA_CAPABILITY_TYPE_INTERSTITIAL',
      'NON_SKIPPABLE_INSTREAM_VIDEO',
      'NATIVE_ELIGIBILITY_ELIGIBLE',
      'NON_VPAID',
      'NATIVE_ELIGIBILITY_NOT_ELIGIBLE',
      'ANY_INTERSTITIAL',
      'NON_INTERSTITIAL',
      'IN_BANNER_VIDEO',
      'RENDERING_SIZELESS_ADX',
      'OMSDK_1_0',
    ),
  )
    .array()
    .describe(
      'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
    ),
  'clickThroughUrls?': type('string[]').describe('The set of destination URLs for the creative.'),
  'corrections?': type(CorrectionSchema)
    .array()
    .describe('Output only. Shows any corrections that were applied to this creative.'),
  'creativeId?': type('string').describe(
    'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
  ),
  'dealsStatus?': type(
    "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
  ).describe(
    "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
  ),
  'declaredClickThroughUrls?': type('string[]').describe(
    'The set of declared destination URLs for the creative.',
  ),
  'detectedAdvertiserIds?': type('string[]').describe(
    'Output only. Detected advertiser IDs, if any.',
  ),
  'detectedDomains?': type('string[]').describe(
    'Output only. The detected domains for this creative.',
  ),
  'detectedLanguages?': type('string[]').describe(
    'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
  ),
  'detectedProductCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
    ),
  'detectedSensitiveCategories?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  )
    .array()
    .describe(
      'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
    ),
  'html?': HtmlContentSchema.describe('An HTML creative.'),
  'impressionTrackingUrls?': type('string[]').describe(
    'The set of URLs to be called to record an impression.',
  ),
  'native?': NativeContentSchema.describe('A native creative.'),
  'openAuctionStatus?': type(
    "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
  ).describe(
    "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
  ),
  'restrictedCategories?': type("'NO_RESTRICTED_CATEGORIES' | 'ALCOHOL'")
    .array()
    .describe('All restricted categories for the ads that may be shown from this creative.'),
  'servingRestrictions?': type(ServingRestrictionSchema)
    .array()
    .describe(
      'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
    ),
  'vendorIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
    ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The version of this creative.',
  ),
  'video?': VideoContentSchema.describe('A video creative.'),
}).describe('A creative and its classification data.')

export type Creative = typeof CreativeSchema.infer

export const CreativeSpecificationSchema = type({
  'creativeCompanionSizes?': type(AdSizeSchema)
    .array()
    .describe('Companion sizes may be filled in only when this is a video creative.'),
  'creativeSize?': AdSizeSchema.describe('The size of the creative.'),
}).describe(
  'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
)

export type CreativeSpecification = typeof CreativeSpecificationSchema.infer

export const CreativeRestrictionsSchema = type({
  'creativeFormat?': type("'CREATIVE_FORMAT_UNSPECIFIED' | 'DISPLAY' | 'VIDEO'").describe(
    'The format of the environment that the creatives will be displayed in.',
  ),
  'creativeSpecifications?': type(CreativeSpecificationSchema).array(),
  'skippableAdType?': type(
    "'SKIPPABLE_AD_TYPE_UNSPECIFIED' | 'SKIPPABLE' | 'INSTREAM_SELECT' | 'NOT_SKIPPABLE'",
  ).describe('Skippable video ads allow viewers to skip ads after 5 seconds.'),
}).describe(
  "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
)

export type CreativeRestrictions = typeof CreativeRestrictionsSchema.infer

export const SizeSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the creative.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the creative',
  ),
}).describe(
  'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
)

export type Size = typeof SizeSchema.infer

export const CreativeSizeSchema = type({
  'allowedFormats?': type("'UNKNOWN' | 'AUDIO'")
    .array()
    .describe(
      'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
    ),
  'companionSizes?': type(SizeSchema)
    .array()
    .describe(
      'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
    ),
  'creativeSizeType?': type(
    "'CREATIVE_SIZE_TYPE_UNSPECIFIED' | 'REGULAR' | 'INTERSTITIAL' | 'VIDEO' | 'NATIVE'",
  ).describe('The creative size type.'),
  'nativeTemplate?': type(
    "'UNKNOWN_NATIVE_TEMPLATE' | 'NATIVE_CONTENT_AD' | 'NATIVE_APP_INSTALL_AD' | 'NATIVE_VIDEO_CONTENT_AD' | 'NATIVE_VIDEO_APP_INSTALL_AD'",
  ).describe(
    'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
  ),
  'size?': SizeSchema.describe(
    'For regular or video creative size type, specifies the size of the creative',
  ),
  'skippableAdType?': type(
    "'SKIPPABLE_AD_TYPE_UNSPECIFIED' | 'GENERIC' | 'INSTREAM_SELECT' | 'NOT_SKIPPABLE'",
  ).describe(
    'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
  ),
}).describe('Specifies the size of the creative.')

export type CreativeSize = typeof CreativeSizeSchema.infer

export const CreativeStatusRowSchema = type({
  'bidCount?': MetricValueSchema.describe('The number of bids with the specified status.'),
  'creativeStatusId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
}).describe(
  'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
)

export type CreativeStatusRow = typeof CreativeStatusRowSchema.infer

export const CriteriaTargetingSchema = type({
  'excludedCriteriaIds?': type('string[]').describe('A list of numeric IDs to be excluded.'),
  'targetedCriteriaIds?': type('string[]').describe('A list of numeric IDs to be included.'),
}).describe(
  'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
)

export type CriteriaTargeting = typeof CriteriaTargetingSchema.infer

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
  ).describe('The day of the week to target. If unspecified, applicable to all days.'),
  'endTime?': TimeOfDaySchema.describe(
    'The ending time of the day for the ad to show (minute level granularity). The end time is exclusive. This field is not available for filtering in PQL queries.',
  ),
  'startTime?': TimeOfDaySchema.describe(
    'The starting time of day for the ad to show (minute level granularity). The start time is inclusive. This field is not available for filtering in PQL queries.',
  ),
}).describe(
  'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
)

export type DayPart = typeof DayPartSchema.infer

export const DayPartTargetingSchema = type({
  'dayParts?': type(DayPartSchema).array().describe('A list of day part targeting criterion.'),
  'timeZoneType?': type("'TIME_ZONE_SOURCE_UNSPECIFIED' | 'PUBLISHER' | 'USER'").describe(
    'The timezone to use for interpreting the day part targeting.',
  ),
}).describe('Specifies the day part targeting criteria.')

export type DayPartTargeting = typeof DayPartTargetingSchema.infer

export const PrivateDataSchema = type({
  'referenceId?': type('string').describe(
    'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
  ),
}).describe('Buyers are allowed to store certain types of private data in a proposal/deal.')

export type PrivateData = typeof PrivateDataSchema.infer

export const DealPauseStatusSchema = type({
  'buyerPauseReason?': type('string').describe(
    "The buyer's reason for pausing, if the buyer paused the deal.",
  ),
  'firstPausedBy?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'The role of the person who first paused this deal.',
  ),
  'hasBuyerPaused?': type('boolean').describe(
    'True, if the buyer has paused the deal unilaterally.',
  ),
  'hasSellerPaused?': type('boolean').describe(
    'True, if the seller has paused the deal unilaterally.',
  ),
  'sellerPauseReason?': type('string').describe(
    "The seller's reason for pausing, if the seller paused the deal.",
  ),
}).describe(
  'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
)

export type DealPauseStatus = typeof DealPauseStatusSchema.infer

export const DealServingMetadataSchema = type({
  'dealPauseStatus?': DealPauseStatusSchema.describe(
    'Output only. Tracks which parties (if any) have paused a deal.',
  ),
}).describe('Message captures metadata about the serving status of a deal.')

export type DealServingMetadata = typeof DealServingMetadataSchema.infer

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
  'pricingType?': type("'PRICING_TYPE_UNSPECIFIED' | 'COST_PER_MILLE' | 'COST_PER_DAY'").describe(
    'The pricing type for the deal/product. (default: CPM)',
  ),
}).describe('Represents a price and a pricing type for a product / deal.')

export type Price = typeof PriceSchema.infer

export const PricePerBuyerSchema = type({
  'advertiserIds?': type('string[]').describe(
    'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
  ),
  'buyer?': BuyerSchema.describe(
    "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
  ),
  'price?': PriceSchema.describe('The specified price.'),
}).describe(
  'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
)

export type PricePerBuyer = typeof PricePerBuyerSchema.infer

export const GuaranteedFixedPriceTermsSchema = type({
  'fixedPrices?': type(PricePerBuyerSchema)
    .array()
    .describe('Fixed price for the specified buyer.'),
  'guaranteedImpressions?': type('string').describe(
    'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
  ),
  'guaranteedLooks?': type('string').describe(
    'Count of guaranteed looks. Required for deal, optional for product.',
  ),
  'impressionCap?': type('string').describe(
    'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
  ),
  'minimumDailyLooks?': type('string').describe('Daily minimum looks for CPD deal types.'),
  'percentShareOfVoice?': type('string').describe(
    "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
  ),
  'reservationType?': type("'RESERVATION_TYPE_UNSPECIFIED' | 'STANDARD' | 'SPONSORSHIP'").describe(
    'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
  ),
}).describe('Terms for Programmatic Guaranteed Deals.')

export type GuaranteedFixedPriceTerms = typeof GuaranteedFixedPriceTermsSchema.infer

export const NonGuaranteedAuctionTermsSchema = type({
  'autoOptimizePrivateAuction?': type('boolean').describe(
    'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
  ),
  'reservePricesPerBuyer?': type(PricePerBuyerSchema)
    .array()
    .describe('Reserve price for the specified buyer.'),
}).describe(
  'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
)

export type NonGuaranteedAuctionTerms = typeof NonGuaranteedAuctionTermsSchema.infer

export const NonGuaranteedFixedPriceTermsSchema = type({
  'fixedPrices?': type(PricePerBuyerSchema)
    .array()
    .describe('Fixed price for the specified buyer.'),
}).describe('Terms for Preferred Deals.')

export type NonGuaranteedFixedPriceTerms = typeof NonGuaranteedFixedPriceTermsSchema.infer

export const DealTermsSchema = type({
  'brandingType?': type("'BRANDING_TYPE_UNSPECIFIED' | 'BRANDED' | 'SEMI_TRANSPARENT'").describe(
    'Visibility of the URL in bid requests. (default: BRANDED)',
  ),
  'description?': type('string').describe('Publisher provided description for the terms.'),
  'estimatedGrossSpend?': PriceSchema.describe(
    'Non-binding estimate of the estimated gross spend for this deal. Can be set by buyer or seller.',
  ),
  'estimatedImpressionsPerDay?': type('string').describe(
    'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
  ),
  'guaranteedFixedPriceTerms?': GuaranteedFixedPriceTermsSchema.describe(
    'The terms for guaranteed fixed price deals.',
  ),
  'nonGuaranteedAuctionTerms?': NonGuaranteedAuctionTermsSchema.describe(
    'The terms for non-guaranteed auction deals.',
  ),
  'nonGuaranteedFixedPriceTerms?': NonGuaranteedFixedPriceTermsSchema.describe(
    'The terms for non-guaranteed fixed price deals.',
  ),
  'sellerTimeZone?': type('string').describe(
    'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
  ),
}).describe(
  'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
)

export type DealTerms = typeof DealTermsSchema.infer

export const FrequencyCapSchema = type({
  'maxImpressions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of impressions that can be served to a user within the specified time period.',
  ),
  'numTimeUnits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
  ),
  'timeUnitType?': type(
    "'TIME_UNIT_TYPE_UNSPECIFIED' | 'MINUTE' | 'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'LIFETIME' | 'POD' | 'STREAM'",
  ).describe(
    'The time unit. Along with num_time_units defines the amount of time over which impressions per user are counted and capped.',
  ),
}).describe('Frequency cap.')

export type FrequencyCap = typeof FrequencyCapSchema.infer

export const DeliveryControlSchema = type({
  'creativeBlockingLevel?': type(
    "'CREATIVE_BLOCKING_LEVEL_UNSPECIFIED' | 'PUBLISHER_BLOCKING_RULES' | 'ADX_POLICY_BLOCKING_ONLY'",
  ).describe('Output only. Specified the creative blocking levels to be applied.'),
  'deliveryRateType?': type(
    "'DELIVERY_RATE_TYPE_UNSPECIFIED' | 'EVENLY' | 'FRONT_LOADED' | 'AS_FAST_AS_POSSIBLE'",
  ).describe('Output only. Specifies how the impression delivery will be paced.'),
  'frequencyCaps?': type(FrequencyCapSchema)
    .array()
    .describe('Output only. Specifies any frequency caps.'),
}).describe('Message contains details about how the deals will be paced.')

export type DeliveryControl = typeof DeliveryControlSchema.infer

export const InventorySizeTargetingSchema = type({
  'excludedInventorySizes?': type(AdSizeSchema)
    .array()
    .describe('A list of inventory sizes to be excluded.'),
  'targetedInventorySizes?': type(AdSizeSchema)
    .array()
    .describe('A list of inventory sizes to be included.'),
}).describe(
  'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
)

export type InventorySizeTargeting = typeof InventorySizeTargetingSchema.infer

export const FirstPartyMobileApplicationTargetingSchema = type({
  'excludedAppIds?': type('string[]').describe('A list of application IDs to be excluded.'),
  'targetedAppIds?': type('string[]').describe('A list of application IDs to be included.'),
}).describe(
  'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
)

export type FirstPartyMobileApplicationTargeting =
  typeof FirstPartyMobileApplicationTargetingSchema.infer

export const MobileApplicationTargetingSchema = type({
  'firstPartyTargeting?': FirstPartyMobileApplicationTargetingSchema.describe(
    'Publisher owned apps to be targeted or excluded by the publisher to display the ads in.',
  ),
}).describe('Mobile application targeting settings.')

export type MobileApplicationTargeting = typeof MobileApplicationTargetingSchema.infer

export const UrlTargetingSchema = type({
  'excludedUrls?': type('string[]').describe('A list of URLs to be excluded.'),
  'targetedUrls?': type('string[]').describe('A list of URLs to be included.'),
}).describe(
  "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
)

export type UrlTargeting = typeof UrlTargetingSchema.infer

export const PlacementTargetingSchema = type({
  'mobileApplicationTargeting?': MobileApplicationTargetingSchema.describe(
    "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
  ),
  'urlTargeting?': UrlTargetingSchema.describe('URLs to be included/excluded.'),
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
      'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
    ),
  'targetedPositionTypes?': type("'POSITION_TYPE_UNSPECIFIED' | 'PREROLL' | 'MIDROLL' | 'POSTROLL'")
    .array()
    .describe(
      'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
    ),
}).describe('Represents targeting information about video.')

export type VideoTargeting = typeof VideoTargetingSchema.infer

export const MarketplaceTargetingSchema = type({
  'geoTargeting?': CriteriaTargetingSchema.describe('Geo criteria IDs to be included/excluded.'),
  'inventorySizeTargeting?': InventorySizeTargetingSchema.describe(
    'Inventory sizes to be included/excluded.',
  ),
  'placementTargeting?': PlacementTargetingSchema.describe(
    'Placement targeting information, for example, URL, mobile applications.',
  ),
  'technologyTargeting?': TechnologyTargetingSchema.describe(
    'Technology targeting information, for example, operating system, device category.',
  ),
  'videoTargeting?': VideoTargetingSchema.describe('Video targeting information.'),
}).describe(
  'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
)

export type MarketplaceTargeting = typeof MarketplaceTargetingSchema.infer

export const TargetingValueSchema = type({
  'creativeSizeValue?': CreativeSizeSchema.describe(
    'The creative size value to include/exclude. Filled in when key = GOOG_CREATIVE_SIZE',
  ),
  'dayPartTargetingValue?': DayPartTargetingSchema.describe(
    'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING. The definition of this targeting is derived from the structure used by Ad Manager.',
  ),
  'longValue?': type('string').describe('The long value to include/exclude.'),
  'stringValue?': type('string').describe('The string value to include/exclude.'),
}).describe('A polymorphic targeting value used as part of Shared Targeting.')

export type TargetingValue = typeof TargetingValueSchema.infer

export const TargetingCriteriaSchema = type({
  'exclusions?': type(TargetingValueSchema)
    .array()
    .describe("The list of values to exclude from targeting. Each value is AND'd together."),
  'inclusions?': type(TargetingValueSchema)
    .array()
    .describe(
      "The list of value to include as part of the targeting. Each value is OR'd together.",
    ),
  'key?': type('string').describe(
    'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
  ),
}).describe(
  'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
)

export type TargetingCriteria = typeof TargetingCriteriaSchema.infer

export const DealSchema = type({
  'availableEndTime?': type('string').describe(
    'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
  ),
  'availableStartTime?': type('string').describe(
    'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
  ),
  'buyerPrivateData?': PrivateDataSchema.describe('Buyer private data (hidden from seller).'),
  'createProductId?': type('string').describe(
    'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'createProductRevision?': type('string').describe(
    'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'createTime?': type('string').describe('Output only. The time of the deal creation.'),
  'creativePreApprovalPolicy?': type(
    "'CREATIVE_PRE_APPROVAL_POLICY_UNSPECIFIED' | 'SELLER_PRE_APPROVAL_REQUIRED' | 'SELLER_PRE_APPROVAL_NOT_REQUIRED'",
  ).describe('Output only. Specifies the creative pre-approval policy.'),
  'creativeRestrictions?': CreativeRestrictionsSchema.describe(
    'Output only. Restricitions about the creatives associated with the deal (for example, size) This is available for Programmatic Guaranteed/Preferred Deals in Ad Manager.',
  ),
  'creativeSafeFrameCompatibility?': type(
    "'CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED' | 'COMPATIBLE' | 'INCOMPATIBLE'",
  ).describe('Output only. Specifies whether the creative is safeFrame compatible.'),
  'dealId?': type('string').describe(
    'Output only. A unique deal ID for the deal (server-assigned).',
  ),
  'dealServingMetadata?': DealServingMetadataSchema.describe(
    'Output only. Metadata about the serving status of this deal.',
  ),
  'dealTerms?': DealTermsSchema.describe('The negotiable terms of the deal.'),
  'deliveryControl?': DeliveryControlSchema.describe(
    'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher.',
  ),
  'description?': type('string').describe('Description for the deal terms.'),
  'displayName?': type('string').describe('The name of the deal.'),
  'externalDealId?': type('string').describe(
    'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
  ),
  'isSetupComplete?': type('boolean').describe(
    'Output only. True, if the buyside inventory setup is complete for this deal.',
  ),
  'programmaticCreativeSource?': type(
    "'PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED' | 'ADVERTISER' | 'PUBLISHER'",
  ).describe(
    'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
  ),
  'proposalId?': type('string').describe(
    'Output only. ID of the proposal that this deal is part of.',
  ),
  'sellerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Output only. Seller contact information for the deal.'),
  'syndicationProduct?': type(
    "'SYNDICATION_PRODUCT_UNSPECIFIED' | 'CONTENT' | 'MOBILE' | 'VIDEO' | 'GAMES'",
  ).describe(
    'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'targeting?': MarketplaceTargetingSchema.describe(
    'Output only. Specifies the subset of inventory targeted by the deal.',
  ),
  'targetingCriterion?': type(TargetingCriteriaSchema)
    .array()
    .describe(
      "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
    ),
  'updateTime?': type('string').describe('Output only. The time when the deal was last updated.'),
  'webPropertyCode?': type('string').describe(
    'The web property code for the seller copied over from the product.',
  ),
}).describe(
  'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
)

export type Deal = typeof DealSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const RealtimeTimeRangeSchema = type({
  'startTimestamp?': type('string').describe(
    'The start timestamp of the real-time RTB metrics aggregation.',
  ),
}).describe(
  'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
)

export type RealtimeTimeRange = typeof RealtimeTimeRangeSchema.infer

export const RelativeDateRangeSchema = type({
  'durationDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
  ),
  'offsetDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
  ),
}).describe(
  'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
)

export type RelativeDateRange = typeof RelativeDateRangeSchema.infer

export const FilterSetSchema = type({
  'absoluteDateRange?': AbsoluteDateRangeSchema.describe(
    'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
  ),
  'breakdownDimensions?': type("'BREAKDOWN_DIMENSION_UNSPECIFIED' | 'PUBLISHER_IDENTIFIER'")
    .array()
    .describe(
      'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
    ),
  'creativeId?': type('string').describe(
    'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
  ),
  'dealId?': type('string').describe(
    'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
  ),
  'environment?': type("'ENVIRONMENT_UNSPECIFIED' | 'WEB' | 'APP'").describe(
    'The environment on which to filter; optional.',
  ),
  'format?': type(
    "'FORMAT_UNSPECIFIED' | 'NATIVE_DISPLAY' | 'NATIVE_VIDEO' | 'NON_NATIVE_DISPLAY' | 'NON_NATIVE_VIDEO'",
  ).describe('Creative format bidded on or allowed to bid on, can be empty.'),
  'formats?': type(
    "'FORMAT_UNSPECIFIED' | 'NATIVE_DISPLAY' | 'NATIVE_VIDEO' | 'NON_NATIVE_DISPLAY' | 'NON_NATIVE_VIDEO'",
  )
    .array()
    .describe(
      'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
    ),
  'name?': type('string').describe(
    'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
  ),
  'platforms?': type("'PLATFORM_UNSPECIFIED' | 'DESKTOP' | 'TABLET' | 'MOBILE'")
    .array()
    .describe(
      'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
    ),
  'publisherIdentifiers?': type('string[]').describe(
    'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
  ),
  'realtimeTimeRange?': RealtimeTimeRangeSchema.describe(
    'An open-ended realtime time range, defined by the aggregation start timestamp.',
  ),
  'relativeDateRange?': RelativeDateRangeSchema.describe(
    'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
  ),
  'sellerNetworkIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
    ),
  'timeSeriesGranularity?': type(
    "'TIME_SERIES_GRANULARITY_UNSPECIFIED' | 'HOURLY' | 'DAILY'",
  ).describe(
    'The granularity of time intervals if a time series breakdown is preferred; optional.',
  ),
}).describe(
  'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
)

export type FilterSet = typeof FilterSetSchema.infer

export const FilteredBidCreativeRowSchema = type({
  'bidCount?': MetricValueSchema.describe('The number of bids with the specified creative.'),
  'creativeId?': type('string').describe('The ID of the creative.'),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
}).describe(
  'The number of filtered bids with the specified dimension values that have the specified creative.',
)

export type FilteredBidCreativeRow = typeof FilteredBidCreativeRowSchema.infer

export const FilteredBidDetailRowSchema = type({
  'bidCount?': MetricValueSchema.describe('The number of bids with the specified detail.'),
  'detail?': type('string').describe(
    'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
  ),
  'detailId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
}).describe(
  'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
)

export type FilteredBidDetailRow = typeof FilteredBidDetailRowSchema.infer

export const ImpressionMetricsRowSchema = type({
  'availableImpressions?': MetricValueSchema.describe(
    'The number of impressions available to the buyer on Ad Exchange. In some cases this value may be unavailable.',
  ),
  'bidRequests?': MetricValueSchema.describe(
    'The number of impressions for which Ad Exchange sent the buyer a bid request.',
  ),
  'inventoryMatches?': MetricValueSchema.describe(
    "The number of impressions that match the buyer's inventory pretargeting.",
  ),
  'responsesWithBids?': MetricValueSchema.describe(
    'The number of impressions for which Ad Exchange received a response from the buyer that contained at least one applicable bid.',
  ),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
  'successfulResponses?': MetricValueSchema.describe(
    'The number of impressions for which the buyer successfully sent a response to Ad Exchange.',
  ),
}).describe(
  'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
)

export type ImpressionMetricsRow = typeof ImpressionMetricsRowSchema.infer

export const ListBidMetricsResponseSchema = type({
  'bidMetricsRows?': type(BidMetricsRowSchema)
    .array()
    .describe('List of rows, each containing a set of bid metrics.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing the metrics that are measured in number of bids.')

export type ListBidMetricsResponse = typeof ListBidMetricsResponseSchema.infer

export const ListBidResponseErrorsResponseSchema = type({
  'calloutStatusRows?': type(CalloutStatusRowSchema)
    .array()
    .describe('List of rows, with counts of bid responses aggregated by callout status.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing all reasons that bid responses resulted in an error.')

export type ListBidResponseErrorsResponse = typeof ListBidResponseErrorsResponseSchema.infer

export const ListBidResponsesWithoutBidsResponseSchema = type({
  'bidResponseWithoutBidsStatusRows?': type(BidResponseWithoutBidsStatusRowSchema)
    .array()
    .describe('List of rows, with counts of bid responses without bids aggregated by status.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
  ),
}).describe(
  'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
)

export type ListBidResponsesWithoutBidsResponse =
  typeof ListBidResponsesWithoutBidsResponseSchema.infer

export const ListClientUserInvitationsResponseSchema = type({
  'invitations?': type(ClientUserInvitationSchema)
    .array()
    .describe('The returned list of client users.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
  ),
})

export type ListClientUserInvitationsResponse = typeof ListClientUserInvitationsResponseSchema.infer

export const ListClientUsersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
  ),
  'users?': type(ClientUserSchema).array().describe('The returned list of client users.'),
})

export type ListClientUsersResponse = typeof ListClientUsersResponseSchema.infer

export const ListClientsResponseSchema = type({
  'clients?': type(ClientSchema).array().describe('The returned list of clients.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
  ),
})

export type ListClientsResponse = typeof ListClientsResponseSchema.infer

export const ListCreativeStatusBreakdownByCreativeResponseSchema = type({
  'filteredBidCreativeRows?': type(FilteredBidCreativeRowSchema)
    .array()
    .describe(
      'List of rows, with counts of bids with a given creative status aggregated by creative.',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
  ),
}).describe(
  'Response message for listing all creatives associated with a given filtered bid reason.',
)

export type ListCreativeStatusBreakdownByCreativeResponse =
  typeof ListCreativeStatusBreakdownByCreativeResponseSchema.infer

export const ListCreativeStatusBreakdownByDetailResponseSchema = type({
  'detailType?': type(
    "'DETAIL_TYPE_UNSPECIFIED' | 'CREATIVE_ATTRIBUTE' | 'VENDOR' | 'SENSITIVE_CATEGORY' | 'PRODUCT_CATEGORY' | 'DISAPPROVAL_REASON' | 'POLICY_TOPIC' | 'ATP_VENDOR' | 'VENDOR_DOMAIN' | 'GVL_ID'",
  ).describe('The type of detail that the detail IDs represent.'),
  'filteredBidDetailRows?': type(FilteredBidDetailRowSchema)
    .array()
    .describe(
      'List of rows, with counts of bids with a given creative status aggregated by detail.',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing all details associated with a given filtered bid reason.')

export type ListCreativeStatusBreakdownByDetailResponse =
  typeof ListCreativeStatusBreakdownByDetailResponseSchema.infer

export const ListCreativesResponseSchema = type({
  'creatives?': type(CreativeSchema).array().describe('The list of creatives.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
  ),
}).describe('A response for listing creatives.')

export type ListCreativesResponse = typeof ListCreativesResponseSchema.infer

export const ListDealAssociationsResponseSchema = type({
  'associations?': type(CreativeDealAssociationSchema)
    .array()
    .describe('The list of associations.'),
  'nextPageToken?': type('string').describe(
    "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
  ),
}).describe('A response for listing creative and deal associations')

export type ListDealAssociationsResponse = typeof ListDealAssociationsResponseSchema.infer

export const ListFilterSetsResponseSchema = type({
  'filterSets?': type(FilterSetSchema).array().describe('The filter sets belonging to the buyer.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing filter sets.')

export type ListFilterSetsResponse = typeof ListFilterSetsResponseSchema.infer

export const ListFilteredBidRequestsResponseSchema = type({
  'calloutStatusRows?': type(CalloutStatusRowSchema)
    .array()
    .describe('List of rows, with counts of filtered bid requests aggregated by callout status.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
  ),
}).describe(
  'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
)

export type ListFilteredBidRequestsResponse = typeof ListFilteredBidRequestsResponseSchema.infer

export const ListFilteredBidsResponseSchema = type({
  'creativeStatusRows?': type(CreativeStatusRowSchema)
    .array()
    .describe(
      'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing all reasons that bids were filtered from the auction.')

export type ListFilteredBidsResponse = typeof ListFilteredBidsResponseSchema.infer

export const ListImpressionMetricsResponseSchema = type({
  'impressionMetricsRows?': type(ImpressionMetricsRowSchema)
    .array()
    .describe('List of rows, each containing a set of impression metrics.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing the metrics that are measured in number of impressions.')

export type ListImpressionMetricsResponse = typeof ListImpressionMetricsResponseSchema.infer

export const ListLosingBidsResponseSchema = type({
  'creativeStatusRows?': type(CreativeStatusRowSchema)
    .array()
    .describe(
      'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
  ),
}).describe('Response message for listing all reasons that bids lost in the auction.')

export type ListLosingBidsResponse = typeof ListLosingBidsResponseSchema.infer

export const NonBillableWinningBidStatusRowSchema = type({
  'bidCount?': MetricValueSchema.describe('The number of bids with the specified status.'),
  'rowDimensions?': RowDimensionsSchema.describe(
    'The values of all dimensions associated with metric values in this row.',
  ),
  'status?': type(
    "'STATUS_UNSPECIFIED' | 'AD_NOT_RENDERED' | 'INVALID_IMPRESSION' | 'FATAL_VAST_ERROR' | 'LOST_IN_MEDIATION'",
  ).describe('The status specifying why the winning bids were not billed.'),
}).describe(
  'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
)

export type NonBillableWinningBidStatusRow = typeof NonBillableWinningBidStatusRowSchema.infer

export const ListNonBillableWinningBidsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
  ),
  'nonBillableWinningBidStatusRows?': type(NonBillableWinningBidStatusRowSchema)
    .array()
    .describe('List of rows, with counts of bids not billed aggregated by reason.'),
}).describe(
  'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
)

export type ListNonBillableWinningBidsResponse =
  typeof ListNonBillableWinningBidsResponseSchema.infer

export const SellerSchema = type({
  'accountId?': type('string').describe(
    'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
  ),
  'subAccountId?': type('string').describe('Output only. Ad manager network code for the seller.'),
}).describe(
  'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
)

export type Seller = typeof SellerSchema.infer

export const ProductSchema = type({
  'availableEndTime?': type('string').describe(
    'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
  ),
  'availableStartTime?': type('string').describe(
    'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
  ),
  'createTime?': type('string').describe('Creation time.'),
  'creatorContacts?': type(ContactInformationSchema)
    .array()
    .describe('Optional contact information for the creator of this product.'),
  'displayName?': type('string').describe(
    'The display name for this product as set by the seller.',
  ),
  'hasCreatorSignedOff?': type('boolean').describe(
    'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
  ),
  'productId?': type('string').describe('The unique ID for the product.'),
  'productRevision?': type('string').describe(
    'The revision number of the product (auto-assigned by Marketplace).',
  ),
  'publisherProfileId?': type('string').describe(
    'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
  ),
  'seller?': SellerSchema.describe('Information about the seller that created this product.'),
  'syndicationProduct?': type(
    "'SYNDICATION_PRODUCT_UNSPECIFIED' | 'CONTENT' | 'MOBILE' | 'VIDEO' | 'GAMES'",
  ).describe('The syndication product associated with the deal.'),
  'targetingCriterion?': type(TargetingCriteriaSchema)
    .array()
    .describe(
      'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
    ),
  'terms?': DealTermsSchema.describe('The negotiable terms of the deal.'),
  'updateTime?': type('string').describe('Time of last update.'),
  'webPropertyCode?': type('string').describe(
    'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
  ),
}).describe(
  'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
)

export type Product = typeof ProductSchema.infer

export const ListProductsResponseSchema = type({
  'nextPageToken?': type('string').describe('List pagination support.'),
  'products?': type(ProductSchema)
    .array()
    .describe('The list of matching products at their head revision number.'),
}).describe('Response message for listing products visible to the buyer.')

export type ListProductsResponse = typeof ListProductsResponseSchema.infer

export const ProposalSchema = type({
  'billedBuyer?': BuyerSchema.describe(
    'Output only. Reference to the buyer that will get billed for this proposal.',
  ),
  'buyer?': BuyerSchema.describe(
    'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'buyerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Contact information for the buyer.'),
  'buyerPrivateData?': PrivateDataSchema.describe('Private data for buyer. (hidden from seller).'),
  'deals?': type(DealSchema)
    .array()
    .describe(
      'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
    ),
  'displayName?': type('string').describe('The name for the proposal.'),
  'isRenegotiating?': type('boolean').describe(
    'Output only. True if the proposal is being renegotiated.',
  ),
  'isSetupComplete?': type('boolean').describe(
    'Output only. True, if the buyside inventory setup is complete for this proposal.',
  ),
  'lastUpdaterOrCommentorRole?': type(
    "'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'",
  ).describe(
    'Output only. The role of the last user that either updated the proposal or left a comment.',
  ),
  'notes?': type(NoteSchema)
    .array()
    .describe('Output only. The notes associated with this proposal.'),
  'originatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
    'Output only. Indicates whether the buyer/seller created the proposal.',
  ),
  'privateAuctionId?': type('string').describe(
    'Output only. Private auction ID if this proposal is a private auction proposal.',
  ),
  'proposalId?': type('string').describe('Output only. The unique ID of the proposal.'),
  'proposalRevision?': type('string').describe(
    'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
  ),
  'proposalState?': type(
    "'PROPOSAL_STATE_UNSPECIFIED' | 'PROPOSED' | 'BUYER_ACCEPTED' | 'SELLER_ACCEPTED' | 'CANCELED' | 'FINALIZED'",
  ).describe('Output only. The current state of the proposal.'),
  'seller?': SellerSchema.describe(
    'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
  ),
  'sellerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Output only. Contact information for the seller.'),
  'termsAndConditions?': type('string').describe(
    'Output only. The terms and conditions set by the publisher for this proposal.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the proposal was last revised.',
  ),
}).describe(
  "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
    "'APP_STORE_TYPE_UNSPECIFIED' | 'APPLE_ITUNES' | 'GOOGLE_PLAY' | 'ROKU' | 'AMAZON_FIRETV' | 'PLAYSTATION' | 'XBOX' | 'SAMSUNG_TV' | 'AMAZON' | 'OPPO' | 'SAMSUNG' | 'VIVO' | 'XIAOMI'",
  ).describe('The app store the app belongs to.'),
  'externalAppId?': type('string').describe('The external ID for the app from its app store.'),
  'name?': type('string').describe('The name of the app.'),
}).describe('A mobile application that contains a external app ID, name, and app store.')

export type PublisherProfileMobileApplication = typeof PublisherProfileMobileApplicationSchema.infer

export const PublisherProfileSchema = type({
  'audienceDescription?': type('string').describe("Description on the publisher's audience."),
  'buyerPitchStatement?': type('string').describe(
    "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
  ),
  'directDealsContact?': type('string').describe(
    'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
  ),
  'displayName?': type('string').describe('Name of the publisher profile.'),
  'domains?': type('string[]').describe(
    'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
  ),
  'googlePlusUrl?': type('string').describe("URL to publisher's Google+ page."),
  'isParent?': type('boolean').describe(
    'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
  'overview?': type('string').describe('Overview of the publisher.'),
  'programmaticDealsContact?': type('string').describe(
    'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
  ),
  'publisherProfileId?': type('string').describe('Unique ID for publisher profile.'),
  'rateCardInfoUrl?': type('string').describe('URL to a publisher rate card.'),
  'samplePageUrl?': type('string').describe('URL to a sample content page.'),
  'seller?': SellerSchema.describe('Seller of the publisher profile.'),
  'topHeadlines?': type('string[]').describe(
    'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
  ),
}).describe(
  'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
)

export type PublisherProfile = typeof PublisherProfileSchema.infer

export const ListPublisherProfilesResponseSchema = type({
  'nextPageToken?': type('string').describe('List pagination support'),
  'publisherProfiles?': type(PublisherProfileSchema)
    .array()
    .describe('The list of matching publisher profiles.'),
}).describe('Response message for profiles visible to the buyer.')

export type ListPublisherProfilesResponse = typeof ListPublisherProfilesResponseSchema.infer

export const PauseProposalDealsRequestSchema = type({
  'externalDealIds?': type('string[]').describe(
    "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
  ),
  'reason?': type('string').describe(
    "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
  ),
}).describe('Request message to pause serving for finalized deals.')

export type PauseProposalDealsRequest = typeof PauseProposalDealsRequestSchema.infer

export const PauseProposalRequestSchema = type({
  'reason?': type('string').describe(
    "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
  ),
}).describe('Request message to pause serving for an already-finalized proposal.')

export type PauseProposalRequest = typeof PauseProposalRequestSchema.infer

export const RemoveDealAssociationRequestSchema = type({
  'association?': CreativeDealAssociationSchema.describe(
    'The association between a creative and a deal that should be removed.',
  ),
}).describe('A request for removing the association between a deal and a creative.')

export type RemoveDealAssociationRequest = typeof RemoveDealAssociationRequestSchema.infer

export const ResumeProposalDealsRequestSchema = type({
  'externalDealIds?': type('string[]').describe(
    "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
  ),
}).describe('Request message to resume (unpause) serving for already-finalized deals.')

export type ResumeProposalDealsRequest = typeof ResumeProposalDealsRequestSchema.infer

export const ResumeProposalRequestSchema = type({}).describe(
  'Request message to resume (unpause) serving for an already-finalized proposal.',
)

export type ResumeProposalRequest = typeof ResumeProposalRequestSchema.infer

export const StopWatchingCreativeRequestSchema = type({}).describe(
  'A request for stopping notifications for changes to creative Status.',
)

export type StopWatchingCreativeRequest = typeof StopWatchingCreativeRequestSchema.infer

export const WatchCreativeRequestSchema = type({
  'topic?': type('string').describe(
    'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
  ),
}).describe('A request for watching changes to creative Status.')

export type WatchCreativeRequest = typeof WatchCreativeRequestSchema.infer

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
        'https://www.googleapis.com/auth/adexchange.buyer':
          'Manage your Ad Exchange buyer account configuration',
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
        'https://www.googleapis.com/auth/adexchange.buyer':
          'Manage your Ad Exchange buyer account configuration',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV2beta1AccountsAccountIdClientsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'partnerClientId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClientsResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdClientsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', clientAccountId: 'string' })['~standard'] },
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
  response: { '~standard': ClientSchema['~standard'] },
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', clientAccountId: 'string' })['~standard'] },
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', clientAccountId: 'string' })['~standard'] },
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
  response: { '~standard': ListClientUserInvitationsResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', clientAccountId: 'string' })['~standard'] },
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
  json: { '~standard': ClientUserInvitationSchema['~standard'] },
  response: { '~standard': ClientUserInvitationSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', clientAccountId: 'string', invitationId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': ClientUserInvitationSchema['~standard'] },
  })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', clientAccountId: 'string' })['~standard'] },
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', clientAccountId: 'string', userId: 'string' })[
      '~standard'
    ],
  },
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
  response: { '~standard': ClientUserSchema['~standard'] },
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', clientAccountId: 'string', userId: 'string' })[
      '~standard'
    ],
  },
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

export const getV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCreativesResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'duplicateIdMode?': "'NO_DUPLICATES' | 'FORCE_ENABLE_DUPLICATE_IDS'",
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
  response: { '~standard': CreativeSchema['~standard'] },
})

export const putV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDealAssociationsResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
    json: { '~standard': AddDealAssociationRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
    json: { '~standard': RemoveDealAssociationRequestSchema['~standard'] },
    response: { '~standard': EmptySchema['~standard'] },
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
  json: { '~standard': StopWatchingCreativeRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', creativeId: 'string' })['~standard'] },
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
  json: { '~standard': WatchCreativeRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV2beta1AccountsAccountIdFinalizedProposalsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'filterSyntax?': "'FILTER_SYNTAX_UNSPECIFIED' | 'PQL' | 'LIST_FILTER'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProposalsResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': PauseProposalDealsRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': ResumeProposalDealsRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdProductsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  response: { '~standard': ListProductsResponseSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', productId: 'string' })['~standard'] },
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
  response: { '~standard': ProductSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'filterSyntax?': "'FILTER_SYNTAX_UNSPECIFIED' | 'PQL' | 'LIST_FILTER'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProposalsResponseSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  json: { '~standard': ProposalSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  response: { '~standard': ProposalSchema['~standard'] },
})

export const putV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': ProposalSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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

export const postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  response: { '~standard': NoteSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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

export const postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': CompleteSetupRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': PauseProposalRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', proposalId: 'string' })['~standard'] },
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
  json: { '~standard': ResumeProposalRequestSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdPublisherProfilesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  response: { '~standard': ListPublisherProfilesResponseSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', publisherProfileId: 'string' })['~standard'] },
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

export const getV2beta1FilterSetNameBidMetricsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListBidMetricsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameBidResponseErrorsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListBidResponseErrorsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameBidResponsesWithoutBidsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListBidResponsesWithoutBidsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameFilteredBidRequestsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListFilteredBidRequestsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameFilteredBidsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListFilteredBidsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler = defineHandler({
  param: {
    '~standard': type({
      filterSetName: 'string',
      creativeStatusId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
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
  response: { '~standard': ListCreativeStatusBreakdownByCreativeResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler = defineHandler({
  param: {
    '~standard': type({
      filterSetName: 'string',
      creativeStatusId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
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
  response: { '~standard': ListCreativeStatusBreakdownByDetailResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameImpressionMetricsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListImpressionMetricsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameLosingBidsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListLosingBidsResponseSchema['~standard'] },
})

export const getV2beta1FilterSetNameNonBillableWinningBidsHandler = defineHandler({
  param: { '~standard': type({ filterSetName: 'string' })['~standard'] },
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
  response: { '~standard': ListNonBillableWinningBidsResponseSchema['~standard'] },
})

export const getV2beta1NameHandler = defineHandler({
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
  response: { '~standard': FilterSetSchema['~standard'] },
})

export const deleteV2beta1NameHandler = defineHandler({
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

export const getV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: { '~standard': type({ ownerName: 'string' })['~standard'] },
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
  response: { '~standard': ListFilterSetsResponseSchema['~standard'] },
})

export const postV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: { '~standard': type({ ownerName: 'string' })['~standard'] },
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
      'isTransient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': FilterSetSchema['~standard'] },
  response: { '~standard': FilterSetSchema['~standard'] },
})
