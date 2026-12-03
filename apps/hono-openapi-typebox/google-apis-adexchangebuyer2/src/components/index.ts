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

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const AbsoluteDateRangeSchema = Type.Object(
  { endDate: Type.Optional(DateSchema), startDate: Type.Optional(DateSchema) },
  {
    ref: 'AbsoluteDateRange',
    description:
      'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
  },
)

export type AbsoluteDateRange = Static<typeof AbsoluteDateRangeSchema>

export const AcceptProposalRequestSchema = Type.Object(
  {
    proposalRevision: Type.Optional(
      Type.String({ description: 'The last known client revision number of the proposal.' }),
    ),
  },
  { ref: 'AcceptProposalRequest', description: 'Request to accept a proposal.' },
)

export type AcceptProposalRequest = Static<typeof AcceptProposalRequestSchema>

export const AdSizeSchema = Type.Object(
  {
    height: Type.Optional(
      Type.String({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      }),
    ),
    sizeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SIZE_TYPE_UNSPECIFIED'),
          Type.Literal('PIXEL'),
          Type.Literal('INTERSTITIAL'),
          Type.Literal('NATIVE'),
          Type.Literal('FLUID'),
        ],
        { description: 'The size type of the ad slot.' },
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

export const AdTechnologyProvidersSchema = Type.Object(
  {
    detectedProviderIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
      }),
    ),
    hasUnidentifiedProvider: Type.Optional(
      Type.Boolean({
        description:
          'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
      }),
    ),
  },
  { ref: 'AdTechnologyProviders', description: 'Detected ad technology provider information.' },
)

export type AdTechnologyProviders = Static<typeof AdTechnologyProvidersSchema>

export const CreativeDealAssociationSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'The account the creative belongs to.' })),
    creativeId: Type.Optional(
      Type.String({ description: 'The ID of the creative associated with the deal.' }),
    ),
    dealsId: Type.Optional(
      Type.String({ description: 'The externalDealId for the deal associated with the creative.' }),
    ),
  },
  { ref: 'CreativeDealAssociation', description: 'The association between a creative and a deal.' },
)

export type CreativeDealAssociation = Static<typeof CreativeDealAssociationSchema>

export const AddDealAssociationRequestSchema = Type.Object(
  { association: Type.Optional(CreativeDealAssociationSchema) },
  {
    ref: 'AddDealAssociationRequest',
    description: 'A request for associating a deal and a creative.',
  },
)

export type AddDealAssociationRequest = Static<typeof AddDealAssociationRequestSchema>

export const NoteSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when this note was created.',
        readOnly: true,
      }),
    ),
    creatorRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        {
          description: 'Output only. The role of the person (buyer/seller) creating the note.',
          readOnly: true,
        },
      ),
    ),
    note: Type.Optional(
      Type.String({
        description:
          'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    noteId: Type.Optional(
      Type.String({ description: 'Output only. The unique ID for the note.', readOnly: true }),
    ),
    proposalRevision: Type.Optional(
      Type.String({
        description: 'Output only. The revision number of the proposal when the note is created.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Note', description: 'A proposal may be associated to several notes.' },
)

export type Note = Static<typeof NoteSchema>

export const AddNoteRequestSchema = Type.Object(
  { note: Type.Optional(NoteSchema) },
  { ref: 'AddNoteRequest', description: 'Request message for adding a note to a given proposal.' },
)

export type AddNoteRequest = Static<typeof AddNoteRequestSchema>

export const AppContextSchema = Type.Object(
  {
    appTypes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('NATIVE'), Type.Literal('WEB')]), {
        description: 'The app types this restriction applies to.',
      }),
    ),
  },
  {
    ref: 'AppContext',
    description: 'Output only. The app type the restriction applies to for mobile device.',
  },
)

export type AppContext = Static<typeof AppContextSchema>

export const AuctionContextSchema = Type.Object(
  {
    auctionTypes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('OPEN_AUCTION'), Type.Literal('DIRECT_DEALS')]), {
        description: 'The auction types this restriction applies to.',
      }),
    ),
  },
  {
    ref: 'AuctionContext',
    description: 'Output only. The auction type the restriction applies to.',
  },
)

export type AuctionContext = Static<typeof AuctionContextSchema>

export const MetricValueSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'The expected value of the metric.' })),
    variance: Type.Optional(
      Type.String({
        description:
          'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
      }),
    ),
  },
  {
    ref: 'MetricValue',
    description:
      'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
  },
)

export type MetricValue = Static<typeof MetricValueSchema>

export const TimeIntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The timestamp marking the end of the range (exclusive) for which data is included.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'The timestamp marking the start of the range (inclusive) for which data is included.',
      }),
    ),
  },
  { ref: 'TimeInterval', description: 'An interval of time, with an absolute start and end.' },
)

export type TimeInterval = Static<typeof TimeIntervalSchema>

export const RowDimensionsSchema = Type.Object(
  {
    publisherIdentifier: Type.Optional(
      Type.String({
        description:
          'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
      }),
    ),
    timeInterval: Type.Optional(TimeIntervalSchema),
  },
  {
    ref: 'RowDimensions',
    description:
      'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
  },
)

export type RowDimensions = Static<typeof RowDimensionsSchema>

export const BidMetricsRowSchema = Type.Object(
  {
    bids: Type.Optional(MetricValueSchema),
    bidsInAuction: Type.Optional(MetricValueSchema),
    billedImpressions: Type.Optional(MetricValueSchema),
    impressionsWon: Type.Optional(MetricValueSchema),
    measurableImpressions: Type.Optional(MetricValueSchema),
    reachedQueries: Type.Optional(MetricValueSchema),
    rowDimensions: Type.Optional(RowDimensionsSchema),
    viewableImpressions: Type.Optional(MetricValueSchema),
  },
  {
    ref: 'BidMetricsRow',
    description:
      'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
  },
)

export type BidMetricsRow = Static<typeof BidMetricsRowSchema>

export const BidResponseWithoutBidsStatusRowSchema = Type.Object(
  {
    impressionCount: Type.Optional(MetricValueSchema),
    rowDimensions: Type.Optional(RowDimensionsSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('RESPONSES_WITHOUT_BIDS'),
          Type.Literal('RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT'),
          Type.Literal('RESPONSES_WITHOUT_BIDS_FOR_DEAL'),
        ],
        {
          description:
            'The status specifying why the bid responses were considered to have no applicable bids.',
        },
      ),
    ),
  },
  {
    ref: 'BidResponseWithoutBidsStatusRow',
    description:
      'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
  },
)

export type BidResponseWithoutBidsStatusRow = Static<typeof BidResponseWithoutBidsStatusRowSchema>

export const BuyerSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Authorized Buyers account ID of the buyer.' }),
    ),
  },
  {
    ref: 'Buyer',
    description:
      'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
  },
)

export type Buyer = Static<typeof BuyerSchema>

export const CalloutStatusRowSchema = Type.Object(
  {
    calloutStatusId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
      }),
    ),
    impressionCount: Type.Optional(MetricValueSchema),
    rowDimensions: Type.Optional(RowDimensionsSchema),
  },
  {
    ref: 'CalloutStatusRow',
    description:
      'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
  },
)

export type CalloutStatusRow = Static<typeof CalloutStatusRowSchema>

export const CancelNegotiationRequestSchema = Type.Object(
  {},
  { ref: 'CancelNegotiationRequest', description: 'Request to cancel an ongoing negotiation.' },
)

export type CancelNegotiationRequest = Static<typeof CancelNegotiationRequestSchema>

export const ClientSchema = Type.Object(
  {
    clientAccountId: Type.Optional(
      Type.String({
        description:
          'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
      }),
    ),
    clientName: Type.Optional(
      Type.String({
        description:
          'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
      }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
      }),
    ),
    entityName: Type.Optional(
      Type.String({
        description:
          'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
      }),
    ),
    entityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTITY_TYPE_UNSPECIFIED'),
          Type.Literal('ADVERTISER'),
          Type.Literal('BRAND'),
          Type.Literal('AGENCY'),
          Type.Literal('ENTITY_TYPE_UNCLASSIFIED'),
        ],
        {
          description:
            'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
        },
      ),
    ),
    partnerClientId: Type.Optional(
      Type.String({
        description:
          'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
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
            'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
        },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLIENT_STATUS_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ACTIVE'),
        ],
        { description: 'The status of the client buyer.' },
      ),
    ),
    visibleToSeller: Type.Optional(
      Type.Boolean({ description: 'Whether the client buyer will be visible to sellers.' }),
    ),
  },
  {
    ref: 'Client',
    description:
      'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
  },
)

export type Client = Static<typeof ClientSchema>

export const ClientUserSchema = Type.Object(
  {
    clientAccountId: Type.Optional(
      Type.String({
        description:
          'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "User's email address. The value of this field is ignored in an update operation.",
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_STATUS_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DISABLED'),
        ],
        { description: 'The status of the client user.' },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
      }),
    ),
  },
  {
    ref: 'ClientUser',
    description:
      'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
  },
)

export type ClientUser = Static<typeof ClientUserSchema>

export const ClientUserInvitationSchema = Type.Object(
  {
    clientAccountId: Type.Optional(
      Type.String({
        description:
          'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
      }),
    ),
    invitationId: Type.Optional(
      Type.String({
        description:
          'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
      }),
    ),
  },
  {
    ref: 'ClientUserInvitation',
    description:
      'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
  },
)

export type ClientUserInvitation = Static<typeof ClientUserInvitationSchema>

export const CompleteSetupRequestSchema = Type.Object(
  {},
  {
    ref: 'CompleteSetupRequest',
    description: "Request message for indicating that the proposal's setup step is complete.",
  },
)

export type CompleteSetupRequest = Static<typeof CompleteSetupRequestSchema>

export const ContactInformationSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Email address for the contact.' })),
    name: Type.Optional(Type.String({ description: 'The name of the contact.' })),
  },
  {
    ref: 'ContactInformation',
    description: 'Contains information on how a buyer or seller can be reached.',
  },
)

export type ContactInformation = Static<typeof ContactInformationSchema>

export const LocationContextSchema = Type.Object(
  {
    geoCriteriaIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
      }),
    ),
  },
  {
    ref: 'LocationContext',
    description: 'Output only. The Geo criteria the restriction applies to.',
  },
)

export type LocationContext = Static<typeof LocationContextSchema>

export const PlatformContextSchema = Type.Object(
  {
    platforms: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('DESKTOP'), Type.Literal('ANDROID'), Type.Literal('IOS')]),
        { description: 'The platforms this restriction applies to.' },
      ),
    ),
  },
  {
    ref: 'PlatformContext',
    description: 'Output only. The type of platform the restriction applies to.',
  },
)

export type PlatformContext = Static<typeof PlatformContextSchema>

export const SecurityContextSchema = Type.Object(
  {
    securities: Type.Optional(
      Type.Array(Type.Union([Type.Literal('INSECURE'), Type.Literal('SSL')]), {
        description: 'The security types in this context.',
      }),
    ),
  },
  { ref: 'SecurityContext', description: 'Output only. A security context.' },
)

export type SecurityContext = Static<typeof SecurityContextSchema>

export const ServingContextSchema = Type.Object(
  {
    all: Type.Optional(Type.Literal('SIMPLE_CONTEXT', { description: 'Matches all contexts.' })),
    appType: Type.Optional(AppContextSchema),
    auctionType: Type.Optional(AuctionContextSchema),
    location: Type.Optional(LocationContextSchema),
    platform: Type.Optional(PlatformContextSchema),
    securityType: Type.Optional(SecurityContextSchema),
  },
  { ref: 'ServingContext', description: 'The serving context for this restriction.' },
)

export type ServingContext = Static<typeof ServingContextSchema>

export const CorrectionSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Array(ServingContextSchema, { description: 'The contexts for the correction.' }),
    ),
    details: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional details about what was corrected.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CORRECTION_TYPE_UNSPECIFIED'),
          Type.Literal('VENDOR_IDS_ADDED'),
          Type.Literal('SSL_ATTRIBUTE_REMOVED'),
          Type.Literal('FLASH_FREE_ATTRIBUTE_REMOVED'),
          Type.Literal('FLASH_FREE_ATTRIBUTE_ADDED'),
          Type.Literal('REQUIRED_ATTRIBUTE_ADDED'),
          Type.Literal('REQUIRED_VENDOR_ADDED'),
          Type.Literal('SSL_ATTRIBUTE_ADDED'),
          Type.Literal('IN_BANNER_VIDEO_ATTRIBUTE_ADDED'),
          Type.Literal('MRAID_ATTRIBUTE_ADDED'),
          Type.Literal('FLASH_ATTRIBUTE_REMOVED'),
          Type.Literal('VIDEO_IN_SNIPPET_ATTRIBUTE_ADDED'),
        ],
        { description: 'The type of correction that was applied to the creative.' },
      ),
    ),
  },
  {
    ref: 'Correction',
    description: 'Output only. Shows any corrections that were applied to this creative.',
  },
)

export type Correction = Static<typeof CorrectionSchema>

export const HtmlContentSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({ description: 'The height of the HTML snippet in pixels.' }),
    ),
    snippet: Type.Optional(
      Type.String({
        description: 'The HTML snippet that displays the ad when inserted in the web page.',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width of the HTML snippet in pixels.' })),
  },
  { ref: 'HtmlContent', description: 'HTML content for a creative.' },
)

export type HtmlContent = Static<typeof HtmlContentSchema>

export const ImageSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'Image height in pixels.' })),
    url: Type.Optional(Type.String({ description: 'The URL of the image.' })),
    width: Type.Optional(Type.Integer({ description: 'Image width in pixels.' })),
  },
  {
    ref: 'Image',
    description:
      'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
  },
)

export type Image = Static<typeof ImageSchema>

export const NativeContentSchema = Type.Object(
  {
    advertiserName: Type.Optional(
      Type.String({
        description: 'The name of the advertiser or sponsor, to be displayed in the ad creative.',
      }),
    ),
    appIcon: Type.Optional(ImageSchema),
    body: Type.Optional(Type.String({ description: 'A long description of the ad.' })),
    callToAction: Type.Optional(
      Type.String({ description: 'A label for the button that the user is supposed to click.' }),
    ),
    clickLinkUrl: Type.Optional(
      Type.String({
        description: 'The URL that the browser/SDK will load when the user clicks the ad.',
      }),
    ),
    clickTrackingUrl: Type.Optional(
      Type.String({ description: 'The URL to use for click tracking.' }),
    ),
    headline: Type.Optional(Type.String({ description: 'A short title for the ad.' })),
    image: Type.Optional(ImageSchema),
    logo: Type.Optional(ImageSchema),
    priceDisplayText: Type.Optional(
      Type.String({ description: 'The price of the promoted app including currency info.' }),
    ),
    starRating: Type.Optional(
      Type.Number({ description: 'The app rating in the app store. Must be in the range [0-5].' }),
    ),
    storeUrl: Type.Optional(
      Type.String({
        description: 'The URL to the app store to purchase/download the promoted app.',
      }),
    ),
    videoUrl: Type.Optional(Type.String({ description: 'The URL to fetch a native video ad.' })),
  },
  { ref: 'NativeContent', description: 'Native content for a creative.' },
)

export type NativeContent = Static<typeof NativeContentSchema>

export const DisapprovalSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Additional details about the reason for disapproval.',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('LENGTH_OF_IMAGE_ANIMATION'),
          Type.Literal('BROKEN_URL'),
          Type.Literal('MEDIA_NOT_FUNCTIONAL'),
          Type.Literal('INVALID_FOURTH_PARTY_CALL'),
          Type.Literal('INCORRECT_REMARKETING_DECLARATION'),
          Type.Literal('LANDING_PAGE_ERROR'),
          Type.Literal('AD_SIZE_DOES_NOT_MATCH_AD_SLOT'),
          Type.Literal('NO_BORDER'),
          Type.Literal('FOURTH_PARTY_BROWSER_COOKIES'),
          Type.Literal('LSO_OBJECTS'),
          Type.Literal('BLANK_CREATIVE'),
          Type.Literal('DESTINATION_URLS_UNDECLARED'),
          Type.Literal('PROBLEM_WITH_CLICK_MACRO'),
          Type.Literal('INCORRECT_AD_TECHNOLOGY_DECLARATION'),
          Type.Literal('INCORRECT_DESTINATION_URL_DECLARATION'),
          Type.Literal('EXPANDABLE_INCORRECT_DIRECTION'),
          Type.Literal('EXPANDABLE_DIRECTION_NOT_SUPPORTED'),
          Type.Literal('EXPANDABLE_INVALID_VENDOR'),
          Type.Literal('EXPANDABLE_FUNCTIONALITY'),
          Type.Literal('VIDEO_INVALID_VENDOR'),
          Type.Literal('VIDEO_UNSUPPORTED_LENGTH'),
          Type.Literal('VIDEO_UNSUPPORTED_FORMAT'),
          Type.Literal('VIDEO_FUNCTIONALITY'),
          Type.Literal('LANDING_PAGE_DISABLED'),
          Type.Literal('MALWARE_SUSPECTED'),
          Type.Literal('ADULT_IMAGE_OR_VIDEO'),
          Type.Literal('INACCURATE_AD_TEXT'),
          Type.Literal('COUNTERFEIT_DESIGNER_GOODS'),
          Type.Literal('POP_UP'),
          Type.Literal('INVALID_RTB_PROTOCOL_USAGE'),
          Type.Literal('RAW_IP_ADDRESS_IN_SNIPPET'),
          Type.Literal('UNACCEPTABLE_CONTENT_SOFTWARE'),
          Type.Literal('UNAUTHORIZED_COOKIE_ON_GOOGLE_DOMAIN'),
          Type.Literal('UNDECLARED_FLASH_OBJECTS'),
          Type.Literal('INVALID_SSL_DECLARATION'),
          Type.Literal('DIRECT_DOWNLOAD_IN_AD'),
          Type.Literal('MAXIMUM_DOWNLOAD_SIZE_EXCEEDED'),
          Type.Literal('DESTINATION_URL_SITE_NOT_CRAWLABLE'),
          Type.Literal('BAD_URL_LEGAL_DISAPPROVAL'),
          Type.Literal('PHARMA_GAMBLING_ALCOHOL_NOT_ALLOWED'),
          Type.Literal('DYNAMIC_DNS_AT_DESTINATION_URL'),
          Type.Literal('POOR_IMAGE_OR_VIDEO_QUALITY'),
          Type.Literal('UNACCEPTABLE_IMAGE_CONTENT'),
          Type.Literal('INCORRECT_IMAGE_LAYOUT'),
          Type.Literal('IRRELEVANT_IMAGE_OR_VIDEO'),
          Type.Literal('DESTINATION_SITE_DOES_NOT_ALLOW_GOING_BACK'),
          Type.Literal('MISLEADING_CLAIMS_IN_AD'),
          Type.Literal('RESTRICTED_PRODUCTS'),
          Type.Literal('UNACCEPTABLE_CONTENT'),
          Type.Literal('AUTOMATED_AD_CLICKING'),
          Type.Literal('INVALID_URL_PROTOCOL'),
          Type.Literal('UNDECLARED_RESTRICTED_CONTENT'),
          Type.Literal('INVALID_REMARKETING_LIST_USAGE'),
          Type.Literal('DESTINATION_SITE_NOT_CRAWLABLE_ROBOTS_TXT'),
          Type.Literal('CLICK_TO_DOWNLOAD_NOT_AN_APP'),
          Type.Literal('INACCURATE_REVIEW_EXTENSION'),
          Type.Literal('SEXUALLY_EXPLICIT_CONTENT'),
          Type.Literal('GAINING_AN_UNFAIR_ADVANTAGE'),
          Type.Literal('GAMING_THE_GOOGLE_NETWORK'),
          Type.Literal('DANGEROUS_PRODUCTS_KNIVES'),
          Type.Literal('DANGEROUS_PRODUCTS_EXPLOSIVES'),
          Type.Literal('DANGEROUS_PRODUCTS_GUNS'),
          Type.Literal('DANGEROUS_PRODUCTS_DRUGS'),
          Type.Literal('DANGEROUS_PRODUCTS_TOBACCO'),
          Type.Literal('DANGEROUS_PRODUCTS_WEAPONS'),
          Type.Literal('UNCLEAR_OR_IRRELEVANT_AD'),
          Type.Literal('PROFESSIONAL_STANDARDS'),
          Type.Literal('DYSFUNCTIONAL_PROMOTION'),
          Type.Literal('INVALID_INTEREST_BASED_AD'),
          Type.Literal('MISUSE_OF_PERSONAL_INFORMATION'),
          Type.Literal('OMISSION_OF_RELEVANT_INFORMATION'),
          Type.Literal('UNAVAILABLE_PROMOTIONS'),
          Type.Literal('MISLEADING_PROMOTIONS'),
          Type.Literal('INAPPROPRIATE_CONTENT'),
          Type.Literal('SENSITIVE_EVENTS'),
          Type.Literal('SHOCKING_CONTENT'),
          Type.Literal('ENABLING_DISHONEST_BEHAVIOR'),
          Type.Literal('TECHNICAL_REQUIREMENTS'),
          Type.Literal('RESTRICTED_POLITICAL_CONTENT'),
          Type.Literal('UNSUPPORTED_CONTENT'),
          Type.Literal('INVALID_BIDDING_METHOD'),
          Type.Literal('VIDEO_TOO_LONG'),
          Type.Literal('VIOLATES_JAPANESE_PHARMACY_LAW'),
          Type.Literal('UNACCREDITED_PET_PHARMACY'),
          Type.Literal('ABORTION'),
          Type.Literal('CONTRACEPTIVES'),
          Type.Literal('NEED_CERTIFICATES_TO_ADVERTISE_IN_CHINA'),
          Type.Literal('KCDSP_REGISTRATION'),
          Type.Literal('NOT_FAMILY_SAFE'),
          Type.Literal('CLINICAL_TRIAL_RECRUITMENT'),
          Type.Literal('MAXIMUM_NUMBER_OF_HTTP_CALLS_EXCEEDED'),
          Type.Literal('MAXIMUM_NUMBER_OF_COOKIES_EXCEEDED'),
          Type.Literal('PERSONAL_LOANS'),
          Type.Literal('UNSUPPORTED_FLASH_CONTENT'),
          Type.Literal('MISUSE_BY_OMID_SCRIPT'),
          Type.Literal('NON_WHITELISTED_OMID_VENDOR'),
          Type.Literal('DESTINATION_EXPERIENCE'),
          Type.Literal('UNSUPPORTED_LANGUAGE'),
          Type.Literal('NON_SSL_COMPLIANT'),
          Type.Literal('TEMPORARY_PAUSE'),
          Type.Literal('BAIL_BONDS'),
          Type.Literal('EXPERIMENTAL_MEDICAL_TREATMENT'),
        ],
        { description: 'The categorized reason for disapproval.' },
      ),
    ),
  },
  { ref: 'Disapproval', description: 'Output only. The reason and details for a disapproval.' },
)

export type Disapproval = Static<typeof DisapprovalSchema>

export const ServingRestrictionSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Array(ServingContextSchema, { description: 'The contexts for the restriction.' }),
    ),
    disapproval: Type.Optional(DisapprovalSchema),
    disapprovalReasons: Type.Optional(
      Type.Array(DisapprovalSchema, {
        description:
          'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('DISAPPROVAL'),
          Type.Literal('PENDING_REVIEW'),
        ],
        {
          description:
            'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
        },
      ),
    ),
  },
  {
    ref: 'ServingRestriction',
    description:
      'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
  },
)

export type ServingRestriction = Static<typeof ServingRestrictionSchema>

export const VideoContentSchema = Type.Object(
  {
    videoUrl: Type.Optional(Type.String({ description: 'The URL to fetch a video ad.' })),
    videoVastXml: Type.Optional(
      Type.String({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
      }),
    ),
  },
  { ref: 'VideoContent', description: 'Video content for a creative.' },
)

export type VideoContent = Static<typeof VideoContentSchema>

export const CreativeSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
      }),
    ),
    adChoicesDestinationUrl: Type.Optional(
      Type.String({ description: 'The link to AdChoices destination page.' }),
    ),
    adTechnologyProviders: Type.Optional(AdTechnologyProvidersSchema),
    advertiserName: Type.Optional(
      Type.String({ description: 'The name of the company being advertised in the creative.' }),
    ),
    agencyId: Type.Optional(Type.String({ description: 'The agency ID for this creative.' })),
    apiUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of the creative through the API.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ATTRIBUTE_UNSPECIFIED'),
          Type.Literal('IMAGE_RICH_MEDIA'),
          Type.Literal('ADOBE_FLASH_FLV'),
          Type.Literal('IS_TAGGED'),
          Type.Literal('IS_COOKIE_TARGETED'),
          Type.Literal('IS_USER_INTEREST_TARGETED'),
          Type.Literal('EXPANDING_DIRECTION_NONE'),
          Type.Literal('EXPANDING_DIRECTION_UP'),
          Type.Literal('EXPANDING_DIRECTION_DOWN'),
          Type.Literal('EXPANDING_DIRECTION_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_UP_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_UP_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_DOWN_LEFT'),
          Type.Literal('EXPANDING_DIRECTION_DOWN_RIGHT'),
          Type.Literal('CREATIVE_TYPE_HTML'),
          Type.Literal('CREATIVE_TYPE_VAST_VIDEO'),
          Type.Literal('EXPANDING_DIRECTION_UP_OR_DOWN'),
          Type.Literal('EXPANDING_DIRECTION_LEFT_OR_RIGHT'),
          Type.Literal('EXPANDING_DIRECTION_ANY_DIAGONAL'),
          Type.Literal('EXPANDING_ACTION_ROLLOVER_TO_EXPAND'),
          Type.Literal('INSTREAM_VAST_VIDEO_TYPE_VPAID_FLASH'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_MRAID'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_FLASH'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_HTML5'),
          Type.Literal('SKIPPABLE_INSTREAM_VIDEO'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_SSL'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_NON_SSL'),
          Type.Literal('RICH_MEDIA_CAPABILITY_TYPE_INTERSTITIAL'),
          Type.Literal('NON_SKIPPABLE_INSTREAM_VIDEO'),
          Type.Literal('NATIVE_ELIGIBILITY_ELIGIBLE'),
          Type.Literal('NON_VPAID'),
          Type.Literal('NATIVE_ELIGIBILITY_NOT_ELIGIBLE'),
          Type.Literal('ANY_INTERSTITIAL'),
          Type.Literal('NON_INTERSTITIAL'),
          Type.Literal('IN_BANNER_VIDEO'),
          Type.Literal('RENDERING_SIZELESS_ADX'),
          Type.Literal('OMSDK_1_0'),
        ]),
        {
          description:
            'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
        },
      ),
    ),
    clickThroughUrls: Type.Optional(
      Type.Array(Type.String(), { description: 'The set of destination URLs for the creative.' }),
    ),
    corrections: Type.Optional(
      Type.Array(CorrectionSchema, {
        description: 'Output only. Shows any corrections that were applied to this creative.',
      }),
    ),
    creativeId: Type.Optional(
      Type.String({
        description:
          'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
      }),
    ),
    dealsStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('NOT_CHECKED'),
          Type.Literal('CONDITIONALLY_APPROVED'),
          Type.Literal('APPROVED'),
          Type.Literal('DISAPPROVED'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('STATUS_TYPE_UNSPECIFIED'),
        ],
        {
          description:
            "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
        },
      ),
    ),
    declaredClickThroughUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of declared destination URLs for the creative.',
      }),
    ),
    detectedAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Output only. Detected advertiser IDs, if any.' }),
    ),
    detectedDomains: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The detected domains for this creative.',
      }),
    ),
    detectedLanguages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
      }),
    ),
    detectedProductCategories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
      }),
    ),
    detectedSensitiveCategories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
      }),
    ),
    html: Type.Optional(HtmlContentSchema),
    impressionTrackingUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of URLs to be called to record an impression.',
      }),
    ),
    native: Type.Optional(NativeContentSchema),
    openAuctionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('NOT_CHECKED'),
          Type.Literal('CONDITIONALLY_APPROVED'),
          Type.Literal('APPROVED'),
          Type.Literal('DISAPPROVED'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('STATUS_TYPE_UNSPECIFIED'),
        ],
        {
          description:
            "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
        },
      ),
    ),
    restrictedCategories: Type.Optional(
      Type.Array(Type.Union([Type.Literal('NO_RESTRICTED_CATEGORIES'), Type.Literal('ALCOHOL')]), {
        description: 'All restricted categories for the ads that may be shown from this creative.',
      }),
    ),
    servingRestrictions: Type.Optional(
      Type.Array(ServingRestrictionSchema, {
        description:
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
      }),
    ),
    vendorIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'Output only. The version of this creative.' }),
    ),
    video: Type.Optional(VideoContentSchema),
  },
  { ref: 'Creative', description: 'A creative and its classification data.' },
)

export type Creative = Static<typeof CreativeSchema>

export const CreativeSpecificationSchema = Type.Object(
  {
    creativeCompanionSizes: Type.Optional(
      Type.Array(AdSizeSchema, {
        description: 'Companion sizes may be filled in only when this is a video creative.',
      }),
    ),
    creativeSize: Type.Optional(AdSizeSchema),
  },
  {
    ref: 'CreativeSpecification',
    description:
      'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
  },
)

export type CreativeSpecification = Static<typeof CreativeSpecificationSchema>

export const CreativeRestrictionsSchema = Type.Object(
  {
    creativeFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_FORMAT_UNSPECIFIED'),
          Type.Literal('DISPLAY'),
          Type.Literal('VIDEO'),
        ],
        { description: 'The format of the environment that the creatives will be displayed in.' },
      ),
    ),
    creativeSpecifications: Type.Optional(Type.Array(CreativeSpecificationSchema)),
    skippableAdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SKIPPABLE_AD_TYPE_UNSPECIFIED'),
          Type.Literal('SKIPPABLE'),
          Type.Literal('INSTREAM_SELECT'),
          Type.Literal('NOT_SKIPPABLE'),
        ],
        { description: 'Skippable video ads allow viewers to skip ads after 5 seconds.' },
      ),
    ),
  },
  {
    ref: 'CreativeRestrictions',
    description:
      "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
  },
)

export type CreativeRestrictions = Static<typeof CreativeRestrictionsSchema>

export const SizeSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'The height of the creative.' })),
    width: Type.Optional(Type.Integer({ description: 'The width of the creative' })),
  },
  {
    ref: 'Size',
    description:
      'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
  },
)

export type Size = Static<typeof SizeSchema>

export const CreativeSizeSchema = Type.Object(
  {
    allowedFormats: Type.Optional(
      Type.Array(Type.Union([Type.Literal('UNKNOWN'), Type.Literal('AUDIO')]), {
        description:
          'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
      }),
    ),
    companionSizes: Type.Optional(
      Type.Array(SizeSchema, {
        description:
          'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
      }),
    ),
    creativeSizeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_SIZE_TYPE_UNSPECIFIED'),
          Type.Literal('REGULAR'),
          Type.Literal('INTERSTITIAL'),
          Type.Literal('VIDEO'),
          Type.Literal('NATIVE'),
        ],
        { description: 'The creative size type.' },
      ),
    ),
    nativeTemplate: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_NATIVE_TEMPLATE'),
          Type.Literal('NATIVE_CONTENT_AD'),
          Type.Literal('NATIVE_APP_INSTALL_AD'),
          Type.Literal('NATIVE_VIDEO_CONTENT_AD'),
          Type.Literal('NATIVE_VIDEO_APP_INSTALL_AD'),
        ],
        {
          description:
            'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
        },
      ),
    ),
    size: Type.Optional(SizeSchema),
    skippableAdType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SKIPPABLE_AD_TYPE_UNSPECIFIED'),
          Type.Literal('GENERIC'),
          Type.Literal('INSTREAM_SELECT'),
          Type.Literal('NOT_SKIPPABLE'),
        ],
        {
          description:
            'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
        },
      ),
    ),
  },
  { ref: 'CreativeSize', description: 'Specifies the size of the creative.' },
)

export type CreativeSize = Static<typeof CreativeSizeSchema>

export const CreativeStatusRowSchema = Type.Object(
  {
    bidCount: Type.Optional(MetricValueSchema),
    creativeStatusId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
      }),
    ),
    rowDimensions: Type.Optional(RowDimensionsSchema),
  },
  {
    ref: 'CreativeStatusRow',
    description:
      'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
  },
)

export type CreativeStatusRow = Static<typeof CreativeStatusRowSchema>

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
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
  },
)

export type CriteriaTargeting = Static<typeof CriteriaTargetingSchema>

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
        { description: 'The day of the week to target. If unspecified, applicable to all days.' },
      ),
    ),
    endTime: Type.Optional(TimeOfDaySchema),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DayPart',
    description:
      'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
  },
)

export type DayPart = Static<typeof DayPartSchema>

export const DayPartTargetingSchema = Type.Object(
  {
    dayParts: Type.Optional(
      Type.Array(DayPartSchema, { description: 'A list of day part targeting criterion.' }),
    ),
    timeZoneType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_ZONE_SOURCE_UNSPECIFIED'),
          Type.Literal('PUBLISHER'),
          Type.Literal('USER'),
        ],
        { description: 'The timezone to use for interpreting the day part targeting.' },
      ),
    ),
  },
  { ref: 'DayPartTargeting', description: 'Specifies the day part targeting criteria.' },
)

export type DayPartTargeting = Static<typeof DayPartTargetingSchema>

export const PrivateDataSchema = Type.Object(
  {
    referenceId: Type.Optional(
      Type.String({
        description:
          'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      }),
    ),
  },
  {
    ref: 'PrivateData',
    description: 'Buyers are allowed to store certain types of private data in a proposal/deal.',
  },
)

export type PrivateData = Static<typeof PrivateDataSchema>

export const DealPauseStatusSchema = Type.Object(
  {
    buyerPauseReason: Type.Optional(
      Type.String({ description: "The buyer's reason for pausing, if the buyer paused the deal." }),
    ),
    firstPausedBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_SELLER_ROLE_UNSPECIFIED'),
          Type.Literal('BUYER'),
          Type.Literal('SELLER'),
        ],
        { description: 'The role of the person who first paused this deal.' },
      ),
    ),
    hasBuyerPaused: Type.Optional(
      Type.Boolean({ description: 'True, if the buyer has paused the deal unilaterally.' }),
    ),
    hasSellerPaused: Type.Optional(
      Type.Boolean({ description: 'True, if the seller has paused the deal unilaterally.' }),
    ),
    sellerPauseReason: Type.Optional(
      Type.String({
        description: "The seller's reason for pausing, if the seller paused the deal.",
      }),
    ),
  },
  {
    ref: 'DealPauseStatus',
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
  },
)

export type DealPauseStatus = Static<typeof DealPauseStatusSchema>

export const DealServingMetadataSchema = Type.Object(
  { dealPauseStatus: Type.Optional(DealPauseStatusSchema) },
  {
    ref: 'DealServingMetadata',
    description: 'Message captures metadata about the serving status of a deal.',
  },
)

export type DealServingMetadata = Static<typeof DealServingMetadataSchema>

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
    pricingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICING_TYPE_UNSPECIFIED'),
          Type.Literal('COST_PER_MILLE'),
          Type.Literal('COST_PER_DAY'),
        ],
        { description: 'The pricing type for the deal/product. (default: CPM)' },
      ),
    ),
  },
  { ref: 'Price', description: 'Represents a price and a pricing type for a product / deal.' },
)

export type Price = Static<typeof PriceSchema>

export const PricePerBuyerSchema = Type.Object(
  {
    advertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
      }),
    ),
    buyer: Type.Optional(BuyerSchema),
    price: Type.Optional(PriceSchema),
  },
  {
    ref: 'PricePerBuyer',
    description:
      'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
  },
)

export type PricePerBuyer = Static<typeof PricePerBuyerSchema>

export const GuaranteedFixedPriceTermsSchema = Type.Object(
  {
    fixedPrices: Type.Optional(
      Type.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
    ),
    guaranteedImpressions: Type.Optional(
      Type.String({
        description:
          'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
      }),
    ),
    guaranteedLooks: Type.Optional(
      Type.String({
        description: 'Count of guaranteed looks. Required for deal, optional for product.',
      }),
    ),
    impressionCap: Type.Optional(
      Type.String({
        description:
          'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
      }),
    ),
    minimumDailyLooks: Type.Optional(
      Type.String({ description: 'Daily minimum looks for CPD deal types.' }),
    ),
    percentShareOfVoice: Type.Optional(
      Type.String({
        description:
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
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
  { ref: 'GuaranteedFixedPriceTerms', description: 'Terms for Programmatic Guaranteed Deals.' },
)

export type GuaranteedFixedPriceTerms = Static<typeof GuaranteedFixedPriceTermsSchema>

export const NonGuaranteedAuctionTermsSchema = Type.Object(
  {
    autoOptimizePrivateAuction: Type.Optional(
      Type.Boolean({
        description:
          'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
      }),
    ),
    reservePricesPerBuyer: Type.Optional(
      Type.Array(PricePerBuyerSchema, { description: 'Reserve price for the specified buyer.' }),
    ),
  },
  {
    ref: 'NonGuaranteedAuctionTerms',
    description:
      'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
  },
)

export type NonGuaranteedAuctionTerms = Static<typeof NonGuaranteedAuctionTermsSchema>

export const NonGuaranteedFixedPriceTermsSchema = Type.Object(
  {
    fixedPrices: Type.Optional(
      Type.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
    ),
  },
  { ref: 'NonGuaranteedFixedPriceTerms', description: 'Terms for Preferred Deals.' },
)

export type NonGuaranteedFixedPriceTerms = Static<typeof NonGuaranteedFixedPriceTermsSchema>

export const DealTermsSchema = Type.Object(
  {
    brandingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BRANDING_TYPE_UNSPECIFIED'),
          Type.Literal('BRANDED'),
          Type.Literal('SEMI_TRANSPARENT'),
        ],
        { description: 'Visibility of the URL in bid requests. (default: BRANDED)' },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'Publisher provided description for the terms.' }),
    ),
    estimatedGrossSpend: Type.Optional(PriceSchema),
    estimatedImpressionsPerDay: Type.Optional(
      Type.String({
        description:
          'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
      }),
    ),
    guaranteedFixedPriceTerms: Type.Optional(GuaranteedFixedPriceTermsSchema),
    nonGuaranteedAuctionTerms: Type.Optional(NonGuaranteedAuctionTermsSchema),
    nonGuaranteedFixedPriceTerms: Type.Optional(NonGuaranteedFixedPriceTermsSchema),
    sellerTimeZone: Type.Optional(
      Type.String({
        description:
          'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
      }),
    ),
  },
  {
    ref: 'DealTerms',
    description:
      'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
  },
)

export type DealTerms = Static<typeof DealTermsSchema>

export const FrequencyCapSchema = Type.Object(
  {
    maxImpressions: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of impressions that can be served to a user within the specified time period.',
      }),
    ),
    numTimeUnits: Type.Optional(
      Type.Integer({
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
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
  },
  { ref: 'FrequencyCap', description: 'Frequency cap.' },
)

export type FrequencyCap = Static<typeof FrequencyCapSchema>

export const DeliveryControlSchema = Type.Object(
  {
    creativeBlockingLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATIVE_BLOCKING_LEVEL_UNSPECIFIED'),
          Type.Literal('PUBLISHER_BLOCKING_RULES'),
          Type.Literal('ADX_POLICY_BLOCKING_ONLY'),
        ],
        {
          description: 'Output only. Specified the creative blocking levels to be applied.',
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
    frequencyCaps: Type.Optional(
      Type.Array(FrequencyCapSchema, {
        description: 'Output only. Specifies any frequency caps.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeliveryControl',
    description: 'Message contains details about how the deals will be paced.',
  },
)

export type DeliveryControl = Static<typeof DeliveryControlSchema>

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
    description:
      'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
  },
)

export type InventorySizeTargeting = Static<typeof InventorySizeTargetingSchema>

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
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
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

export const UrlTargetingSchema = Type.Object(
  {
    excludedUrls: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of URLs to be excluded.' }),
    ),
    targetedUrls: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of URLs to be included.' }),
    ),
  },
  {
    ref: 'UrlTargeting',
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  },
)

export type UrlTargeting = Static<typeof UrlTargetingSchema>

export const PlacementTargetingSchema = Type.Object(
  {
    mobileApplicationTargeting: Type.Optional(MobileApplicationTargetingSchema),
    urlTargeting: Type.Optional(UrlTargetingSchema),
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
            'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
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
            'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
        },
      ),
    ),
  },
  { ref: 'VideoTargeting', description: 'Represents targeting information about video.' },
)

export type VideoTargeting = Static<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = Type.Object(
  {
    geoTargeting: Type.Optional(CriteriaTargetingSchema),
    inventorySizeTargeting: Type.Optional(InventorySizeTargetingSchema),
    placementTargeting: Type.Optional(PlacementTargetingSchema),
    technologyTargeting: Type.Optional(TechnologyTargetingSchema),
    videoTargeting: Type.Optional(VideoTargetingSchema),
  },
  {
    ref: 'MarketplaceTargeting',
    description:
      'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  },
)

export type MarketplaceTargeting = Static<typeof MarketplaceTargetingSchema>

export const TargetingValueSchema = Type.Object(
  {
    creativeSizeValue: Type.Optional(CreativeSizeSchema),
    dayPartTargetingValue: Type.Optional(DayPartTargetingSchema),
    longValue: Type.Optional(Type.String({ description: 'The long value to include/exclude.' })),
    stringValue: Type.Optional(
      Type.String({ description: 'The string value to include/exclude.' }),
    ),
  },
  {
    ref: 'TargetingValue',
    description: 'A polymorphic targeting value used as part of Shared Targeting.',
  },
)

export type TargetingValue = Static<typeof TargetingValueSchema>

export const TargetingCriteriaSchema = Type.Object(
  {
    exclusions: Type.Optional(
      Type.Array(TargetingValueSchema, {
        description: "The list of values to exclude from targeting. Each value is AND'd together.",
      }),
    ),
    inclusions: Type.Optional(
      Type.Array(TargetingValueSchema, {
        description:
          "The list of value to include as part of the targeting. Each value is OR'd together.",
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
      }),
    ),
  },
  {
    ref: 'TargetingCriteria',
    description:
      'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
  },
)

export type TargetingCriteria = Static<typeof TargetingCriteriaSchema>

export const DealSchema = Type.Object(
  {
    availableEndTime: Type.Optional(
      Type.String({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
      }),
    ),
    availableStartTime: Type.Optional(
      Type.String({
        description:
          'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      }),
    ),
    buyerPrivateData: Type.Optional(PrivateDataSchema),
    createProductId: Type.Optional(
      Type.String({
        description:
          'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    createProductRevision: Type.Optional(
      Type.String({
        description:
          'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time of the deal creation.', readOnly: true }),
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
    creativeRestrictions: Type.Optional(CreativeRestrictionsSchema),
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
    dealId: Type.Optional(
      Type.String({
        description: 'Output only. A unique deal ID for the deal (server-assigned).',
        readOnly: true,
      }),
    ),
    dealServingMetadata: Type.Optional(DealServingMetadataSchema),
    dealTerms: Type.Optional(DealTermsSchema),
    deliveryControl: Type.Optional(DeliveryControlSchema),
    description: Type.Optional(Type.String({ description: 'Description for the deal terms.' })),
    displayName: Type.Optional(Type.String({ description: 'The name of the deal.' })),
    externalDealId: Type.Optional(
      Type.String({
        description:
          'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
        readOnly: true,
      }),
    ),
    isSetupComplete: Type.Optional(
      Type.Boolean({
        description: 'Output only. True, if the buyside inventory setup is complete for this deal.',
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
            'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
          readOnly: true,
        },
      ),
    ),
    proposalId: Type.Optional(
      Type.String({
        description: 'Output only. ID of the proposal that this deal is part of.',
        readOnly: true,
      }),
    ),
    sellerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Output only. Seller contact information for the deal.',
        readOnly: true,
      }),
    ),
    syndicationProduct: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYNDICATION_PRODUCT_UNSPECIFIED'),
          Type.Literal('CONTENT'),
          Type.Literal('MOBILE'),
          Type.Literal('VIDEO'),
          Type.Literal('GAMES'),
        ],
        {
          description:
            'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        },
      ),
    ),
    targeting: Type.Optional(MarketplaceTargetingSchema),
    targetingCriterion: Type.Optional(
      Type.Array(TargetingCriteriaSchema, {
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      }),
    ),
    webPropertyCode: Type.Optional(
      Type.String({
        description: 'The web property code for the seller copied over from the product.',
      }),
    ),
  },
  {
    ref: 'Deal',
    description:
      'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  },
)

export type Deal = Static<typeof DealSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const RealtimeTimeRangeSchema = Type.Object(
  {
    startTimestamp: Type.Optional(
      Type.String({ description: 'The start timestamp of the real-time RTB metrics aggregation.' }),
    ),
  },
  {
    ref: 'RealtimeTimeRange',
    description:
      'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
  },
)

export type RealtimeTimeRange = Static<typeof RealtimeTimeRangeSchema>

export const RelativeDateRangeSchema = Type.Object(
  {
    durationDays: Type.Optional(
      Type.Integer({
        description:
          'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
      }),
    ),
    offsetDays: Type.Optional(
      Type.Integer({
        description:
          'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
      }),
    ),
  },
  {
    ref: 'RelativeDateRange',
    description:
      'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
  },
)

export type RelativeDateRange = Static<typeof RelativeDateRangeSchema>

export const FilterSetSchema = Type.Object(
  {
    absoluteDateRange: Type.Optional(AbsoluteDateRangeSchema),
    breakdownDimensions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BREAKDOWN_DIMENSION_UNSPECIFIED'),
          Type.Literal('PUBLISHER_IDENTIFIER'),
        ]),
        {
          description:
            'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
        },
      ),
    ),
    creativeId: Type.Optional(
      Type.String({
        description:
          'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      }),
    ),
    dealId: Type.Optional(
      Type.String({
        description:
          'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      }),
    ),
    environment: Type.Optional(
      Type.Union(
        [Type.Literal('ENVIRONMENT_UNSPECIFIED'), Type.Literal('WEB'), Type.Literal('APP')],
        { description: 'The environment on which to filter; optional.' },
      ),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMAT_UNSPECIFIED'),
          Type.Literal('NATIVE_DISPLAY'),
          Type.Literal('NATIVE_VIDEO'),
          Type.Literal('NON_NATIVE_DISPLAY'),
          Type.Literal('NON_NATIVE_VIDEO'),
        ],
        { description: 'Creative format bidded on or allowed to bid on, can be empty.' },
      ),
    ),
    formats: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FORMAT_UNSPECIFIED'),
          Type.Literal('NATIVE_DISPLAY'),
          Type.Literal('NATIVE_VIDEO'),
          Type.Literal('NON_NATIVE_DISPLAY'),
          Type.Literal('NON_NATIVE_VIDEO'),
        ]),
        {
          description:
            'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
      }),
    ),
    platforms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('DESKTOP'),
          Type.Literal('TABLET'),
          Type.Literal('MOBILE'),
        ]),
        {
          description:
            'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
        },
      ),
    ),
    publisherIdentifiers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
      }),
    ),
    realtimeTimeRange: Type.Optional(RealtimeTimeRangeSchema),
    relativeDateRange: Type.Optional(RelativeDateRangeSchema),
    sellerNetworkIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
      }),
    ),
    timeSeriesGranularity: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_SERIES_GRANULARITY_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
        ],
        {
          description:
            'The granularity of time intervals if a time series breakdown is preferred; optional.',
        },
      ),
    ),
  },
  {
    ref: 'FilterSet',
    description:
      'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
  },
)

export type FilterSet = Static<typeof FilterSetSchema>

export const FilteredBidCreativeRowSchema = Type.Object(
  {
    bidCount: Type.Optional(MetricValueSchema),
    creativeId: Type.Optional(Type.String({ description: 'The ID of the creative.' })),
    rowDimensions: Type.Optional(RowDimensionsSchema),
  },
  {
    ref: 'FilteredBidCreativeRow',
    description:
      'The number of filtered bids with the specified dimension values that have the specified creative.',
  },
)

export type FilteredBidCreativeRow = Static<typeof FilteredBidCreativeRowSchema>

export const FilteredBidDetailRowSchema = Type.Object(
  {
    bidCount: Type.Optional(MetricValueSchema),
    detail: Type.Optional(
      Type.String({
        description:
          'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      }),
    ),
    detailId: Type.Optional(
      Type.Integer({
        description:
          'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      }),
    ),
    rowDimensions: Type.Optional(RowDimensionsSchema),
  },
  {
    ref: 'FilteredBidDetailRow',
    description:
      'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
  },
)

export type FilteredBidDetailRow = Static<typeof FilteredBidDetailRowSchema>

export const ImpressionMetricsRowSchema = Type.Object(
  {
    availableImpressions: Type.Optional(MetricValueSchema),
    bidRequests: Type.Optional(MetricValueSchema),
    inventoryMatches: Type.Optional(MetricValueSchema),
    responsesWithBids: Type.Optional(MetricValueSchema),
    rowDimensions: Type.Optional(RowDimensionsSchema),
    successfulResponses: Type.Optional(MetricValueSchema),
  },
  {
    ref: 'ImpressionMetricsRow',
    description:
      'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
  },
)

export type ImpressionMetricsRow = Static<typeof ImpressionMetricsRowSchema>

export const ListBidMetricsResponseSchema = Type.Object(
  {
    bidMetricsRows: Type.Optional(
      Type.Array(BidMetricsRowSchema, {
        description: 'List of rows, each containing a set of bid metrics.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListBidMetricsResponse',
    description: 'Response message for listing the metrics that are measured in number of bids.',
  },
)

export type ListBidMetricsResponse = Static<typeof ListBidMetricsResponseSchema>

export const ListBidResponseErrorsResponseSchema = Type.Object(
  {
    calloutStatusRows: Type.Optional(
      Type.Array(CalloutStatusRowSchema, {
        description: 'List of rows, with counts of bid responses aggregated by callout status.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListBidResponseErrorsResponse',
    description:
      'Response message for listing all reasons that bid responses resulted in an error.',
  },
)

export type ListBidResponseErrorsResponse = Static<typeof ListBidResponseErrorsResponseSchema>

export const ListBidResponsesWithoutBidsResponseSchema = Type.Object(
  {
    bidResponseWithoutBidsStatusRows: Type.Optional(
      Type.Array(BidResponseWithoutBidsStatusRowSchema, {
        description:
          'List of rows, with counts of bid responses without bids aggregated by status.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListBidResponsesWithoutBidsResponse',
    description:
      'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
  },
)

export type ListBidResponsesWithoutBidsResponse = Static<
  typeof ListBidResponsesWithoutBidsResponseSchema
>

export const ListClientUserInvitationsResponseSchema = Type.Object(
  {
    invitations: Type.Optional(
      Type.Array(ClientUserInvitationSchema, { description: 'The returned list of client users.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListClientUserInvitationsResponse' },
)

export type ListClientUserInvitationsResponse = Static<
  typeof ListClientUserInvitationsResponseSchema
>

export const ListClientUsersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
      }),
    ),
    users: Type.Optional(
      Type.Array(ClientUserSchema, { description: 'The returned list of client users.' }),
    ),
  },
  { ref: 'ListClientUsersResponse' },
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
          'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListClientsResponse' },
)

export type ListClientsResponse = Static<typeof ListClientsResponseSchema>

export const ListCreativeStatusBreakdownByCreativeResponseSchema = Type.Object(
  {
    filteredBidCreativeRows: Type.Optional(
      Type.Array(FilteredBidCreativeRowSchema, {
        description:
          'List of rows, with counts of bids with a given creative status aggregated by creative.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListCreativeStatusBreakdownByCreativeResponse',
    description:
      'Response message for listing all creatives associated with a given filtered bid reason.',
  },
)

export type ListCreativeStatusBreakdownByCreativeResponse = Static<
  typeof ListCreativeStatusBreakdownByCreativeResponseSchema
>

export const ListCreativeStatusBreakdownByDetailResponseSchema = Type.Object(
  {
    detailType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DETAIL_TYPE_UNSPECIFIED'),
          Type.Literal('CREATIVE_ATTRIBUTE'),
          Type.Literal('VENDOR'),
          Type.Literal('SENSITIVE_CATEGORY'),
          Type.Literal('PRODUCT_CATEGORY'),
          Type.Literal('DISAPPROVAL_REASON'),
          Type.Literal('POLICY_TOPIC'),
          Type.Literal('ATP_VENDOR'),
          Type.Literal('VENDOR_DOMAIN'),
          Type.Literal('GVL_ID'),
        ],
        { description: 'The type of detail that the detail IDs represent.' },
      ),
    ),
    filteredBidDetailRows: Type.Optional(
      Type.Array(FilteredBidDetailRowSchema, {
        description:
          'List of rows, with counts of bids with a given creative status aggregated by detail.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListCreativeStatusBreakdownByDetailResponse',
    description:
      'Response message for listing all details associated with a given filtered bid reason.',
  },
)

export type ListCreativeStatusBreakdownByDetailResponse = Static<
  typeof ListCreativeStatusBreakdownByDetailResponseSchema
>

export const ListCreativesResponseSchema = Type.Object(
  {
    creatives: Type.Optional(Type.Array(CreativeSchema, { description: 'The list of creatives.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListCreativesResponse', description: 'A response for listing creatives.' },
)

export type ListCreativesResponse = Static<typeof ListCreativesResponseSchema>

export const ListDealAssociationsResponseSchema = Type.Object(
  {
    associations: Type.Optional(
      Type.Array(CreativeDealAssociationSchema, { description: 'The list of associations.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
      }),
    ),
  },
  {
    ref: 'ListDealAssociationsResponse',
    description: 'A response for listing creative and deal associations',
  },
)

export type ListDealAssociationsResponse = Static<typeof ListDealAssociationsResponseSchema>

export const ListFilterSetsResponseSchema = Type.Object(
  {
    filterSets: Type.Optional(
      Type.Array(FilterSetSchema, { description: 'The filter sets belonging to the buyer.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListFilterSetsResponse', description: 'Response message for listing filter sets.' },
)

export type ListFilterSetsResponse = Static<typeof ListFilterSetsResponseSchema>

export const ListFilteredBidRequestsResponseSchema = Type.Object(
  {
    calloutStatusRows: Type.Optional(
      Type.Array(CalloutStatusRowSchema, {
        description:
          'List of rows, with counts of filtered bid requests aggregated by callout status.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListFilteredBidRequestsResponse',
    description:
      'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
  },
)

export type ListFilteredBidRequestsResponse = Static<typeof ListFilteredBidRequestsResponseSchema>

export const ListFilteredBidsResponseSchema = Type.Object(
  {
    creativeStatusRows: Type.Optional(
      Type.Array(CreativeStatusRowSchema, {
        description:
          'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListFilteredBidsResponse',
    description:
      'Response message for listing all reasons that bids were filtered from the auction.',
  },
)

export type ListFilteredBidsResponse = Static<typeof ListFilteredBidsResponseSchema>

export const ListImpressionMetricsResponseSchema = Type.Object(
  {
    impressionMetricsRows: Type.Optional(
      Type.Array(ImpressionMetricsRowSchema, {
        description: 'List of rows, each containing a set of impression metrics.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListImpressionMetricsResponse',
    description:
      'Response message for listing the metrics that are measured in number of impressions.',
  },
)

export type ListImpressionMetricsResponse = Static<typeof ListImpressionMetricsResponseSchema>

export const ListLosingBidsResponseSchema = Type.Object(
  {
    creativeStatusRows: Type.Optional(
      Type.Array(CreativeStatusRowSchema, {
        description:
          'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListLosingBidsResponse',
    description: 'Response message for listing all reasons that bids lost in the auction.',
  },
)

export type ListLosingBidsResponse = Static<typeof ListLosingBidsResponseSchema>

export const NonBillableWinningBidStatusRowSchema = Type.Object(
  {
    bidCount: Type.Optional(MetricValueSchema),
    rowDimensions: Type.Optional(RowDimensionsSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('AD_NOT_RENDERED'),
          Type.Literal('INVALID_IMPRESSION'),
          Type.Literal('FATAL_VAST_ERROR'),
          Type.Literal('LOST_IN_MEDIATION'),
        ],
        { description: 'The status specifying why the winning bids were not billed.' },
      ),
    ),
  },
  {
    ref: 'NonBillableWinningBidStatusRow',
    description:
      'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
  },
)

export type NonBillableWinningBidStatusRow = Static<typeof NonBillableWinningBidStatusRowSchema>

export const ListNonBillableWinningBidsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
      }),
    ),
    nonBillableWinningBidStatusRows: Type.Optional(
      Type.Array(NonBillableWinningBidStatusRowSchema, {
        description: 'List of rows, with counts of bids not billed aggregated by reason.',
      }),
    ),
  },
  {
    ref: 'ListNonBillableWinningBidsResponse',
    description:
      'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
  },
)

export type ListNonBillableWinningBidsResponse = Static<
  typeof ListNonBillableWinningBidsResponseSchema
>

export const SellerSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
      }),
    ),
    subAccountId: Type.Optional(
      Type.String({
        description: 'Output only. Ad manager network code for the seller.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Seller',
    description:
      'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
  },
)

export type Seller = Static<typeof SellerSchema>

export const ProductSchema = Type.Object(
  {
    availableEndTime: Type.Optional(
      Type.String({
        description:
          'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
      }),
    ),
    availableStartTime: Type.Optional(
      Type.String({
        description:
          'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Creation time.' })),
    creatorContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Optional contact information for the creator of this product.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display name for this product as set by the seller.' }),
    ),
    hasCreatorSignedOff: Type.Optional(
      Type.Boolean({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      }),
    ),
    productId: Type.Optional(Type.String({ description: 'The unique ID for the product.' })),
    productRevision: Type.Optional(
      Type.String({
        description: 'The revision number of the product (auto-assigned by Marketplace).',
      }),
    ),
    publisherProfileId: Type.Optional(
      Type.String({
        description:
          'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
      }),
    ),
    seller: Type.Optional(SellerSchema),
    syndicationProduct: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYNDICATION_PRODUCT_UNSPECIFIED'),
          Type.Literal('CONTENT'),
          Type.Literal('MOBILE'),
          Type.Literal('VIDEO'),
          Type.Literal('GAMES'),
        ],
        { description: 'The syndication product associated with the deal.' },
      ),
    ),
    targetingCriterion: Type.Optional(
      Type.Array(TargetingCriteriaSchema, {
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
      }),
    ),
    terms: Type.Optional(DealTermsSchema),
    updateTime: Type.Optional(Type.String({ description: 'Time of last update.' })),
    webPropertyCode: Type.Optional(
      Type.String({
        description:
          'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
      }),
    ),
  },
  {
    ref: 'Product',
    description:
      'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
  },
)

export type Product = Static<typeof ProductSchema>

export const ListProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'List pagination support.' })),
    products: Type.Optional(
      Type.Array(ProductSchema, {
        description: 'The list of matching products at their head revision number.',
      }),
    ),
  },
  {
    ref: 'ListProductsResponse',
    description: 'Response message for listing products visible to the buyer.',
  },
)

export type ListProductsResponse = Static<typeof ListProductsResponseSchema>

export const ProposalSchema = Type.Object(
  {
    billedBuyer: Type.Optional(BuyerSchema),
    buyer: Type.Optional(BuyerSchema),
    buyerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, { description: 'Contact information for the buyer.' }),
    ),
    buyerPrivateData: Type.Optional(PrivateDataSchema),
    deals: Type.Optional(
      Type.Array(DealSchema, {
        description:
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The name for the proposal.' })),
    isRenegotiating: Type.Optional(
      Type.Boolean({
        description: 'Output only. True if the proposal is being renegotiated.',
        readOnly: true,
      }),
    ),
    isSetupComplete: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True, if the buyside inventory setup is complete for this proposal.',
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
    notes: Type.Optional(
      Type.Array(NoteSchema, {
        description: 'Output only. The notes associated with this proposal.',
        readOnly: true,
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
    privateAuctionId: Type.Optional(
      Type.String({
        description:
          'Output only. Private auction ID if this proposal is a private auction proposal.',
        readOnly: true,
      }),
    ),
    proposalId: Type.Optional(
      Type.String({ description: 'Output only. The unique ID of the proposal.', readOnly: true }),
    ),
    proposalRevision: Type.Optional(
      Type.String({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      }),
    ),
    proposalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROPOSAL_STATE_UNSPECIFIED'),
          Type.Literal('PROPOSED'),
          Type.Literal('BUYER_ACCEPTED'),
          Type.Literal('SELLER_ACCEPTED'),
          Type.Literal('CANCELED'),
          Type.Literal('FINALIZED'),
        ],
        { description: 'Output only. The current state of the proposal.', readOnly: true },
      ),
    ),
    seller: Type.Optional(SellerSchema),
    sellerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Output only. Contact information for the seller.',
        readOnly: true,
      }),
    ),
    termsAndConditions: Type.Optional(
      Type.String({
        description:
          'Output only. The terms and conditions set by the publisher for this proposal.',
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
      "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
          Type.Literal('AMAZON_FIRETV'),
          Type.Literal('PLAYSTATION'),
          Type.Literal('XBOX'),
          Type.Literal('SAMSUNG_TV'),
          Type.Literal('AMAZON'),
          Type.Literal('OPPO'),
          Type.Literal('SAMSUNG'),
          Type.Literal('VIVO'),
          Type.Literal('XIAOMI'),
        ],
        { description: 'The app store the app belongs to.' },
      ),
    ),
    externalAppId: Type.Optional(
      Type.String({ description: 'The external ID for the app from its app store.' }),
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
    buyerPitchStatement: Type.Optional(
      Type.String({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      }),
    ),
    directDealsContact: Type.Optional(
      Type.String({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Name of the publisher profile.' })),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
      }),
    ),
    googlePlusUrl: Type.Optional(Type.String({ description: "URL to publisher's Google+ page." })),
    isParent: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
    overview: Type.Optional(Type.String({ description: 'Overview of the publisher.' })),
    programmaticDealsContact: Type.Optional(
      Type.String({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      }),
    ),
    publisherProfileId: Type.Optional(
      Type.String({ description: 'Unique ID for publisher profile.' }),
    ),
    rateCardInfoUrl: Type.Optional(Type.String({ description: 'URL to a publisher rate card.' })),
    samplePageUrl: Type.Optional(Type.String({ description: 'URL to a sample content page.' })),
    seller: Type.Optional(SellerSchema),
    topHeadlines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
      }),
    ),
  },
  {
    ref: 'PublisherProfile',
    description:
      'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
  },
)

export type PublisherProfile = Static<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'List pagination support' })),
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

export const PauseProposalDealsRequestSchema = Type.Object(
  {
    externalDealIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      }),
    ),
  },
  {
    ref: 'PauseProposalDealsRequest',
    description: 'Request message to pause serving for finalized deals.',
  },
)

export type PauseProposalDealsRequest = Static<typeof PauseProposalDealsRequestSchema>

export const PauseProposalRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      }),
    ),
  },
  {
    ref: 'PauseProposalRequest',
    description: 'Request message to pause serving for an already-finalized proposal.',
  },
)

export type PauseProposalRequest = Static<typeof PauseProposalRequestSchema>

export const RemoveDealAssociationRequestSchema = Type.Object(
  { association: Type.Optional(CreativeDealAssociationSchema) },
  {
    ref: 'RemoveDealAssociationRequest',
    description: 'A request for removing the association between a deal and a creative.',
  },
)

export type RemoveDealAssociationRequest = Static<typeof RemoveDealAssociationRequestSchema>

export const ResumeProposalDealsRequestSchema = Type.Object(
  {
    externalDealIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
      }),
    ),
  },
  {
    ref: 'ResumeProposalDealsRequest',
    description: 'Request message to resume (unpause) serving for already-finalized deals.',
  },
)

export type ResumeProposalDealsRequest = Static<typeof ResumeProposalDealsRequestSchema>

export const ResumeProposalRequestSchema = Type.Object(
  {},
  {
    ref: 'ResumeProposalRequest',
    description: 'Request message to resume (unpause) serving for an already-finalized proposal.',
  },
)

export type ResumeProposalRequest = Static<typeof ResumeProposalRequestSchema>

export const StopWatchingCreativeRequestSchema = Type.Object(
  {},
  {
    ref: 'StopWatchingCreativeRequest',
    description: 'A request for stopping notifications for changes to creative Status.',
  },
)

export type StopWatchingCreativeRequest = Static<typeof StopWatchingCreativeRequestSchema>

export const WatchCreativeRequestSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({
        description:
          'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
      }),
    ),
  },
  {
    ref: 'WatchCreativeRequest',
    description: 'A request for watching changes to creative Status.',
  },
)

export type WatchCreativeRequest = Static<typeof WatchCreativeRequestSchema>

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
