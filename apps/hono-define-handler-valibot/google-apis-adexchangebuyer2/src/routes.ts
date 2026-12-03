import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AbsoluteDateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        DateSchema,
        v.description(
          'The end date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or after start_date.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description(
          'The start date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or before end_date.',
        ),
      ),
    }),
  ),
  v.description(
    'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
  ),
)

export type AbsoluteDateRange = v.InferOutput<typeof AbsoluteDateRangeSchema>

export const AcceptProposalRequestSchema = v.pipe(
  v.partial(
    v.object({
      proposalRevision: v.pipe(
        v.string(),
        v.description('The last known client revision number of the proposal.'),
      ),
    }),
  ),
  v.description('Request to accept a proposal.'),
)

export type AcceptProposalRequest = v.InferOutput<typeof AcceptProposalRequestSchema>

export const AdSizeSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.description(
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
        ),
      ),
      sizeType: v.pipe(
        v.picklist(['SIZE_TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID']),
        v.description('The size type of the ad slot.'),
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

export const AdTechnologyProvidersSchema = v.pipe(
  v.partial(
    v.object({
      detectedProviderIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
        ),
      ),
      hasUnidentifiedProvider: v.pipe(
        v.boolean(),
        v.description(
          'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
        ),
      ),
    }),
  ),
  v.description('Detected ad technology provider information.'),
)

export type AdTechnologyProviders = v.InferOutput<typeof AdTechnologyProvidersSchema>

export const CreativeDealAssociationSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('The account the creative belongs to.')),
      creativeId: v.pipe(
        v.string(),
        v.description('The ID of the creative associated with the deal.'),
      ),
      dealsId: v.pipe(
        v.string(),
        v.description('The externalDealId for the deal associated with the creative.'),
      ),
    }),
  ),
  v.description('The association between a creative and a deal.'),
)

export type CreativeDealAssociation = v.InferOutput<typeof CreativeDealAssociationSchema>

export const AddDealAssociationRequestSchema = v.pipe(
  v.partial(
    v.object({
      association: v.pipe(
        CreativeDealAssociationSchema,
        v.description('The association between a creative and a deal that should be added.'),
      ),
    }),
  ),
  v.description('A request for associating a deal and a creative.'),
)

export type AddDealAssociationRequest = v.InferOutput<typeof AddDealAssociationRequestSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when this note was created.'),
        v.metadata({ readOnly: true }),
      ),
      creatorRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('Output only. The role of the person (buyer/seller) creating the note.'),
        v.metadata({ readOnly: true }),
      ),
      note: v.pipe(
        v.string(),
        v.description(
          'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      noteId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID for the note.'),
        v.metadata({ readOnly: true }),
      ),
      proposalRevision: v.pipe(
        v.string(),
        v.description('Output only. The revision number of the proposal when the note is created.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A proposal may be associated to several notes.'),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const AddNoteRequestSchema = v.pipe(
  v.partial(v.object({ note: v.pipe(NoteSchema, v.description('Details of the note to add.')) })),
  v.description('Request message for adding a note to a given proposal.'),
)

export type AddNoteRequest = v.InferOutput<typeof AddNoteRequestSchema>

export const AppContextSchema = v.pipe(
  v.partial(
    v.object({
      appTypes: v.pipe(
        v.array(v.picklist(['NATIVE', 'WEB'])),
        v.description('The app types this restriction applies to.'),
      ),
    }),
  ),
  v.description('Output only. The app type the restriction applies to for mobile device.'),
)

export type AppContext = v.InferOutput<typeof AppContextSchema>

export const AuctionContextSchema = v.pipe(
  v.partial(
    v.object({
      auctionTypes: v.pipe(
        v.array(v.picklist(['OPEN_AUCTION', 'DIRECT_DEALS'])),
        v.description('The auction types this restriction applies to.'),
      ),
    }),
  ),
  v.description('Output only. The auction type the restriction applies to.'),
)

export type AuctionContext = v.InferOutput<typeof AuctionContextSchema>

export const MetricValueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('The expected value of the metric.')),
      variance: v.pipe(
        v.string(),
        v.description(
          'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
        ),
      ),
    }),
  ),
  v.description(
    'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
  ),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const TimeIntervalSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp marking the end of the range (exclusive) for which data is included.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp marking the start of the range (inclusive) for which data is included.',
        ),
      ),
    }),
  ),
  v.description('An interval of time, with an absolute start and end.'),
)

export type TimeInterval = v.InferOutput<typeof TimeIntervalSchema>

export const RowDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      publisherIdentifier: v.pipe(
        v.string(),
        v.description(
          'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
        ),
      ),
      timeInterval: v.pipe(
        TimeIntervalSchema,
        v.description('The time interval that this row represents.'),
      ),
    }),
  ),
  v.description(
    'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
  ),
)

export type RowDimensions = v.InferOutput<typeof RowDimensionsSchema>

export const BidMetricsRowSchema = v.pipe(
  v.partial(
    v.object({
      bids: v.pipe(
        MetricValueSchema,
        v.description('The number of bids that Ad Exchange received from the buyer.'),
      ),
      bidsInAuction: v.pipe(
        MetricValueSchema,
        v.description('The number of bids that were permitted to compete in the auction.'),
      ),
      billedImpressions: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of bids for which the buyer was billed. Also called valid impressions as invalid impressions are not billed.',
        ),
      ),
      impressionsWon: v.pipe(
        MetricValueSchema,
        v.description('The number of bids that won the auction.'),
      ),
      measurableImpressions: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of bids for which the corresponding impression was measurable for viewability (as defined by Active View).',
        ),
      ),
      reachedQueries: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of bids that won the auction and also won the mediation waterfall (if any).',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
      viewableImpressions: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of bids for which the corresponding impression was viewable (as defined by Active View).',
        ),
      ),
    }),
  ),
  v.description(
    'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
  ),
)

export type BidMetricsRow = v.InferOutput<typeof BidMetricsRowSchema>

export const BidResponseWithoutBidsStatusRowSchema = v.pipe(
  v.partial(
    v.object({
      impressionCount: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions for which there was a bid response with the specified status.',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'RESPONSES_WITHOUT_BIDS',
          'RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT',
          'RESPONSES_WITHOUT_BIDS_FOR_DEAL',
        ]),
        v.description(
          'The status specifying why the bid responses were considered to have no applicable bids.',
        ),
      ),
    }),
  ),
  v.description(
    'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
  ),
)

export type BidResponseWithoutBidsStatusRow = v.InferOutput<
  typeof BidResponseWithoutBidsStatusRowSchema
>

export const BuyerSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Authorized Buyers account ID of the buyer.')),
    }),
  ),
  v.description(
    'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
  ),
)

export type Buyer = v.InferOutput<typeof BuyerSchema>

export const CalloutStatusRowSchema = v.pipe(
  v.partial(
    v.object({
      calloutStatusId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
        ),
      ),
      impressionCount: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions for which there was a bid request or bid response with the specified callout status.',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
    }),
  ),
  v.description(
    'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
  ),
)

export type CalloutStatusRow = v.InferOutput<typeof CalloutStatusRowSchema>

export const CancelNegotiationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to cancel an ongoing negotiation.'),
)

export type CancelNegotiationRequest = v.InferOutput<typeof CancelNegotiationRequestSchema>

export const ClientSchema = v.pipe(
  v.partial(
    v.object({
      clientAccountId: v.pipe(
        v.string(),
        v.description(
          'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
        ),
      ),
      clientName: v.pipe(
        v.string(),
        v.description(
          'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
        ),
      ),
      entityId: v.pipe(
        v.string(),
        v.description(
          'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
        ),
      ),
      entityName: v.pipe(
        v.string(),
        v.description(
          'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
        ),
      ),
      entityType: v.pipe(
        v.picklist([
          'ENTITY_TYPE_UNSPECIFIED',
          'ADVERTISER',
          'BRAND',
          'AGENCY',
          'ENTITY_TYPE_UNCLASSIFIED',
        ]),
        v.description(
          'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
        ),
      ),
      partnerClientId: v.pipe(
        v.string(),
        v.description(
          'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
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
          'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
        ),
      ),
      status: v.pipe(
        v.picklist(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']),
        v.description('The status of the client buyer.'),
      ),
      visibleToSeller: v.pipe(
        v.boolean(),
        v.description('Whether the client buyer will be visible to sellers.'),
      ),
    }),
  ),
  v.description(
    'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
  ),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientUserSchema = v.pipe(
  v.partial(
    v.object({
      clientAccountId: v.pipe(
        v.string(),
        v.description(
          'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          "User's email address. The value of this field is ignored in an update operation.",
        ),
      ),
      status: v.pipe(
        v.picklist(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED']),
        v.description('The status of the client user.'),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
        ),
      ),
    }),
  ),
  v.description(
    'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
  ),
)

export type ClientUser = v.InferOutput<typeof ClientUserSchema>

export const ClientUserInvitationSchema = v.pipe(
  v.partial(
    v.object({
      clientAccountId: v.pipe(
        v.string(),
        v.description(
          'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
        ),
      ),
      invitationId: v.pipe(
        v.string(),
        v.description(
          'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
        ),
      ),
    }),
  ),
  v.description(
    'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
  ),
)

export type ClientUserInvitation = v.InferOutput<typeof ClientUserInvitationSchema>

export const CompleteSetupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for indicating that the proposal's setup step is complete."),
)

export type CompleteSetupRequest = v.InferOutput<typeof CompleteSetupRequestSchema>

export const ContactInformationSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Email address for the contact.')),
      name: v.pipe(v.string(), v.description('The name of the contact.')),
    }),
  ),
  v.description('Contains information on how a buyer or seller can be reached.'),
)

export type ContactInformation = v.InferOutput<typeof ContactInformationSchema>

export const LocationContextSchema = v.pipe(
  v.partial(
    v.object({
      geoCriteriaIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
        ),
      ),
    }),
  ),
  v.description('Output only. The Geo criteria the restriction applies to.'),
)

export type LocationContext = v.InferOutput<typeof LocationContextSchema>

export const PlatformContextSchema = v.pipe(
  v.partial(
    v.object({
      platforms: v.pipe(
        v.array(v.picklist(['DESKTOP', 'ANDROID', 'IOS'])),
        v.description('The platforms this restriction applies to.'),
      ),
    }),
  ),
  v.description('Output only. The type of platform the restriction applies to.'),
)

export type PlatformContext = v.InferOutput<typeof PlatformContextSchema>

export const SecurityContextSchema = v.pipe(
  v.partial(
    v.object({
      securities: v.pipe(
        v.array(v.picklist(['INSECURE', 'SSL'])),
        v.description('The security types in this context.'),
      ),
    }),
  ),
  v.description('Output only. A security context.'),
)

export type SecurityContext = v.InferOutput<typeof SecurityContextSchema>

export const ServingContextSchema = v.pipe(
  v.partial(
    v.object({
      all: v.pipe(v.literal('SIMPLE_CONTEXT'), v.description('Matches all contexts.')),
      appType: v.pipe(
        AppContextSchema,
        v.description('Matches impressions for a particular app type.'),
      ),
      auctionType: v.pipe(
        AuctionContextSchema,
        v.description('Matches impressions for a particular auction type.'),
      ),
      location: v.pipe(
        LocationContextSchema,
        v.description(
          'Matches impressions coming from users *or* publishers in a specific location.',
        ),
      ),
      platform: v.pipe(
        PlatformContextSchema,
        v.description('Matches impressions coming from a particular platform.'),
      ),
      securityType: v.pipe(
        SecurityContextSchema,
        v.description('Matches impressions for a particular security type.'),
      ),
    }),
  ),
  v.description('The serving context for this restriction.'),
)

export type ServingContext = v.InferOutput<typeof ServingContextSchema>

export const CorrectionSchema = v.pipe(
  v.partial(
    v.object({
      contexts: v.pipe(
        v.array(ServingContextSchema),
        v.description('The contexts for the correction.'),
      ),
      details: v.pipe(
        v.array(v.string()),
        v.description('Additional details about what was corrected.'),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of correction that was applied to the creative.'),
      ),
    }),
  ),
  v.description('Output only. Shows any corrections that were applied to this creative.'),
)

export type Correction = v.InferOutput<typeof CorrectionSchema>

export const HtmlContentSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the HTML snippet in pixels.'),
      ),
      snippet: v.pipe(
        v.string(),
        v.description('The HTML snippet that displays the ad when inserted in the web page.'),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the HTML snippet in pixels.'),
      ),
    }),
  ),
  v.description('HTML content for a creative.'),
)

export type HtmlContent = v.InferOutput<typeof HtmlContentSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Image height in pixels.'),
      ),
      url: v.pipe(v.string(), v.description('The URL of the image.')),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Image width in pixels.'),
      ),
    }),
  ),
  v.description(
    'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
  ),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const NativeContentSchema = v.pipe(
  v.partial(
    v.object({
      advertiserName: v.pipe(
        v.string(),
        v.description('The name of the advertiser or sponsor, to be displayed in the ad creative.'),
      ),
      appIcon: v.pipe(ImageSchema, v.description('The app icon, for app download ads.')),
      body: v.pipe(v.string(), v.description('A long description of the ad.')),
      callToAction: v.pipe(
        v.string(),
        v.description('A label for the button that the user is supposed to click.'),
      ),
      clickLinkUrl: v.pipe(
        v.string(),
        v.description('The URL that the browser/SDK will load when the user clicks the ad.'),
      ),
      clickTrackingUrl: v.pipe(v.string(), v.description('The URL to use for click tracking.')),
      headline: v.pipe(v.string(), v.description('A short title for the ad.')),
      image: v.pipe(ImageSchema, v.description('A large image.')),
      logo: v.pipe(ImageSchema, v.description("A smaller image, for the advertiser's logo.")),
      priceDisplayText: v.pipe(
        v.string(),
        v.description('The price of the promoted app including currency info.'),
      ),
      starRating: v.pipe(
        v.number(),
        v.description('The app rating in the app store. Must be in the range [0-5].'),
      ),
      storeUrl: v.pipe(
        v.string(),
        v.description('The URL to the app store to purchase/download the promoted app.'),
      ),
      videoUrl: v.pipe(v.string(), v.description('The URL to fetch a native video ad.')),
    }),
  ),
  v.description('Native content for a creative.'),
)

export type NativeContent = v.InferOutput<typeof NativeContentSchema>

export const DisapprovalSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.array(v.string()),
        v.description('Additional details about the reason for disapproval.'),
      ),
      reason: v.pipe(
        v.picklist([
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
        ]),
        v.description('The categorized reason for disapproval.'),
      ),
    }),
  ),
  v.description('Output only. The reason and details for a disapproval.'),
)

export type Disapproval = v.InferOutput<typeof DisapprovalSchema>

export const ServingRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      contexts: v.pipe(
        v.array(ServingContextSchema),
        v.description('The contexts for the restriction.'),
      ),
      disapproval: v.pipe(
        DisapprovalSchema,
        v.description(
          'Disapproval bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method.',
        ),
      ),
      disapprovalReasons: v.pipe(
        v.array(DisapprovalSchema),
        v.description(
          'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
        ),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'DISAPPROVAL', 'PENDING_REVIEW']),
        v.description(
          'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
        ),
      ),
    }),
  ),
  v.description(
    'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
  ),
)

export type ServingRestriction = v.InferOutput<typeof ServingRestrictionSchema>

export const VideoContentSchema = v.pipe(
  v.partial(
    v.object({
      videoUrl: v.pipe(v.string(), v.description('The URL to fetch a video ad.')),
      videoVastXml: v.pipe(
        v.string(),
        v.description(
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
        ),
      ),
    }),
  ),
  v.description('Video content for a creative.'),
)

export type VideoContent = v.InferOutput<typeof VideoContentSchema>

export const CreativeSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
        ),
      ),
      adChoicesDestinationUrl: v.pipe(
        v.string(),
        v.description('The link to AdChoices destination page.'),
      ),
      adTechnologyProviders: v.pipe(
        AdTechnologyProvidersSchema,
        v.description('Output only. The detected ad technology providers.'),
      ),
      advertiserName: v.pipe(
        v.string(),
        v.description('The name of the company being advertised in the creative.'),
      ),
      agencyId: v.pipe(v.string(), v.description('The agency ID for this creative.')),
      apiUpdateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of the creative through the API.'),
      ),
      attributes: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description(
          'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
        ),
      ),
      clickThroughUrls: v.pipe(
        v.array(v.string()),
        v.description('The set of destination URLs for the creative.'),
      ),
      corrections: v.pipe(
        v.array(CorrectionSchema),
        v.description('Output only. Shows any corrections that were applied to this creative.'),
      ),
      creativeId: v.pipe(
        v.string(),
        v.description(
          'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
        ),
      ),
      dealsStatus: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'NOT_CHECKED',
          'CONDITIONALLY_APPROVED',
          'APPROVED',
          'DISAPPROVED',
          'PENDING_REVIEW',
          'STATUS_TYPE_UNSPECIFIED',
        ]),
        v.description(
          "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
        ),
      ),
      declaredClickThroughUrls: v.pipe(
        v.array(v.string()),
        v.description('The set of declared destination URLs for the creative.'),
      ),
      detectedAdvertiserIds: v.pipe(
        v.array(v.string()),
        v.description('Output only. Detected advertiser IDs, if any.'),
      ),
      detectedDomains: v.pipe(
        v.array(v.string()),
        v.description('Output only. The detected domains for this creative.'),
      ),
      detectedLanguages: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
        ),
      ),
      detectedProductCategories: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
        ),
      ),
      detectedSensitiveCategories: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
        ),
      ),
      html: v.pipe(HtmlContentSchema, v.description('An HTML creative.')),
      impressionTrackingUrls: v.pipe(
        v.array(v.string()),
        v.description('The set of URLs to be called to record an impression.'),
      ),
      native: v.pipe(NativeContentSchema, v.description('A native creative.')),
      openAuctionStatus: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'NOT_CHECKED',
          'CONDITIONALLY_APPROVED',
          'APPROVED',
          'DISAPPROVED',
          'PENDING_REVIEW',
          'STATUS_TYPE_UNSPECIFIED',
        ]),
        v.description(
          "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
        ),
      ),
      restrictedCategories: v.pipe(
        v.array(v.picklist(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])),
        v.description(
          'All restricted categories for the ads that may be shown from this creative.',
        ),
      ),
      servingRestrictions: v.pipe(
        v.array(ServingRestrictionSchema),
        v.description(
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
        ),
      ),
      vendorIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The version of this creative.'),
      ),
      video: v.pipe(VideoContentSchema, v.description('A video creative.')),
    }),
  ),
  v.description('A creative and its classification data.'),
)

export type Creative = v.InferOutput<typeof CreativeSchema>

export const CreativeSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      creativeCompanionSizes: v.pipe(
        v.array(AdSizeSchema),
        v.description('Companion sizes may be filled in only when this is a video creative.'),
      ),
      creativeSize: v.pipe(AdSizeSchema, v.description('The size of the creative.')),
    }),
  ),
  v.description(
    'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
  ),
)

export type CreativeSpecification = v.InferOutput<typeof CreativeSpecificationSchema>

export const CreativeRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      creativeFormat: v.pipe(
        v.picklist(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO']),
        v.description('The format of the environment that the creatives will be displayed in.'),
      ),
      creativeSpecifications: v.array(CreativeSpecificationSchema),
      skippableAdType: v.pipe(
        v.picklist([
          'SKIPPABLE_AD_TYPE_UNSPECIFIED',
          'SKIPPABLE',
          'INSTREAM_SELECT',
          'NOT_SKIPPABLE',
        ]),
        v.description('Skippable video ads allow viewers to skip ads after 5 seconds.'),
      ),
    }),
  ),
  v.description(
    "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
  ),
)

export type CreativeRestrictions = v.InferOutput<typeof CreativeRestrictionsSchema>

export const SizeSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the creative.'),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the creative'),
      ),
    }),
  ),
  v.description(
    'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
  ),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const CreativeSizeSchema = v.pipe(
  v.partial(
    v.object({
      allowedFormats: v.pipe(
        v.array(v.picklist(['UNKNOWN', 'AUDIO'])),
        v.description(
          'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
        ),
      ),
      companionSizes: v.pipe(
        v.array(SizeSchema),
        v.description(
          'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
        ),
      ),
      creativeSizeType: v.pipe(
        v.picklist([
          'CREATIVE_SIZE_TYPE_UNSPECIFIED',
          'REGULAR',
          'INTERSTITIAL',
          'VIDEO',
          'NATIVE',
        ]),
        v.description('The creative size type.'),
      ),
      nativeTemplate: v.pipe(
        v.picklist([
          'UNKNOWN_NATIVE_TEMPLATE',
          'NATIVE_CONTENT_AD',
          'NATIVE_APP_INSTALL_AD',
          'NATIVE_VIDEO_CONTENT_AD',
          'NATIVE_VIDEO_APP_INSTALL_AD',
        ]),
        v.description(
          'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
        ),
      ),
      size: v.pipe(
        SizeSchema,
        v.description(
          'For regular or video creative size type, specifies the size of the creative',
        ),
      ),
      skippableAdType: v.pipe(
        v.picklist([
          'SKIPPABLE_AD_TYPE_UNSPECIFIED',
          'GENERIC',
          'INSTREAM_SELECT',
          'NOT_SKIPPABLE',
        ]),
        v.description(
          'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
        ),
      ),
    }),
  ),
  v.description('Specifies the size of the creative.'),
)

export type CreativeSize = v.InferOutput<typeof CreativeSizeSchema>

export const CreativeStatusRowSchema = v.pipe(
  v.partial(
    v.object({
      bidCount: v.pipe(
        MetricValueSchema,
        v.description('The number of bids with the specified status.'),
      ),
      creativeStatusId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
    }),
  ),
  v.description(
    'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
  ),
)

export type CreativeStatusRow = v.InferOutput<typeof CreativeStatusRowSchema>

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
    'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
  ),
)

export type CriteriaTargeting = v.InferOutput<typeof CriteriaTargetingSchema>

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
        v.description('The day of the week to target. If unspecified, applicable to all days.'),
      ),
      endTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'The ending time of the day for the ad to show (minute level granularity). The end time is exclusive. This field is not available for filtering in PQL queries.',
        ),
      ),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description(
          'The starting time of day for the ad to show (minute level granularity). The start time is inclusive. This field is not available for filtering in PQL queries.',
        ),
      ),
    }),
  ),
  v.description(
    'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
  ),
)

export type DayPart = v.InferOutput<typeof DayPartSchema>

export const DayPartTargetingSchema = v.pipe(
  v.partial(
    v.object({
      dayParts: v.pipe(
        v.array(DayPartSchema),
        v.description('A list of day part targeting criterion.'),
      ),
      timeZoneType: v.pipe(
        v.picklist(['TIME_ZONE_SOURCE_UNSPECIFIED', 'PUBLISHER', 'USER']),
        v.description('The timezone to use for interpreting the day part targeting.'),
      ),
    }),
  ),
  v.description('Specifies the day part targeting criteria.'),
)

export type DayPartTargeting = v.InferOutput<typeof DayPartTargetingSchema>

export const PrivateDataSchema = v.pipe(
  v.partial(
    v.object({
      referenceId: v.pipe(
        v.string(),
        v.description(
          'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
        ),
      ),
    }),
  ),
  v.description('Buyers are allowed to store certain types of private data in a proposal/deal.'),
)

export type PrivateData = v.InferOutput<typeof PrivateDataSchema>

export const DealPauseStatusSchema = v.pipe(
  v.partial(
    v.object({
      buyerPauseReason: v.pipe(
        v.string(),
        v.description("The buyer's reason for pausing, if the buyer paused the deal."),
      ),
      firstPausedBy: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('The role of the person who first paused this deal.'),
      ),
      hasBuyerPaused: v.pipe(
        v.boolean(),
        v.description('True, if the buyer has paused the deal unilaterally.'),
      ),
      hasSellerPaused: v.pipe(
        v.boolean(),
        v.description('True, if the seller has paused the deal unilaterally.'),
      ),
      sellerPauseReason: v.pipe(
        v.string(),
        v.description("The seller's reason for pausing, if the seller paused the deal."),
      ),
    }),
  ),
  v.description(
    'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
  ),
)

export type DealPauseStatus = v.InferOutput<typeof DealPauseStatusSchema>

export const DealServingMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dealPauseStatus: v.pipe(
        DealPauseStatusSchema,
        v.description('Output only. Tracks which parties (if any) have paused a deal.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message captures metadata about the serving status of a deal.'),
)

export type DealServingMetadata = v.InferOutput<typeof DealServingMetadataSchema>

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
      pricingType: v.pipe(
        v.picklist(['PRICING_TYPE_UNSPECIFIED', 'COST_PER_MILLE', 'COST_PER_DAY']),
        v.description('The pricing type for the deal/product. (default: CPM)'),
      ),
    }),
  ),
  v.description('Represents a price and a pricing type for a product / deal.'),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const PricePerBuyerSchema = v.pipe(
  v.partial(
    v.object({
      advertiserIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
        ),
      ),
      buyer: v.pipe(
        BuyerSchema,
        v.description(
          "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
        ),
      ),
      price: v.pipe(PriceSchema, v.description('The specified price.')),
    }),
  ),
  v.description(
    'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
  ),
)

export type PricePerBuyer = v.InferOutput<typeof PricePerBuyerSchema>

export const GuaranteedFixedPriceTermsSchema = v.pipe(
  v.partial(
    v.object({
      fixedPrices: v.pipe(
        v.array(PricePerBuyerSchema),
        v.description('Fixed price for the specified buyer.'),
      ),
      guaranteedImpressions: v.pipe(
        v.string(),
        v.description(
          'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
        ),
      ),
      guaranteedLooks: v.pipe(
        v.string(),
        v.description('Count of guaranteed looks. Required for deal, optional for product.'),
      ),
      impressionCap: v.pipe(
        v.string(),
        v.description(
          'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
        ),
      ),
      minimumDailyLooks: v.pipe(
        v.string(),
        v.description('Daily minimum looks for CPD deal types.'),
      ),
      percentShareOfVoice: v.pipe(
        v.string(),
        v.description(
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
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
  v.description('Terms for Programmatic Guaranteed Deals.'),
)

export type GuaranteedFixedPriceTerms = v.InferOutput<typeof GuaranteedFixedPriceTermsSchema>

export const NonGuaranteedAuctionTermsSchema = v.pipe(
  v.partial(
    v.object({
      autoOptimizePrivateAuction: v.pipe(
        v.boolean(),
        v.description(
          'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
        ),
      ),
      reservePricesPerBuyer: v.pipe(
        v.array(PricePerBuyerSchema),
        v.description('Reserve price for the specified buyer.'),
      ),
    }),
  ),
  v.description(
    'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
  ),
)

export type NonGuaranteedAuctionTerms = v.InferOutput<typeof NonGuaranteedAuctionTermsSchema>

export const NonGuaranteedFixedPriceTermsSchema = v.pipe(
  v.partial(
    v.object({
      fixedPrices: v.pipe(
        v.array(PricePerBuyerSchema),
        v.description('Fixed price for the specified buyer.'),
      ),
    }),
  ),
  v.description('Terms for Preferred Deals.'),
)

export type NonGuaranteedFixedPriceTerms = v.InferOutput<typeof NonGuaranteedFixedPriceTermsSchema>

export const DealTermsSchema = v.pipe(
  v.partial(
    v.object({
      brandingType: v.pipe(
        v.picklist(['BRANDING_TYPE_UNSPECIFIED', 'BRANDED', 'SEMI_TRANSPARENT']),
        v.description('Visibility of the URL in bid requests. (default: BRANDED)'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Publisher provided description for the terms.'),
      ),
      estimatedGrossSpend: v.pipe(
        PriceSchema,
        v.description(
          'Non-binding estimate of the estimated gross spend for this deal. Can be set by buyer or seller.',
        ),
      ),
      estimatedImpressionsPerDay: v.pipe(
        v.string(),
        v.description(
          'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
        ),
      ),
      guaranteedFixedPriceTerms: v.pipe(
        GuaranteedFixedPriceTermsSchema,
        v.description('The terms for guaranteed fixed price deals.'),
      ),
      nonGuaranteedAuctionTerms: v.pipe(
        NonGuaranteedAuctionTermsSchema,
        v.description('The terms for non-guaranteed auction deals.'),
      ),
      nonGuaranteedFixedPriceTerms: v.pipe(
        NonGuaranteedFixedPriceTermsSchema,
        v.description('The terms for non-guaranteed fixed price deals.'),
      ),
      sellerTimeZone: v.pipe(
        v.string(),
        v.description(
          'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
        ),
      ),
    }),
  ),
  v.description(
    'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
  ),
)

export type DealTerms = v.InferOutput<typeof DealTermsSchema>

export const FrequencyCapSchema = v.pipe(
  v.partial(
    v.object({
      maxImpressions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of impressions that can be served to a user within the specified time period.',
        ),
      ),
      numTimeUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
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
    }),
  ),
  v.description('Frequency cap.'),
)

export type FrequencyCap = v.InferOutput<typeof FrequencyCapSchema>

export const DeliveryControlSchema = v.pipe(
  v.partial(
    v.object({
      creativeBlockingLevel: v.pipe(
        v.picklist([
          'CREATIVE_BLOCKING_LEVEL_UNSPECIFIED',
          'PUBLISHER_BLOCKING_RULES',
          'ADX_POLICY_BLOCKING_ONLY',
        ]),
        v.description('Output only. Specified the creative blocking levels to be applied.'),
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
      frequencyCaps: v.pipe(
        v.array(FrequencyCapSchema),
        v.description('Output only. Specifies any frequency caps.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message contains details about how the deals will be paced.'),
)

export type DeliveryControl = v.InferOutput<typeof DeliveryControlSchema>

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
  v.description(
    'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
  ),
)

export type InventorySizeTargeting = v.InferOutput<typeof InventorySizeTargetingSchema>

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
    'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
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

export const UrlTargetingSchema = v.pipe(
  v.partial(
    v.object({
      excludedUrls: v.pipe(v.array(v.string()), v.description('A list of URLs to be excluded.')),
      targetedUrls: v.pipe(v.array(v.string()), v.description('A list of URLs to be included.')),
    }),
  ),
  v.description(
    "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  ),
)

export type UrlTargeting = v.InferOutput<typeof UrlTargetingSchema>

export const PlacementTargetingSchema = v.pipe(
  v.partial(
    v.object({
      mobileApplicationTargeting: v.pipe(
        MobileApplicationTargetingSchema,
        v.description(
          "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
        ),
      ),
      urlTargeting: v.pipe(UrlTargetingSchema, v.description('URLs to be included/excluded.')),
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
          'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
        ),
      ),
      targetedPositionTypes: v.pipe(
        v.array(v.picklist(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL'])),
        v.description(
          'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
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
      geoTargeting: v.pipe(
        CriteriaTargetingSchema,
        v.description('Geo criteria IDs to be included/excluded.'),
      ),
      inventorySizeTargeting: v.pipe(
        InventorySizeTargetingSchema,
        v.description('Inventory sizes to be included/excluded.'),
      ),
      placementTargeting: v.pipe(
        PlacementTargetingSchema,
        v.description('Placement targeting information, for example, URL, mobile applications.'),
      ),
      technologyTargeting: v.pipe(
        TechnologyTargetingSchema,
        v.description(
          'Technology targeting information, for example, operating system, device category.',
        ),
      ),
      videoTargeting: v.pipe(VideoTargetingSchema, v.description('Video targeting information.')),
    }),
  ),
  v.description(
    'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  ),
)

export type MarketplaceTargeting = v.InferOutput<typeof MarketplaceTargetingSchema>

export const TargetingValueSchema = v.pipe(
  v.partial(
    v.object({
      creativeSizeValue: v.pipe(
        CreativeSizeSchema,
        v.description(
          'The creative size value to include/exclude. Filled in when key = GOOG_CREATIVE_SIZE',
        ),
      ),
      dayPartTargetingValue: v.pipe(
        DayPartTargetingSchema,
        v.description(
          'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING. The definition of this targeting is derived from the structure used by Ad Manager.',
        ),
      ),
      longValue: v.pipe(v.string(), v.description('The long value to include/exclude.')),
      stringValue: v.pipe(v.string(), v.description('The string value to include/exclude.')),
    }),
  ),
  v.description('A polymorphic targeting value used as part of Shared Targeting.'),
)

export type TargetingValue = v.InferOutput<typeof TargetingValueSchema>

export const TargetingCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      exclusions: v.pipe(
        v.array(TargetingValueSchema),
        v.description(
          "The list of values to exclude from targeting. Each value is AND'd together.",
        ),
      ),
      inclusions: v.pipe(
        v.array(TargetingValueSchema),
        v.description(
          "The list of value to include as part of the targeting. Each value is OR'd together.",
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
        ),
      ),
    }),
  ),
  v.description(
    'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
  ),
)

export type TargetingCriteria = v.InferOutput<typeof TargetingCriteriaSchema>

export const DealSchema = v.pipe(
  v.partial(
    v.object({
      availableEndTime: v.pipe(
        v.string(),
        v.description(
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
        ),
      ),
      availableStartTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
        ),
      ),
      buyerPrivateData: v.pipe(
        PrivateDataSchema,
        v.description('Buyer private data (hidden from seller).'),
      ),
      createProductId: v.pipe(
        v.string(),
        v.description(
          'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      createProductRevision: v.pipe(
        v.string(),
        v.description(
          'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time of the deal creation.'),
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
      creativeRestrictions: v.pipe(
        CreativeRestrictionsSchema,
        v.description(
          'Output only. Restricitions about the creatives associated with the deal (for example, size) This is available for Programmatic Guaranteed/Preferred Deals in Ad Manager.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creativeSafeFrameCompatibility: v.pipe(
        v.picklist(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
        v.description('Output only. Specifies whether the creative is safeFrame compatible.'),
        v.metadata({ readOnly: true }),
      ),
      dealId: v.pipe(
        v.string(),
        v.description('Output only. A unique deal ID for the deal (server-assigned).'),
        v.metadata({ readOnly: true }),
      ),
      dealServingMetadata: v.pipe(
        DealServingMetadataSchema,
        v.description('Output only. Metadata about the serving status of this deal.'),
        v.metadata({ readOnly: true }),
      ),
      dealTerms: v.pipe(DealTermsSchema, v.description('The negotiable terms of the deal.')),
      deliveryControl: v.pipe(
        DeliveryControlSchema,
        v.description(
          'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description for the deal terms.')),
      displayName: v.pipe(v.string(), v.description('The name of the deal.')),
      externalDealId: v.pipe(
        v.string(),
        v.description(
          'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isSetupComplete: v.pipe(
        v.boolean(),
        v.description(
          'Output only. True, if the buyside inventory setup is complete for this deal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      programmaticCreativeSource: v.pipe(
        v.picklist(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER']),
        v.description(
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      proposalId: v.pipe(
        v.string(),
        v.description('Output only. ID of the proposal that this deal is part of.'),
        v.metadata({ readOnly: true }),
      ),
      sellerContacts: v.pipe(
        v.array(ContactInformationSchema),
        v.description('Output only. Seller contact information for the deal.'),
        v.metadata({ readOnly: true }),
      ),
      syndicationProduct: v.pipe(
        v.picklist(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES']),
        v.description(
          'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      targeting: v.pipe(
        MarketplaceTargetingSchema,
        v.description('Output only. Specifies the subset of inventory targeted by the deal.'),
        v.metadata({ readOnly: true }),
      ),
      targetingCriterion: v.pipe(
        v.array(TargetingCriteriaSchema),
        v.description(
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the deal was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      webPropertyCode: v.pipe(
        v.string(),
        v.description('The web property code for the seller copied over from the product.'),
      ),
    }),
  ),
  v.description(
    'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  ),
)

export type Deal = v.InferOutput<typeof DealSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const RealtimeTimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      startTimestamp: v.pipe(
        v.string(),
        v.description('The start timestamp of the real-time RTB metrics aggregation.'),
      ),
    }),
  ),
  v.description(
    'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
  ),
)

export type RealtimeTimeRange = v.InferOutput<typeof RealtimeTimeRangeSchema>

export const RelativeDateRangeSchema = v.pipe(
  v.partial(
    v.object({
      durationDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
        ),
      ),
      offsetDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
        ),
      ),
    }),
  ),
  v.description(
    'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
  ),
)

export type RelativeDateRange = v.InferOutput<typeof RelativeDateRangeSchema>

export const FilterSetSchema = v.pipe(
  v.partial(
    v.object({
      absoluteDateRange: v.pipe(
        AbsoluteDateRangeSchema,
        v.description(
          'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
        ),
      ),
      breakdownDimensions: v.pipe(
        v.array(v.picklist(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER'])),
        v.description(
          'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
        ),
      ),
      creativeId: v.pipe(
        v.string(),
        v.description(
          'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
        ),
      ),
      dealId: v.pipe(
        v.string(),
        v.description(
          'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
        ),
      ),
      environment: v.pipe(
        v.picklist(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP']),
        v.description('The environment on which to filter; optional.'),
      ),
      format: v.pipe(
        v.picklist([
          'FORMAT_UNSPECIFIED',
          'NATIVE_DISPLAY',
          'NATIVE_VIDEO',
          'NON_NATIVE_DISPLAY',
          'NON_NATIVE_VIDEO',
        ]),
        v.description('Creative format bidded on or allowed to bid on, can be empty.'),
      ),
      formats: v.pipe(
        v.array(
          v.picklist([
            'FORMAT_UNSPECIFIED',
            'NATIVE_DISPLAY',
            'NATIVE_VIDEO',
            'NON_NATIVE_DISPLAY',
            'NON_NATIVE_VIDEO',
          ]),
        ),
        v.description(
          'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
        ),
      ),
      platforms: v.pipe(
        v.array(v.picklist(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE'])),
        v.description(
          'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
        ),
      ),
      publisherIdentifiers: v.pipe(
        v.array(v.string()),
        v.description(
          'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
        ),
      ),
      realtimeTimeRange: v.pipe(
        RealtimeTimeRangeSchema,
        v.description(
          'An open-ended realtime time range, defined by the aggregation start timestamp.',
        ),
      ),
      relativeDateRange: v.pipe(
        RelativeDateRangeSchema,
        v.description(
          'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
        ),
      ),
      sellerNetworkIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
        ),
      ),
      timeSeriesGranularity: v.pipe(
        v.picklist(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY']),
        v.description(
          'The granularity of time intervals if a time series breakdown is preferred; optional.',
        ),
      ),
    }),
  ),
  v.description(
    'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
  ),
)

export type FilterSet = v.InferOutput<typeof FilterSetSchema>

export const FilteredBidCreativeRowSchema = v.pipe(
  v.partial(
    v.object({
      bidCount: v.pipe(
        MetricValueSchema,
        v.description('The number of bids with the specified creative.'),
      ),
      creativeId: v.pipe(v.string(), v.description('The ID of the creative.')),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
    }),
  ),
  v.description(
    'The number of filtered bids with the specified dimension values that have the specified creative.',
  ),
)

export type FilteredBidCreativeRow = v.InferOutput<typeof FilteredBidCreativeRowSchema>

export const FilteredBidDetailRowSchema = v.pipe(
  v.partial(
    v.object({
      bidCount: v.pipe(
        MetricValueSchema,
        v.description('The number of bids with the specified detail.'),
      ),
      detail: v.pipe(
        v.string(),
        v.description(
          'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
        ),
      ),
      detailId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
    }),
  ),
  v.description(
    'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
  ),
)

export type FilteredBidDetailRow = v.InferOutput<typeof FilteredBidDetailRowSchema>

export const ImpressionMetricsRowSchema = v.pipe(
  v.partial(
    v.object({
      availableImpressions: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions available to the buyer on Ad Exchange. In some cases this value may be unavailable.',
        ),
      ),
      bidRequests: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions for which Ad Exchange sent the buyer a bid request.',
        ),
      ),
      inventoryMatches: v.pipe(
        MetricValueSchema,
        v.description("The number of impressions that match the buyer's inventory pretargeting."),
      ),
      responsesWithBids: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions for which Ad Exchange received a response from the buyer that contained at least one applicable bid.',
        ),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
      successfulResponses: v.pipe(
        MetricValueSchema,
        v.description(
          'The number of impressions for which the buyer successfully sent a response to Ad Exchange.',
        ),
      ),
    }),
  ),
  v.description(
    'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
  ),
)

export type ImpressionMetricsRow = v.InferOutput<typeof ImpressionMetricsRowSchema>

export const ListBidMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      bidMetricsRows: v.pipe(
        v.array(BidMetricsRowSchema),
        v.description('List of rows, each containing a set of bid metrics.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for listing the metrics that are measured in number of bids.'),
)

export type ListBidMetricsResponse = v.InferOutput<typeof ListBidMetricsResponseSchema>

export const ListBidResponseErrorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      calloutStatusRows: v.pipe(
        v.array(CalloutStatusRowSchema),
        v.description('List of rows, with counts of bid responses aggregated by callout status.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all reasons that bid responses resulted in an error.',
  ),
)

export type ListBidResponseErrorsResponse = v.InferOutput<
  typeof ListBidResponseErrorsResponseSchema
>

export const ListBidResponsesWithoutBidsResponseSchema = v.pipe(
  v.partial(
    v.object({
      bidResponseWithoutBidsStatusRows: v.pipe(
        v.array(BidResponseWithoutBidsStatusRowSchema),
        v.description(
          'List of rows, with counts of bid responses without bids aggregated by status.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
  ),
)

export type ListBidResponsesWithoutBidsResponse = v.InferOutput<
  typeof ListBidResponsesWithoutBidsResponseSchema
>

export const ListClientUserInvitationsResponseSchema = v.partial(
  v.object({
    invitations: v.pipe(
      v.array(ClientUserInvitationSchema),
      v.description('The returned list of client users.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListClientUserInvitationsResponse = v.InferOutput<
  typeof ListClientUserInvitationsResponseSchema
>

export const ListClientUsersResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
      ),
    ),
    users: v.pipe(v.array(ClientUserSchema), v.description('The returned list of client users.')),
  }),
)

export type ListClientUsersResponse = v.InferOutput<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = v.partial(
  v.object({
    clients: v.pipe(v.array(ClientSchema), v.description('The returned list of clients.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
      ),
    ),
  }),
)

export type ListClientsResponse = v.InferOutput<typeof ListClientsResponseSchema>

export const ListCreativeStatusBreakdownByCreativeResponseSchema = v.pipe(
  v.partial(
    v.object({
      filteredBidCreativeRows: v.pipe(
        v.array(FilteredBidCreativeRowSchema),
        v.description(
          'List of rows, with counts of bids with a given creative status aggregated by creative.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all creatives associated with a given filtered bid reason.',
  ),
)

export type ListCreativeStatusBreakdownByCreativeResponse = v.InferOutput<
  typeof ListCreativeStatusBreakdownByCreativeResponseSchema
>

export const ListCreativeStatusBreakdownByDetailResponseSchema = v.pipe(
  v.partial(
    v.object({
      detailType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of detail that the detail IDs represent.'),
      ),
      filteredBidDetailRows: v.pipe(
        v.array(FilteredBidDetailRowSchema),
        v.description(
          'List of rows, with counts of bids with a given creative status aggregated by detail.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all details associated with a given filtered bid reason.',
  ),
)

export type ListCreativeStatusBreakdownByDetailResponse = v.InferOutput<
  typeof ListCreativeStatusBreakdownByDetailResponseSchema
>

export const ListCreativesResponseSchema = v.pipe(
  v.partial(
    v.object({
      creatives: v.pipe(v.array(CreativeSchema), v.description('The list of creatives.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('A response for listing creatives.'),
)

export type ListCreativesResponse = v.InferOutput<typeof ListCreativesResponseSchema>

export const ListDealAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      associations: v.pipe(
        v.array(CreativeDealAssociationSchema),
        v.description('The list of associations.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
        ),
      ),
    }),
  ),
  v.description('A response for listing creative and deal associations'),
)

export type ListDealAssociationsResponse = v.InferOutput<typeof ListDealAssociationsResponseSchema>

export const ListFilterSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      filterSets: v.pipe(
        v.array(FilterSetSchema),
        v.description('The filter sets belonging to the buyer.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for listing filter sets.'),
)

export type ListFilterSetsResponse = v.InferOutput<typeof ListFilterSetsResponseSchema>

export const ListFilteredBidRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      calloutStatusRows: v.pipe(
        v.array(CalloutStatusRowSchema),
        v.description(
          'List of rows, with counts of filtered bid requests aggregated by callout status.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
  ),
)

export type ListFilteredBidRequestsResponse = v.InferOutput<
  typeof ListFilteredBidRequestsResponseSchema
>

export const ListFilteredBidsResponseSchema = v.pipe(
  v.partial(
    v.object({
      creativeStatusRows: v.pipe(
        v.array(CreativeStatusRowSchema),
        v.description(
          'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing all reasons that bids were filtered from the auction.',
  ),
)

export type ListFilteredBidsResponse = v.InferOutput<typeof ListFilteredBidsResponseSchema>

export const ListImpressionMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      impressionMetricsRows: v.pipe(
        v.array(ImpressionMetricsRowSchema),
        v.description('List of rows, each containing a set of impression metrics.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for listing the metrics that are measured in number of impressions.',
  ),
)

export type ListImpressionMetricsResponse = v.InferOutput<
  typeof ListImpressionMetricsResponseSchema
>

export const ListLosingBidsResponseSchema = v.pipe(
  v.partial(
    v.object({
      creativeStatusRows: v.pipe(
        v.array(CreativeStatusRowSchema),
        v.description(
          'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for listing all reasons that bids lost in the auction.'),
)

export type ListLosingBidsResponse = v.InferOutput<typeof ListLosingBidsResponseSchema>

export const NonBillableWinningBidStatusRowSchema = v.pipe(
  v.partial(
    v.object({
      bidCount: v.pipe(
        MetricValueSchema,
        v.description('The number of bids with the specified status.'),
      ),
      rowDimensions: v.pipe(
        RowDimensionsSchema,
        v.description('The values of all dimensions associated with metric values in this row.'),
      ),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'AD_NOT_RENDERED',
          'INVALID_IMPRESSION',
          'FATAL_VAST_ERROR',
          'LOST_IN_MEDIATION',
        ]),
        v.description('The status specifying why the winning bids were not billed.'),
      ),
    }),
  ),
  v.description(
    'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
  ),
)

export type NonBillableWinningBidStatusRow = v.InferOutput<
  typeof NonBillableWinningBidStatusRowSchema
>

export const ListNonBillableWinningBidsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
        ),
      ),
      nonBillableWinningBidStatusRows: v.pipe(
        v.array(NonBillableWinningBidStatusRowSchema),
        v.description('List of rows, with counts of bids not billed aggregated by reason.'),
      ),
    }),
  ),
  v.description(
    'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
  ),
)

export type ListNonBillableWinningBidsResponse = v.InferOutput<
  typeof ListNonBillableWinningBidsResponseSchema
>

export const SellerSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
        ),
      ),
      subAccountId: v.pipe(
        v.string(),
        v.description('Output only. Ad manager network code for the seller.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
  ),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      availableEndTime: v.pipe(
        v.string(),
        v.description(
          'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
        ),
      ),
      availableStartTime: v.pipe(
        v.string(),
        v.description(
          'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
        ),
      ),
      createTime: v.pipe(v.string(), v.description('Creation time.')),
      creatorContacts: v.pipe(
        v.array(ContactInformationSchema),
        v.description('Optional contact information for the creator of this product.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name for this product as set by the seller.'),
      ),
      hasCreatorSignedOff: v.pipe(
        v.boolean(),
        v.description(
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
        ),
      ),
      productId: v.pipe(v.string(), v.description('The unique ID for the product.')),
      productRevision: v.pipe(
        v.string(),
        v.description('The revision number of the product (auto-assigned by Marketplace).'),
      ),
      publisherProfileId: v.pipe(
        v.string(),
        v.description(
          'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
        ),
      ),
      seller: v.pipe(
        SellerSchema,
        v.description('Information about the seller that created this product.'),
      ),
      syndicationProduct: v.pipe(
        v.picklist(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES']),
        v.description('The syndication product associated with the deal.'),
      ),
      targetingCriterion: v.pipe(
        v.array(TargetingCriteriaSchema),
        v.description(
          'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
        ),
      ),
      terms: v.pipe(DealTermsSchema, v.description('The negotiable terms of the deal.')),
      updateTime: v.pipe(v.string(), v.description('Time of last update.')),
      webPropertyCode: v.pipe(
        v.string(),
        v.description(
          'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
        ),
      ),
    }),
  ),
  v.description(
    'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
  ),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ListProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('List pagination support.')),
      products: v.pipe(
        v.array(ProductSchema),
        v.description('The list of matching products at their head revision number.'),
      ),
    }),
  ),
  v.description('Response message for listing products visible to the buyer.'),
)

export type ListProductsResponse = v.InferOutput<typeof ListProductsResponseSchema>

export const ProposalSchema = v.pipe(
  v.partial(
    v.object({
      billedBuyer: v.pipe(
        BuyerSchema,
        v.description(
          'Output only. Reference to the buyer that will get billed for this proposal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      buyer: v.pipe(
        BuyerSchema,
        v.description(
          'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      buyerContacts: v.pipe(
        v.array(ContactInformationSchema),
        v.description('Contact information for the buyer.'),
      ),
      buyerPrivateData: v.pipe(
        PrivateDataSchema,
        v.description('Private data for buyer. (hidden from seller).'),
      ),
      deals: v.pipe(
        v.array(DealSchema),
        v.description(
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The name for the proposal.')),
      isRenegotiating: v.pipe(
        v.boolean(),
        v.description('Output only. True if the proposal is being renegotiated.'),
        v.metadata({ readOnly: true }),
      ),
      isSetupComplete: v.pipe(
        v.boolean(),
        v.description(
          'Output only. True, if the buyside inventory setup is complete for this proposal.',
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
      notes: v.pipe(
        v.array(NoteSchema),
        v.description('Output only. The notes associated with this proposal.'),
        v.metadata({ readOnly: true }),
      ),
      originatorRole: v.pipe(
        v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
        v.description('Output only. Indicates whether the buyer/seller created the proposal.'),
        v.metadata({ readOnly: true }),
      ),
      privateAuctionId: v.pipe(
        v.string(),
        v.description(
          'Output only. Private auction ID if this proposal is a private auction proposal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      proposalId: v.pipe(
        v.string(),
        v.description('Output only. The unique ID of the proposal.'),
        v.metadata({ readOnly: true }),
      ),
      proposalRevision: v.pipe(
        v.string(),
        v.description(
          'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        ),
        v.metadata({ readOnly: true }),
      ),
      proposalState: v.pipe(
        v.picklist([
          'PROPOSAL_STATE_UNSPECIFIED',
          'PROPOSED',
          'BUYER_ACCEPTED',
          'SELLER_ACCEPTED',
          'CANCELED',
          'FINALIZED',
        ]),
        v.description('Output only. The current state of the proposal.'),
        v.metadata({ readOnly: true }),
      ),
      seller: v.pipe(
        SellerSchema,
        v.description(
          'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        ),
      ),
      sellerContacts: v.pipe(
        v.array(ContactInformationSchema),
        v.description('Output only. Contact information for the seller.'),
        v.metadata({ readOnly: true }),
      ),
      termsAndConditions: v.pipe(
        v.string(),
        v.description(
          'Output only. The terms and conditions set by the publisher for this proposal.',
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
    "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
          'AMAZON_FIRETV',
          'PLAYSTATION',
          'XBOX',
          'SAMSUNG_TV',
          'AMAZON',
          'OPPO',
          'SAMSUNG',
          'VIVO',
          'XIAOMI',
        ]),
        v.description('The app store the app belongs to.'),
      ),
      externalAppId: v.pipe(
        v.string(),
        v.description('The external ID for the app from its app store.'),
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
      buyerPitchStatement: v.pipe(
        v.string(),
        v.description(
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
        ),
      ),
      directDealsContact: v.pipe(
        v.string(),
        v.description(
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('Name of the publisher profile.')),
      domains: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
        ),
      ),
      googlePlusUrl: v.pipe(v.string(), v.description("URL to publisher's Google+ page.")),
      isParent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
      overview: v.pipe(v.string(), v.description('Overview of the publisher.')),
      programmaticDealsContact: v.pipe(
        v.string(),
        v.description(
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
        ),
      ),
      publisherProfileId: v.pipe(v.string(), v.description('Unique ID for publisher profile.')),
      rateCardInfoUrl: v.pipe(v.string(), v.description('URL to a publisher rate card.')),
      samplePageUrl: v.pipe(v.string(), v.description('URL to a sample content page.')),
      seller: v.pipe(SellerSchema, v.description('Seller of the publisher profile.')),
      topHeadlines: v.pipe(
        v.array(v.string()),
        v.description(
          'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
  ),
)

export type PublisherProfile = v.InferOutput<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('List pagination support')),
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

export const PauseProposalDealsRequestSchema = v.pipe(
  v.partial(
    v.object({
      externalDealIds: v.pipe(
        v.array(v.string()),
        v.description(
          "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
        ),
      ),
    }),
  ),
  v.description('Request message to pause serving for finalized deals.'),
)

export type PauseProposalDealsRequest = v.InferOutput<typeof PauseProposalDealsRequestSchema>

export const PauseProposalRequestSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.string(),
        v.description(
          "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
        ),
      ),
    }),
  ),
  v.description('Request message to pause serving for an already-finalized proposal.'),
)

export type PauseProposalRequest = v.InferOutput<typeof PauseProposalRequestSchema>

export const RemoveDealAssociationRequestSchema = v.pipe(
  v.partial(
    v.object({
      association: v.pipe(
        CreativeDealAssociationSchema,
        v.description('The association between a creative and a deal that should be removed.'),
      ),
    }),
  ),
  v.description('A request for removing the association between a deal and a creative.'),
)

export type RemoveDealAssociationRequest = v.InferOutput<typeof RemoveDealAssociationRequestSchema>

export const ResumeProposalDealsRequestSchema = v.pipe(
  v.partial(
    v.object({
      externalDealIds: v.pipe(
        v.array(v.string()),
        v.description(
          "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
        ),
      ),
    }),
  ),
  v.description('Request message to resume (unpause) serving for already-finalized deals.'),
)

export type ResumeProposalDealsRequest = v.InferOutput<typeof ResumeProposalDealsRequestSchema>

export const ResumeProposalRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message to resume (unpause) serving for an already-finalized proposal.'),
)

export type ResumeProposalRequest = v.InferOutput<typeof ResumeProposalRequestSchema>

export const StopWatchingCreativeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for stopping notifications for changes to creative Status.'),
)

export type StopWatchingCreativeRequest = v.InferOutput<typeof StopWatchingCreativeRequestSchema>

export const WatchCreativeRequestSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(
        v.string(),
        v.description(
          'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
        ),
      ),
    }),
  ),
  v.description('A request for watching changes to creative Status.'),
)

export type WatchCreativeRequest = v.InferOutput<typeof WatchCreativeRequestSchema>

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
  param: v.object({ accountId: v.string() }),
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
      partnerClientId: v.string(),
    }),
  ),
  response: ListClientsResponseSchema,
})

export const postV2beta1AccountsAccountIdClientsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string() }),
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
  response: ClientSchema,
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string() }),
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
  response: ListClientUserInvitationsResponseSchema,
})

export const postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string() }),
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
  json: ClientUserInvitationSchema,
  response: ClientUserInvitationSchema,
})

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      clientAccountId: v.string(),
      invitationId: v.string(),
    }),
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
    response: ClientUserInvitationSchema,
  })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string(), userId: v.string() }),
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
  response: ClientUserSchema,
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), clientAccountId: v.string(), userId: v.string() }),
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

export const getV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
      query: v.string(),
    }),
  ),
  response: ListCreativesResponseSchema,
})

export const postV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
      duplicateIdMode: v.picklist(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS']),
    }),
  ),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
  response: CreativeSchema,
})

export const putV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler = defineHandler({
  param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
      query: v.string(),
    }),
  ),
  response: ListDealAssociationsResponseSchema,
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
    json: AddDealAssociationRequestSchema,
    response: EmptySchema,
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
    json: RemoveDealAssociationRequestSchema,
    response: EmptySchema,
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler = defineHandler({
  param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
  json: StopWatchingCreativeRequestSchema,
  response: EmptySchema,
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler = defineHandler({
  param: v.object({ accountId: v.string(), creativeId: v.string() }),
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
  json: WatchCreativeRequestSchema,
  response: EmptySchema,
})

export const getV2beta1AccountsAccountIdFinalizedProposalsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
      filterSyntax: v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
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

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: PauseProposalDealsRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: ResumeProposalDealsRequestSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdProductsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
  response: ListProductsResponseSchema,
})

export const getV2beta1AccountsAccountIdProductsProductIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), productId: v.string() }),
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
  response: ProductSchema,
})

export const getV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
      filterSyntax: v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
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

export const postV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
  json: ProposalSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  response: ProposalSchema,
})

export const putV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: ProposalSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  response: NoteSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), proposalId: v.string() }),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: CompleteSetupRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: PauseProposalRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler = defineHandler({
  param: v.object({ accountId: v.string(), proposalId: v.string() }),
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
  json: ResumeProposalRequestSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdPublisherProfilesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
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
  response: ListPublisherProfilesResponseSchema,
})

export const getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), publisherProfileId: v.string() }),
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

export const getV2beta1FilterSetNameBidMetricsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListBidMetricsResponseSchema,
})

export const getV2beta1FilterSetNameBidResponseErrorsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListBidResponseErrorsResponseSchema,
})

export const getV2beta1FilterSetNameBidResponsesWithoutBidsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListBidResponsesWithoutBidsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidRequestsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListFilteredBidRequestsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListFilteredBidsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler = defineHandler({
  param: v.object({
    filterSetName: v.string(),
    creativeStatusId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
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
  response: ListCreativeStatusBreakdownByCreativeResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler = defineHandler({
  param: v.object({
    filterSetName: v.string(),
    creativeStatusId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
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
  response: ListCreativeStatusBreakdownByDetailResponseSchema,
})

export const getV2beta1FilterSetNameImpressionMetricsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListImpressionMetricsResponseSchema,
})

export const getV2beta1FilterSetNameLosingBidsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListLosingBidsResponseSchema,
})

export const getV2beta1FilterSetNameNonBillableWinningBidsHandler = defineHandler({
  param: v.object({ filterSetName: v.string() }),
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
  response: ListNonBillableWinningBidsResponseSchema,
})

export const getV2beta1NameHandler = defineHandler({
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
  response: FilterSetSchema,
})

export const deleteV2beta1NameHandler = defineHandler({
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

export const getV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: v.object({ ownerName: v.string() }),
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
  response: ListFilterSetsResponseSchema,
})

export const postV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: v.object({ ownerName: v.string() }),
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
      isTransient: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: FilterSetSchema,
  response: FilterSetSchema,
})
