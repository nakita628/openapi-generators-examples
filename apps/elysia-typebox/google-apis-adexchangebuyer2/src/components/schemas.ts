import { t } from 'elysia'

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const AbsoluteDateRangeSchema = t.Object(
  { endDate: t.Optional(DateSchema), startDate: t.Optional(DateSchema) },
  {
    description:
      'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
  },
)

export const AcceptProposalRequestSchema = t.Object(
  {
    proposalRevision: t.Optional(
      t.String({ description: 'The last known client revision number of the proposal.' }),
    ),
  },
  { description: 'Request to accept a proposal.' },
)

export const AdSizeSchema = t.Object(
  {
    height: t.Optional(
      t.String({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
    sizeType: t.Optional(
      t.UnionEnum(['SIZE_TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID'], {
        description: 'The size type of the ad slot.',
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

export const AdTechnologyProvidersSchema = t.Object(
  {
    detectedProviderIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
      }),
    ),
    hasUnidentifiedProvider: t.Optional(
      t.Boolean({
        description:
          'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
      }),
    ),
  },
  { description: 'Detected ad technology provider information.' },
)

export const CreativeDealAssociationSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'The account the creative belongs to.' })),
    creativeId: t.Optional(
      t.String({ description: 'The ID of the creative associated with the deal.' }),
    ),
    dealsId: t.Optional(
      t.String({ description: 'The externalDealId for the deal associated with the creative.' }),
    ),
  },
  { description: 'The association between a creative and a deal.' },
)

export const AddDealAssociationRequestSchema = t.Object(
  { association: t.Optional(CreativeDealAssociationSchema) },
  { description: 'A request for associating a deal and a creative.' },
)

export const NoteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp for when this note was created.',
        readOnly: true,
      }),
    ),
    creatorRole: t.ReadonlyOptional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'Output only. The role of the person (buyer/seller) creating the note.',
        readOnly: true,
        default: undefined,
      }),
    ),
    note: t.Optional(
      t.String({
        description:
          'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    noteId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique ID for the note.', readOnly: true }),
    ),
    proposalRevision: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The revision number of the proposal when the note is created.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A proposal may be associated to several notes.' },
)

export const AddNoteRequestSchema = t.Object(
  { note: t.Optional(NoteSchema) },
  { description: 'Request message for adding a note to a given proposal.' },
)

export const AppContextSchema = t.Object(
  {
    appTypes: t.Optional(
      t.Array(t.UnionEnum(['NATIVE', 'WEB'], { default: undefined }), {
        description: 'The app types this restriction applies to.',
      }),
    ),
  },
  { description: 'Output only. The app type the restriction applies to for mobile device.' },
)

export const AuctionContextSchema = t.Object(
  {
    auctionTypes: t.Optional(
      t.Array(t.UnionEnum(['OPEN_AUCTION', 'DIRECT_DEALS'], { default: undefined }), {
        description: 'The auction types this restriction applies to.',
      }),
    ),
  },
  { description: 'Output only. The auction type the restriction applies to.' },
)

export const MetricValueSchema = t.Object(
  {
    value: t.Optional(t.String({ description: 'The expected value of the metric.' })),
    variance: t.Optional(
      t.String({
        description:
          'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
      }),
    ),
  },
  {
    description:
      'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
  },
)

export const TimeIntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The timestamp marking the end of the range (exclusive) for which data is included.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'The timestamp marking the start of the range (inclusive) for which data is included.',
      }),
    ),
  },
  { description: 'An interval of time, with an absolute start and end.' },
)

export const RowDimensionsSchema = t.Object(
  {
    publisherIdentifier: t.Optional(
      t.String({
        description:
          'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
      }),
    ),
    timeInterval: t.Optional(TimeIntervalSchema),
  },
  {
    description:
      'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
  },
)

export const BidMetricsRowSchema = t.Object(
  {
    bids: t.Optional(MetricValueSchema),
    bidsInAuction: t.Optional(MetricValueSchema),
    billedImpressions: t.Optional(MetricValueSchema),
    impressionsWon: t.Optional(MetricValueSchema),
    measurableImpressions: t.Optional(MetricValueSchema),
    reachedQueries: t.Optional(MetricValueSchema),
    rowDimensions: t.Optional(RowDimensionsSchema),
    viewableImpressions: t.Optional(MetricValueSchema),
  },
  {
    description:
      'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
  },
)

export const BidResponseWithoutBidsStatusRowSchema = t.Object(
  {
    impressionCount: t.Optional(MetricValueSchema),
    rowDimensions: t.Optional(RowDimensionsSchema),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'RESPONSES_WITHOUT_BIDS',
          'RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT',
          'RESPONSES_WITHOUT_BIDS_FOR_DEAL',
        ],
        {
          description:
            'The status specifying why the bid responses were considered to have no applicable bids.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
  },
)

export const BuyerSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Authorized Buyers account ID of the buyer.' })),
  },
  {
    description:
      'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
  },
)

export const CalloutStatusRowSchema = t.Object(
  {
    calloutStatusId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
      }),
    ),
    impressionCount: t.Optional(MetricValueSchema),
    rowDimensions: t.Optional(RowDimensionsSchema),
  },
  {
    description:
      'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
  },
)

export const CancelNegotiationRequestSchema = t.Object(
  {},
  { description: 'Request to cancel an ongoing negotiation.' },
)

export const ClientSchema = t.Object(
  {
    clientAccountId: t.Optional(
      t.String({
        description:
          'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
      }),
    ),
    clientName: t.Optional(
      t.String({
        description:
          'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
      }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
      }),
    ),
    entityName: t.Optional(
      t.String({
        description:
          'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
      }),
    ),
    entityType: t.Optional(
      t.UnionEnum(
        ['ENTITY_TYPE_UNSPECIFIED', 'ADVERTISER', 'BRAND', 'AGENCY', 'ENTITY_TYPE_UNCLASSIFIED'],
        {
          description:
            'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
          default: undefined,
        },
      ),
    ),
    partnerClientId: t.Optional(
      t.String({
        description:
          'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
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
            'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE'], {
        description: 'The status of the client buyer.',
        default: undefined,
      }),
    ),
    visibleToSeller: t.Optional(
      t.Boolean({ description: 'Whether the client buyer will be visible to sellers.' }),
    ),
  },
  {
    description:
      'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
  },
)

export const ClientUserSchema = t.Object(
  {
    clientAccountId: t.Optional(
      t.String({
        description:
          'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          "User's email address. The value of this field is ignored in an update operation.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED'], {
        description: 'The status of the client user.',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({
        description:
          'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
      }),
    ),
  },
  {
    description:
      'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
  },
)

export const ClientUserInvitationSchema = t.Object(
  {
    clientAccountId: t.Optional(
      t.String({
        description:
          'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
      }),
    ),
    invitationId: t.Optional(
      t.String({
        description:
          'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
      }),
    ),
  },
  {
    description:
      'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
  },
)

export const CompleteSetupRequestSchema = t.Object(
  {},
  { description: "Request message for indicating that the proposal's setup step is complete." },
)

export const ContactInformationSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Email address for the contact.' })),
    name: t.Optional(t.String({ description: 'The name of the contact.' })),
  },
  { description: 'Contains information on how a buyer or seller can be reached.' },
)

export const LocationContextSchema = t.Object(
  {
    geoCriteriaIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
      }),
    ),
  },
  { description: 'Output only. The Geo criteria the restriction applies to.' },
)

export const PlatformContextSchema = t.Object(
  {
    platforms: t.Optional(
      t.Array(t.UnionEnum(['DESKTOP', 'ANDROID', 'IOS'], { default: undefined }), {
        description: 'The platforms this restriction applies to.',
      }),
    ),
  },
  { description: 'Output only. The type of platform the restriction applies to.' },
)

export const SecurityContextSchema = t.Object(
  {
    securities: t.Optional(
      t.Array(t.UnionEnum(['INSECURE', 'SSL'], { default: undefined }), {
        description: 'The security types in this context.',
      }),
    ),
  },
  { description: 'Output only. A security context.' },
)

export const ServingContextSchema = t.Object(
  {
    all: t.Optional(t.Literal('SIMPLE_CONTEXT', { description: 'Matches all contexts.' })),
    appType: t.Optional(AppContextSchema),
    auctionType: t.Optional(AuctionContextSchema),
    location: t.Optional(LocationContextSchema),
    platform: t.Optional(PlatformContextSchema),
    securityType: t.Optional(SecurityContextSchema),
  },
  { description: 'The serving context for this restriction.' },
)

export const CorrectionSchema = t.Object(
  {
    contexts: t.Optional(
      t.Array(ServingContextSchema, { description: 'The contexts for the correction.' }),
    ),
    details: t.Optional(
      t.Array(t.String(), { description: 'Additional details about what was corrected.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'CORRECTION_TYPE_UNSPECIFIED',
          'VENDOR_IDS_ADDED',
          'SSL_ATTRIBUTE_REMOVED',
          'FLASH_FREE_ATTRIBUTE_REMOVED',
          'FLASH_FREE_ATTRIBUTE_ADDED',
          'REQUIRED_ATTRIBUTE_ADDED',
          'REQUIRED_VENDOR_ADDED',
          'SSL_ATTRIBUTE_ADDED',
          'IN_BANNER_VIDEO_ATTRIBUTE_ADDED',
          'MRAID_ATTRIBUTE_ADDED',
          'FLASH_ATTRIBUTE_REMOVED',
          'VIDEO_IN_SNIPPET_ATTRIBUTE_ADDED',
        ],
        {
          description: 'The type of correction that was applied to the creative.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Output only. Shows any corrections that were applied to this creative.' },
)

export const HtmlContentSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the HTML snippet in pixels.',
      }),
    ),
    snippet: t.Optional(
      t.String({
        description: 'The HTML snippet that displays the ad when inserted in the web page.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the HTML snippet in pixels.',
      }),
    ),
  },
  { description: 'HTML content for a creative.' },
)

export const ImageSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Image height in pixels.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL of the image.' })),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Image width in pixels.',
      }),
    ),
  },
  {
    description:
      'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
  },
)

export const NativeContentSchema = t.Object(
  {
    advertiserName: t.Optional(
      t.String({
        description: 'The name of the advertiser or sponsor, to be displayed in the ad creative.',
      }),
    ),
    appIcon: t.Optional(ImageSchema),
    body: t.Optional(t.String({ description: 'A long description of the ad.' })),
    callToAction: t.Optional(
      t.String({ description: 'A label for the button that the user is supposed to click.' }),
    ),
    clickLinkUrl: t.Optional(
      t.String({
        description: 'The URL that the browser/SDK will load when the user clicks the ad.',
      }),
    ),
    clickTrackingUrl: t.Optional(t.String({ description: 'The URL to use for click tracking.' })),
    headline: t.Optional(t.String({ description: 'A short title for the ad.' })),
    image: t.Optional(ImageSchema),
    logo: t.Optional(ImageSchema),
    priceDisplayText: t.Optional(
      t.String({ description: 'The price of the promoted app including currency info.' }),
    ),
    starRating: t.Optional(
      t.Number({
        format: 'double',
        description: 'The app rating in the app store. Must be in the range [0-5].',
      }),
    ),
    storeUrl: t.Optional(
      t.String({ description: 'The URL to the app store to purchase/download the promoted app.' }),
    ),
    videoUrl: t.Optional(t.String({ description: 'The URL to fetch a native video ad.' })),
  },
  { description: 'Native content for a creative.' },
)

export const DisapprovalSchema = t.Object(
  {
    details: t.Optional(
      t.Array(t.String(), { description: 'Additional details about the reason for disapproval.' }),
    ),
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The categorized reason for disapproval.', default: undefined },
      ),
    ),
  },
  { description: 'Output only. The reason and details for a disapproval.' },
)

export const ServingRestrictionSchema = t.Object(
  {
    contexts: t.Optional(
      t.Array(ServingContextSchema, { description: 'The contexts for the restriction.' }),
    ),
    disapproval: t.Optional(DisapprovalSchema),
    disapprovalReasons: t.Optional(
      t.Array(DisapprovalSchema, {
        description:
          'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'DISAPPROVAL', 'PENDING_REVIEW'], {
        description:
          'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
  },
)

export const VideoContentSchema = t.Object(
  {
    videoUrl: t.Optional(t.String({ description: 'The URL to fetch a video ad.' })),
    videoVastXml: t.Optional(
      t.String({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
      }),
    ),
  },
  { description: 'Video content for a creative.' },
)

export const CreativeSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
      }),
    ),
    adChoicesDestinationUrl: t.Optional(
      t.String({ description: 'The link to AdChoices destination page.' }),
    ),
    adTechnologyProviders: t.Optional(AdTechnologyProvidersSchema),
    advertiserName: t.Optional(
      t.String({ description: 'The name of the company being advertised in the creative.' }),
    ),
    agencyId: t.Optional(t.String({ description: 'The agency ID for this creative.' })),
    apiUpdateTime: t.Optional(
      t.String({
        description: 'Output only. The last update timestamp of the creative through the API.',
      }),
    ),
    attributes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
        },
      ),
    ),
    clickThroughUrls: t.Optional(
      t.Array(t.String(), { description: 'The set of destination URLs for the creative.' }),
    ),
    corrections: t.Optional(
      t.Array(CorrectionSchema, {
        description: 'Output only. Shows any corrections that were applied to this creative.',
      }),
    ),
    creativeId: t.Optional(
      t.String({
        description:
          'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
      }),
    ),
    dealsStatus: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'NOT_CHECKED',
          'CONDITIONALLY_APPROVED',
          'APPROVED',
          'DISAPPROVED',
          'PENDING_REVIEW',
          'STATUS_TYPE_UNSPECIFIED',
        ],
        {
          description:
            "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          default: undefined,
        },
      ),
    ),
    declaredClickThroughUrls: t.Optional(
      t.Array(t.String(), {
        description: 'The set of declared destination URLs for the creative.',
      }),
    ),
    detectedAdvertiserIds: t.Optional(
      t.Array(t.String(), { description: 'Output only. Detected advertiser IDs, if any.' }),
    ),
    detectedDomains: t.Optional(
      t.Array(t.String(), { description: 'Output only. The detected domains for this creative.' }),
    ),
    detectedLanguages: t.Optional(
      t.Array(t.String(), {
        description:
          'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
      }),
    ),
    detectedProductCategories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
      }),
    ),
    detectedSensitiveCategories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
      }),
    ),
    html: t.Optional(HtmlContentSchema),
    impressionTrackingUrls: t.Optional(
      t.Array(t.String(), { description: 'The set of URLs to be called to record an impression.' }),
    ),
    native: t.Optional(NativeContentSchema),
    openAuctionStatus: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'NOT_CHECKED',
          'CONDITIONALLY_APPROVED',
          'APPROVED',
          'DISAPPROVED',
          'PENDING_REVIEW',
          'STATUS_TYPE_UNSPECIFIED',
        ],
        {
          description:
            "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          default: undefined,
        },
      ),
    ),
    restrictedCategories: t.Optional(
      t.Array(t.UnionEnum(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'], { default: undefined }), {
        description: 'All restricted categories for the ads that may be shown from this creative.',
      }),
    ),
    servingRestrictions: t.Optional(
      t.Array(ServingRestrictionSchema, {
        description:
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
      }),
    ),
    vendorIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The version of this creative.',
      }),
    ),
    video: t.Optional(VideoContentSchema),
  },
  { description: 'A creative and its classification data.' },
)

export const CreativeSpecificationSchema = t.Object(
  {
    creativeCompanionSizes: t.Optional(
      t.Array(AdSizeSchema, {
        description: 'Companion sizes may be filled in only when this is a video creative.',
      }),
    ),
    creativeSize: t.Optional(AdSizeSchema),
  },
  {
    description:
      'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
  },
)

export const CreativeRestrictionsSchema = t.Object(
  {
    creativeFormat: t.Optional(
      t.UnionEnum(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO'], {
        description: 'The format of the environment that the creatives will be displayed in.',
        default: undefined,
      }),
    ),
    creativeSpecifications: t.Optional(t.Array(CreativeSpecificationSchema)),
    skippableAdType: t.Optional(
      t.UnionEnum(
        ['SKIPPABLE_AD_TYPE_UNSPECIFIED', 'SKIPPABLE', 'INSTREAM_SELECT', 'NOT_SKIPPABLE'],
        {
          description: 'Skippable video ads allow viewers to skip ads after 5 seconds.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
  },
)

export const SizeSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the creative.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the creative',
      }),
    ),
  },
  {
    description:
      'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
  },
)

export const CreativeSizeSchema = t.Object(
  {
    allowedFormats: t.Optional(
      t.Array(t.UnionEnum(['UNKNOWN', 'AUDIO'], { default: undefined }), {
        description:
          'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
      }),
    ),
    companionSizes: t.Optional(
      t.Array(SizeSchema, {
        description:
          'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
      }),
    ),
    creativeSizeType: t.Optional(
      t.UnionEnum(
        ['CREATIVE_SIZE_TYPE_UNSPECIFIED', 'REGULAR', 'INTERSTITIAL', 'VIDEO', 'NATIVE'],
        { description: 'The creative size type.', default: undefined },
      ),
    ),
    nativeTemplate: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_NATIVE_TEMPLATE',
          'NATIVE_CONTENT_AD',
          'NATIVE_APP_INSTALL_AD',
          'NATIVE_VIDEO_CONTENT_AD',
          'NATIVE_VIDEO_APP_INSTALL_AD',
        ],
        {
          description:
            'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
          default: undefined,
        },
      ),
    ),
    size: t.Optional(SizeSchema),
    skippableAdType: t.Optional(
      t.UnionEnum(
        ['SKIPPABLE_AD_TYPE_UNSPECIFIED', 'GENERIC', 'INSTREAM_SELECT', 'NOT_SKIPPABLE'],
        {
          description:
            'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Specifies the size of the creative.' },
)

export const CreativeStatusRowSchema = t.Object(
  {
    bidCount: t.Optional(MetricValueSchema),
    creativeStatusId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
      }),
    ),
    rowDimensions: t.Optional(RowDimensionsSchema),
  },
  {
    description:
      'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
  },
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
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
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
        {
          description: 'The day of the week to target. If unspecified, applicable to all days.',
          default: undefined,
        },
      ),
    ),
    endTime: t.Optional(TimeOfDaySchema),
    startTime: t.Optional(TimeOfDaySchema),
  },
  {
    description:
      'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
  },
)

export const DayPartTargetingSchema = t.Object(
  {
    dayParts: t.Optional(
      t.Array(DayPartSchema, { description: 'A list of day part targeting criterion.' }),
    ),
    timeZoneType: t.Optional(
      t.UnionEnum(['TIME_ZONE_SOURCE_UNSPECIFIED', 'PUBLISHER', 'USER'], {
        description: 'The timezone to use for interpreting the day part targeting.',
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies the day part targeting criteria.' },
)

export const PrivateDataSchema = t.Object(
  {
    referenceId: t.Optional(
      t.String({
        description:
          'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      }),
    ),
  },
  { description: 'Buyers are allowed to store certain types of private data in a proposal/deal.' },
)

export const DealPauseStatusSchema = t.Object(
  {
    buyerPauseReason: t.Optional(
      t.String({ description: "The buyer's reason for pausing, if the buyer paused the deal." }),
    ),
    firstPausedBy: t.Optional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'The role of the person who first paused this deal.',
        default: undefined,
      }),
    ),
    hasBuyerPaused: t.Optional(
      t.Boolean({ description: 'True, if the buyer has paused the deal unilaterally.' }),
    ),
    hasSellerPaused: t.Optional(
      t.Boolean({ description: 'True, if the seller has paused the deal unilaterally.' }),
    ),
    sellerPauseReason: t.Optional(
      t.String({ description: "The seller's reason for pausing, if the seller paused the deal." }),
    ),
  },
  {
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
  },
)

export const DealServingMetadataSchema = t.Object(
  { dealPauseStatus: t.ReadonlyOptional(DealPauseStatusSchema) },
  { description: 'Message captures metadata about the serving status of a deal.' },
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
    pricingType: t.Optional(
      t.UnionEnum(['PRICING_TYPE_UNSPECIFIED', 'COST_PER_MILLE', 'COST_PER_DAY'], {
        description: 'The pricing type for the deal/product. (default: CPM)',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a price and a pricing type for a product / deal.' },
)

export const PricePerBuyerSchema = t.Object(
  {
    advertiserIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
      }),
    ),
    buyer: t.Optional(BuyerSchema),
    price: t.Optional(PriceSchema),
  },
  {
    description:
      'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
  },
)

export const GuaranteedFixedPriceTermsSchema = t.Object(
  {
    fixedPrices: t.Optional(
      t.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
    ),
    guaranteedImpressions: t.Optional(
      t.String({
        description:
          'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
      }),
    ),
    guaranteedLooks: t.Optional(
      t.String({
        description: 'Count of guaranteed looks. Required for deal, optional for product.',
      }),
    ),
    impressionCap: t.Optional(
      t.String({
        description:
          'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
      }),
    ),
    minimumDailyLooks: t.Optional(
      t.String({ description: 'Daily minimum looks for CPD deal types.' }),
    ),
    percentShareOfVoice: t.Optional(
      t.String({
        description:
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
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
  { description: 'Terms for Programmatic Guaranteed Deals.' },
)

export const NonGuaranteedAuctionTermsSchema = t.Object(
  {
    autoOptimizePrivateAuction: t.Optional(
      t.Boolean({
        description:
          'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
      }),
    ),
    reservePricesPerBuyer: t.Optional(
      t.Array(PricePerBuyerSchema, { description: 'Reserve price for the specified buyer.' }),
    ),
  },
  {
    description:
      'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
  },
)

export const NonGuaranteedFixedPriceTermsSchema = t.Object(
  {
    fixedPrices: t.Optional(
      t.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
    ),
  },
  { description: 'Terms for Preferred Deals.' },
)

export const DealTermsSchema = t.Object(
  {
    brandingType: t.Optional(
      t.UnionEnum(['BRANDING_TYPE_UNSPECIFIED', 'BRANDED', 'SEMI_TRANSPARENT'], {
        description: 'Visibility of the URL in bid requests. (default: BRANDED)',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Publisher provided description for the terms.' }),
    ),
    estimatedGrossSpend: t.Optional(PriceSchema),
    estimatedImpressionsPerDay: t.Optional(
      t.String({
        description:
          'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
      }),
    ),
    guaranteedFixedPriceTerms: t.Optional(GuaranteedFixedPriceTermsSchema),
    nonGuaranteedAuctionTerms: t.Optional(NonGuaranteedAuctionTermsSchema),
    nonGuaranteedFixedPriceTerms: t.Optional(NonGuaranteedFixedPriceTermsSchema),
    sellerTimeZone: t.Optional(
      t.String({
        description:
          'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
      }),
    ),
  },
  {
    description:
      'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
  },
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
    numTimeUnits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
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
  },
  { description: 'Frequency cap.' },
)

export const DeliveryControlSchema = t.Object(
  {
    creativeBlockingLevel: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CREATIVE_BLOCKING_LEVEL_UNSPECIFIED',
          'PUBLISHER_BLOCKING_RULES',
          'ADX_POLICY_BLOCKING_ONLY',
        ],
        {
          description: 'Output only. Specified the creative blocking levels to be applied.',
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
    frequencyCaps: t.ReadonlyOptional(
      t.Array(FrequencyCapSchema, {
        description: 'Output only. Specifies any frequency caps.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Message contains details about how the deals will be paced.' },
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
  {
    description:
      'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
  },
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
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
  },
)

export const MobileApplicationTargetingSchema = t.Object(
  { firstPartyTargeting: t.Optional(FirstPartyMobileApplicationTargetingSchema) },
  { description: 'Mobile application targeting settings.' },
)

export const UrlTargetingSchema = t.Object(
  {
    excludedUrls: t.Optional(
      t.Array(t.String(), { description: 'A list of URLs to be excluded.' }),
    ),
    targetedUrls: t.Optional(
      t.Array(t.String(), { description: 'A list of URLs to be included.' }),
    ),
  },
  {
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  },
)

export const PlacementTargetingSchema = t.Object(
  {
    mobileApplicationTargeting: t.Optional(MobileApplicationTargetingSchema),
    urlTargeting: t.Optional(UrlTargetingSchema),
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
            'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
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
            'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
        },
      ),
    ),
  },
  { description: 'Represents targeting information about video.' },
)

export const MarketplaceTargetingSchema = t.Object(
  {
    geoTargeting: t.Optional(CriteriaTargetingSchema),
    inventorySizeTargeting: t.Optional(InventorySizeTargetingSchema),
    placementTargeting: t.Optional(PlacementTargetingSchema),
    technologyTargeting: t.Optional(TechnologyTargetingSchema),
    videoTargeting: t.Optional(VideoTargetingSchema),
  },
  {
    description:
      'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  },
)

export const TargetingValueSchema = t.Object(
  {
    creativeSizeValue: t.Optional(CreativeSizeSchema),
    dayPartTargetingValue: t.Optional(DayPartTargetingSchema),
    longValue: t.Optional(t.String({ description: 'The long value to include/exclude.' })),
    stringValue: t.Optional(t.String({ description: 'The string value to include/exclude.' })),
  },
  { description: 'A polymorphic targeting value used as part of Shared Targeting.' },
)

export const TargetingCriteriaSchema = t.Object(
  {
    exclusions: t.Optional(
      t.Array(TargetingValueSchema, {
        description: "The list of values to exclude from targeting. Each value is AND'd together.",
      }),
    ),
    inclusions: t.Optional(
      t.Array(TargetingValueSchema, {
        description:
          "The list of value to include as part of the targeting. Each value is OR'd together.",
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
      }),
    ),
  },
  {
    description:
      'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
  },
)

export const DealSchema = t.Object(
  {
    availableEndTime: t.Optional(
      t.String({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
      }),
    ),
    availableStartTime: t.Optional(
      t.String({
        description:
          'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      }),
    ),
    buyerPrivateData: t.Optional(PrivateDataSchema),
    createProductId: t.Optional(
      t.String({
        description:
          'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    createProductRevision: t.Optional(
      t.String({
        description:
          'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time of the deal creation.', readOnly: true }),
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
    creativeRestrictions: t.ReadonlyOptional(CreativeRestrictionsSchema),
    creativeSafeFrameCompatibility: t.ReadonlyOptional(
      t.UnionEnum(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'], {
        description: 'Output only. Specifies whether the creative is safeFrame compatible.',
        readOnly: true,
        default: undefined,
      }),
    ),
    dealId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A unique deal ID for the deal (server-assigned).',
        readOnly: true,
      }),
    ),
    dealServingMetadata: t.ReadonlyOptional(DealServingMetadataSchema),
    dealTerms: t.Optional(DealTermsSchema),
    deliveryControl: t.Optional(DeliveryControlSchema),
    description: t.Optional(t.String({ description: 'Description for the deal terms.' })),
    displayName: t.Optional(t.String({ description: 'The name of the deal.' })),
    externalDealId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
        readOnly: true,
      }),
    ),
    isSetupComplete: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. True, if the buyside inventory setup is complete for this deal.',
        readOnly: true,
      }),
    ),
    programmaticCreativeSource: t.ReadonlyOptional(
      t.UnionEnum(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER'], {
        description:
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
        readOnly: true,
        default: undefined,
      }),
    ),
    proposalId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. ID of the proposal that this deal is part of.',
        readOnly: true,
      }),
    ),
    sellerContacts: t.ReadonlyOptional(
      t.Array(ContactInformationSchema, {
        description: 'Output only. Seller contact information for the deal.',
        readOnly: true,
      }),
    ),
    syndicationProduct: t.Optional(
      t.UnionEnum(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES'], {
        description:
          'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        default: undefined,
      }),
    ),
    targeting: t.ReadonlyOptional(MarketplaceTargetingSchema),
    targetingCriterion: t.Optional(
      t.Array(TargetingCriteriaSchema, {
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      }),
    ),
    webPropertyCode: t.Optional(
      t.String({
        description: 'The web property code for the seller copied over from the product.',
      }),
    ),
  },
  {
    description:
      'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const RealtimeTimeRangeSchema = t.Object(
  {
    startTimestamp: t.Optional(
      t.String({ description: 'The start timestamp of the real-time RTB metrics aggregation.' }),
    ),
  },
  {
    description:
      'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
  },
)

export const RelativeDateRangeSchema = t.Object(
  {
    durationDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
      }),
    ),
    offsetDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
      }),
    ),
  },
  {
    description:
      'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
  },
)

export const FilterSetSchema = t.Object(
  {
    absoluteDateRange: t.Optional(AbsoluteDateRangeSchema),
    breakdownDimensions: t.Optional(
      t.Array(
        t.UnionEnum(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER'], {
          default: undefined,
        }),
        {
          description:
            'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
        },
      ),
    ),
    creativeId: t.Optional(
      t.String({
        description:
          'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      }),
    ),
    dealId: t.Optional(
      t.String({
        description:
          'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      }),
    ),
    environment: t.Optional(
      t.UnionEnum(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP'], {
        description: 'The environment on which to filter; optional.',
        default: undefined,
      }),
    ),
    format: t.Optional(
      t.UnionEnum(
        [
          'FORMAT_UNSPECIFIED',
          'NATIVE_DISPLAY',
          'NATIVE_VIDEO',
          'NON_NATIVE_DISPLAY',
          'NON_NATIVE_VIDEO',
        ],
        {
          description: 'Creative format bidded on or allowed to bid on, can be empty.',
          default: undefined,
        },
      ),
    ),
    formats: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FORMAT_UNSPECIFIED',
            'NATIVE_DISPLAY',
            'NATIVE_VIDEO',
            'NON_NATIVE_DISPLAY',
            'NON_NATIVE_VIDEO',
          ],
          { default: undefined },
        ),
        {
          description:
            'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
      }),
    ),
    platforms: t.Optional(
      t.Array(
        t.UnionEnum(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE'], {
          default: undefined,
        }),
        {
          description:
            'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
        },
      ),
    ),
    publisherIdentifiers: t.Optional(
      t.Array(t.String(), {
        description:
          'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
      }),
    ),
    realtimeTimeRange: t.Optional(RealtimeTimeRangeSchema),
    relativeDateRange: t.Optional(RelativeDateRangeSchema),
    sellerNetworkIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
      }),
    ),
    timeSeriesGranularity: t.Optional(
      t.UnionEnum(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY'], {
        description:
          'The granularity of time intervals if a time series breakdown is preferred; optional.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
  },
)

export const FilteredBidCreativeRowSchema = t.Object(
  {
    bidCount: t.Optional(MetricValueSchema),
    creativeId: t.Optional(t.String({ description: 'The ID of the creative.' })),
    rowDimensions: t.Optional(RowDimensionsSchema),
  },
  {
    description:
      'The number of filtered bids with the specified dimension values that have the specified creative.',
  },
)

export const FilteredBidDetailRowSchema = t.Object(
  {
    bidCount: t.Optional(MetricValueSchema),
    detail: t.Optional(
      t.String({
        description:
          'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      }),
    ),
    detailId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      }),
    ),
    rowDimensions: t.Optional(RowDimensionsSchema),
  },
  {
    description:
      'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
  },
)

export const ImpressionMetricsRowSchema = t.Object(
  {
    availableImpressions: t.Optional(MetricValueSchema),
    bidRequests: t.Optional(MetricValueSchema),
    inventoryMatches: t.Optional(MetricValueSchema),
    responsesWithBids: t.Optional(MetricValueSchema),
    rowDimensions: t.Optional(RowDimensionsSchema),
    successfulResponses: t.Optional(MetricValueSchema),
  },
  {
    description:
      'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
  },
)

export const ListBidMetricsResponseSchema = t.Object(
  {
    bidMetricsRows: t.Optional(
      t.Array(BidMetricsRowSchema, {
        description: 'List of rows, each containing a set of bid metrics.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for listing the metrics that are measured in number of bids.' },
)

export const ListBidResponseErrorsResponseSchema = t.Object(
  {
    calloutStatusRows: t.Optional(
      t.Array(CalloutStatusRowSchema, {
        description: 'List of rows, with counts of bid responses aggregated by callout status.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all reasons that bid responses resulted in an error.',
  },
)

export const ListBidResponsesWithoutBidsResponseSchema = t.Object(
  {
    bidResponseWithoutBidsStatusRows: t.Optional(
      t.Array(BidResponseWithoutBidsStatusRowSchema, {
        description:
          'List of rows, with counts of bid responses without bids aggregated by status.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
  },
)

export const ListClientUserInvitationsResponseSchema = t.Object({
  invitations: t.Optional(
    t.Array(ClientUserInvitationSchema, { description: 'The returned list of client users.' }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    }),
  ),
})

export const ListClientUsersResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    }),
  ),
  users: t.Optional(
    t.Array(ClientUserSchema, { description: 'The returned list of client users.' }),
  ),
})

export const ListClientsResponseSchema = t.Object({
  clients: t.Optional(t.Array(ClientSchema, { description: 'The returned list of clients.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
    }),
  ),
})

export const ListCreativeStatusBreakdownByCreativeResponseSchema = t.Object(
  {
    filteredBidCreativeRows: t.Optional(
      t.Array(FilteredBidCreativeRowSchema, {
        description:
          'List of rows, with counts of bids with a given creative status aggregated by creative.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all creatives associated with a given filtered bid reason.',
  },
)

export const ListCreativeStatusBreakdownByDetailResponseSchema = t.Object(
  {
    detailType: t.Optional(
      t.UnionEnum(
        [
          'DETAIL_TYPE_UNSPECIFIED',
          'CREATIVE_ATTRIBUTE',
          'VENDOR',
          'SENSITIVE_CATEGORY',
          'PRODUCT_CATEGORY',
          'DISAPPROVAL_REASON',
          'POLICY_TOPIC',
          'ATP_VENDOR',
          'VENDOR_DOMAIN',
          'GVL_ID',
        ],
        { description: 'The type of detail that the detail IDs represent.', default: undefined },
      ),
    ),
    filteredBidDetailRows: t.Optional(
      t.Array(FilteredBidDetailRowSchema, {
        description:
          'List of rows, with counts of bids with a given creative status aggregated by detail.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all details associated with a given filtered bid reason.',
  },
)

export const ListCreativesResponseSchema = t.Object(
  {
    creatives: t.Optional(t.Array(CreativeSchema, { description: 'The list of creatives.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'A response for listing creatives.' },
)

export const ListDealAssociationsResponseSchema = t.Object(
  {
    associations: t.Optional(
      t.Array(CreativeDealAssociationSchema, { description: 'The list of associations.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
      }),
    ),
  },
  { description: 'A response for listing creative and deal associations' },
)

export const ListFilterSetsResponseSchema = t.Object(
  {
    filterSets: t.Optional(
      t.Array(FilterSetSchema, { description: 'The filter sets belonging to the buyer.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for listing filter sets.' },
)

export const ListFilteredBidRequestsResponseSchema = t.Object(
  {
    calloutStatusRows: t.Optional(
      t.Array(CalloutStatusRowSchema, {
        description:
          'List of rows, with counts of filtered bid requests aggregated by callout status.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
  },
)

export const ListFilteredBidsResponseSchema = t.Object(
  {
    creativeStatusRows: t.Optional(
      t.Array(CreativeStatusRowSchema, {
        description:
          'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all reasons that bids were filtered from the auction.',
  },
)

export const ListImpressionMetricsResponseSchema = t.Object(
  {
    impressionMetricsRows: t.Optional(
      t.Array(ImpressionMetricsRowSchema, {
        description: 'List of rows, each containing a set of impression metrics.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    description:
      'Response message for listing the metrics that are measured in number of impressions.',
  },
)

export const ListLosingBidsResponseSchema = t.Object(
  {
    creativeStatusRows: t.Optional(
      t.Array(CreativeStatusRowSchema, {
        description:
          'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for listing all reasons that bids lost in the auction.' },
)

export const NonBillableWinningBidStatusRowSchema = t.Object(
  {
    bidCount: t.Optional(MetricValueSchema),
    rowDimensions: t.Optional(RowDimensionsSchema),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'AD_NOT_RENDERED',
          'INVALID_IMPRESSION',
          'FATAL_VAST_ERROR',
          'LOST_IN_MEDIATION',
        ],
        {
          description: 'The status specifying why the winning bids were not billed.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
  },
)

export const ListNonBillableWinningBidsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
      }),
    ),
    nonBillableWinningBidStatusRows: t.Optional(
      t.Array(NonBillableWinningBidStatusRowSchema, {
        description: 'List of rows, with counts of bids not billed aggregated by reason.',
      }),
    ),
  },
  {
    description:
      'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
  },
)

export const SellerSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
      }),
    ),
    subAccountId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Ad manager network code for the seller.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
  },
)

export const ProductSchema = t.Object(
  {
    availableEndTime: t.Optional(
      t.String({
        description:
          'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
      }),
    ),
    availableStartTime: t.Optional(
      t.String({
        description:
          'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Creation time.' })),
    creatorContacts: t.Optional(
      t.Array(ContactInformationSchema, {
        description: 'Optional contact information for the creator of this product.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The display name for this product as set by the seller.' }),
    ),
    hasCreatorSignedOff: t.Optional(
      t.Boolean({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      }),
    ),
    productId: t.Optional(t.String({ description: 'The unique ID for the product.' })),
    productRevision: t.Optional(
      t.String({
        description: 'The revision number of the product (auto-assigned by Marketplace).',
      }),
    ),
    publisherProfileId: t.Optional(
      t.String({
        description:
          'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
      }),
    ),
    seller: t.Optional(SellerSchema),
    syndicationProduct: t.Optional(
      t.UnionEnum(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES'], {
        description: 'The syndication product associated with the deal.',
        default: undefined,
      }),
    ),
    targetingCriterion: t.Optional(
      t.Array(TargetingCriteriaSchema, {
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
      }),
    ),
    terms: t.Optional(DealTermsSchema),
    updateTime: t.Optional(t.String({ description: 'Time of last update.' })),
    webPropertyCode: t.Optional(
      t.String({
        description:
          'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
      }),
    ),
  },
  {
    description:
      'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
  },
)

export const ListProductsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'List pagination support.' })),
    products: t.Optional(
      t.Array(ProductSchema, {
        description: 'The list of matching products at their head revision number.',
      }),
    ),
  },
  { description: 'Response message for listing products visible to the buyer.' },
)

export const ProposalSchema = t.Object(
  {
    billedBuyer: t.ReadonlyOptional(BuyerSchema),
    buyer: t.Optional(BuyerSchema),
    buyerContacts: t.Optional(
      t.Array(ContactInformationSchema, { description: 'Contact information for the buyer.' }),
    ),
    buyerPrivateData: t.Optional(PrivateDataSchema),
    deals: t.Optional(
      t.Array(DealSchema, {
        description:
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The name for the proposal.' })),
    isRenegotiating: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. True if the proposal is being renegotiated.',
        readOnly: true,
      }),
    ),
    isSetupComplete: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True, if the buyside inventory setup is complete for this proposal.',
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
    notes: t.ReadonlyOptional(
      t.Array(NoteSchema, {
        description: 'Output only. The notes associated with this proposal.',
        readOnly: true,
      }),
    ),
    originatorRole: t.ReadonlyOptional(
      t.UnionEnum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'], {
        description: 'Output only. Indicates whether the buyer/seller created the proposal.',
        readOnly: true,
        default: undefined,
      }),
    ),
    privateAuctionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Private auction ID if this proposal is a private auction proposal.',
        readOnly: true,
      }),
    ),
    proposalId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique ID of the proposal.', readOnly: true }),
    ),
    proposalRevision: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    proposalState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PROPOSAL_STATE_UNSPECIFIED',
          'PROPOSED',
          'BUYER_ACCEPTED',
          'SELLER_ACCEPTED',
          'CANCELED',
          'FINALIZED',
        ],
        {
          description: 'Output only. The current state of the proposal.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    seller: t.Optional(SellerSchema),
    sellerContacts: t.ReadonlyOptional(
      t.Array(ContactInformationSchema, {
        description: 'Output only. Contact information for the seller.',
        readOnly: true,
      }),
    ),
    termsAndConditions: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The terms and conditions set by the publisher for this proposal.',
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
      "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
          'AMAZON_FIRETV',
          'PLAYSTATION',
          'XBOX',
          'SAMSUNG_TV',
          'AMAZON',
          'OPPO',
          'SAMSUNG',
          'VIVO',
          'XIAOMI',
        ],
        { description: 'The app store the app belongs to.', default: undefined },
      ),
    ),
    externalAppId: t.Optional(
      t.String({ description: 'The external ID for the app from its app store.' }),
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
    buyerPitchStatement: t.Optional(
      t.String({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      }),
    ),
    directDealsContact: t.Optional(
      t.String({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Name of the publisher profile.' })),
    domains: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
      }),
    ),
    googlePlusUrl: t.Optional(t.String({ description: "URL to publisher's Google+ page." })),
    isParent: t.Optional(
      t.Boolean({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
    overview: t.Optional(t.String({ description: 'Overview of the publisher.' })),
    programmaticDealsContact: t.Optional(
      t.String({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    publisherProfileId: t.Optional(t.String({ description: 'Unique ID for publisher profile.' })),
    rateCardInfoUrl: t.Optional(t.String({ description: 'URL to a publisher rate card.' })),
    samplePageUrl: t.Optional(t.String({ description: 'URL to a sample content page.' })),
    seller: t.Optional(SellerSchema),
    topHeadlines: t.Optional(
      t.Array(t.String(), {
        description:
          'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
      }),
    ),
  },
  {
    description:
      'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
  },
)

export const ListPublisherProfilesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'List pagination support' })),
    publisherProfiles: t.Optional(
      t.Array(PublisherProfileSchema, { description: 'The list of matching publisher profiles.' }),
    ),
  },
  { description: 'Response message for profiles visible to the buyer.' },
)

export const PauseProposalDealsRequestSchema = t.Object(
  {
    externalDealIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      }),
    ),
  },
  { description: 'Request message to pause serving for finalized deals.' },
)

export const PauseProposalRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        description:
          "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      }),
    ),
  },
  { description: 'Request message to pause serving for an already-finalized proposal.' },
)

export const RemoveDealAssociationRequestSchema = t.Object(
  { association: t.Optional(CreativeDealAssociationSchema) },
  { description: 'A request for removing the association between a deal and a creative.' },
)

export const ResumeProposalDealsRequestSchema = t.Object(
  {
    externalDealIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
      }),
    ),
  },
  { description: 'Request message to resume (unpause) serving for already-finalized deals.' },
)

export const ResumeProposalRequestSchema = t.Object(
  {},
  { description: 'Request message to resume (unpause) serving for an already-finalized proposal.' },
)

export const StopWatchingCreativeRequestSchema = t.Object(
  {},
  { description: 'A request for stopping notifications for changes to creative Status.' },
)

export const WatchCreativeRequestSchema = t.Object(
  {
    topic: t.Optional(
      t.String({
        description:
          'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
      }),
    ),
  },
  { description: 'A request for watching changes to creative Status.' },
)
