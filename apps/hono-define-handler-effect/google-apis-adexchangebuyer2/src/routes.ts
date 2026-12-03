import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const AbsoluteDateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The end date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or after start_date.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The start date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or before end_date.',
    }),
  ),
}).annotate({
  description:
    'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
})

export type AbsoluteDateRange = Schema.Schema.Type<typeof AbsoluteDateRangeSchema>

export const AcceptProposalRequestSchema = Schema.Struct({
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last known client revision number of the proposal.',
    }),
  ),
}).annotate({ description: 'Request to accept a proposal.' })

export type AcceptProposalRequest = Schema.Schema.Type<typeof AcceptProposalRequestSchema>

export const AdSizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
    }),
  ),
  sizeType: Schema.optionalKey(
    Schema.Literals(['SIZE_TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID']).annotate(
      { description: 'The size type of the ad slot.' },
    ),
  ),
  width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The width of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
    }),
  ),
}).annotate({ description: 'Represents size of a single ad slot, or a creative.' })

export type AdSize = Schema.Schema.Type<typeof AdSizeSchema>

export const AdTechnologyProvidersSchema = Schema.Struct({
  detectedProviderIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
    }),
  ),
  hasUnidentifiedProvider: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
    }),
  ),
}).annotate({ description: 'Detected ad technology provider information.' })

export type AdTechnologyProviders = Schema.Schema.Type<typeof AdTechnologyProvidersSchema>

export const CreativeDealAssociationSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account the creative belongs to.' }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the creative associated with the deal.' }),
  ),
  dealsId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The externalDealId for the deal associated with the creative.',
    }),
  ),
}).annotate({ description: 'The association between a creative and a deal.' })

export type CreativeDealAssociation = Schema.Schema.Type<typeof CreativeDealAssociationSchema>

export const AddDealAssociationRequestSchema = Schema.Struct({
  association: Schema.optionalKey(
    CreativeDealAssociationSchema.annotate({
      description: 'The association between a creative and a deal that should be added.',
    }),
  ),
}).annotate({ description: 'A request for associating a deal and a creative.' })

export type AddDealAssociationRequest = Schema.Schema.Type<typeof AddDealAssociationRequestSchema>

export const NoteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when this note was created.',
      readOnly: true,
    }),
  ),
  creatorRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'Output only. The role of the person (buyer/seller) creating the note.',
      readOnly: true,
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  noteId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID for the note.',
      readOnly: true,
    }),
  ),
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The revision number of the proposal when the note is created.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A proposal may be associated to several notes.' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const AddNoteRequestSchema = Schema.Struct({
  note: Schema.optionalKey(NoteSchema.annotate({ description: 'Details of the note to add.' })),
}).annotate({ description: 'Request message for adding a note to a given proposal.' })

export type AddNoteRequest = Schema.Schema.Type<typeof AddNoteRequestSchema>

export const AppContextSchema = Schema.Struct({
  appTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['NATIVE', 'WEB'])).annotate({
      description: 'The app types this restriction applies to.',
    }),
  ),
}).annotate({
  description: 'Output only. The app type the restriction applies to for mobile device.',
})

export type AppContext = Schema.Schema.Type<typeof AppContextSchema>

export const AuctionContextSchema = Schema.Struct({
  auctionTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['OPEN_AUCTION', 'DIRECT_DEALS'])).annotate({
      description: 'The auction types this restriction applies to.',
    }),
  ),
}).annotate({ description: 'Output only. The auction type the restriction applies to.' })

export type AuctionContext = Schema.Schema.Type<typeof AuctionContextSchema>

export const MetricValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expected value of the metric.' }),
  ),
  variance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
    }),
  ),
}).annotate({
  description:
    'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
})

export type MetricValue = Schema.Schema.Type<typeof MetricValueSchema>

export const TimeIntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp marking the end of the range (exclusive) for which data is included.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp marking the start of the range (inclusive) for which data is included.',
    }),
  ),
}).annotate({ description: 'An interval of time, with an absolute start and end.' })

export type TimeInterval = Schema.Schema.Type<typeof TimeIntervalSchema>

export const RowDimensionsSchema = Schema.Struct({
  publisherIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
    }),
  ),
  timeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({ description: 'The time interval that this row represents.' }),
  ),
}).annotate({
  description:
    'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
})

export type RowDimensions = Schema.Schema.Type<typeof RowDimensionsSchema>

export const BidMetricsRowSchema = Schema.Struct({
  bids: Schema.optionalKey(
    MetricValueSchema.annotate({
      description: 'The number of bids that Ad Exchange received from the buyer.',
    }),
  ),
  bidsInAuction: Schema.optionalKey(
    MetricValueSchema.annotate({
      description: 'The number of bids that were permitted to compete in the auction.',
    }),
  ),
  billedImpressions: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of bids for which the buyer was billed. Also called valid impressions as invalid impressions are not billed.',
    }),
  ),
  impressionsWon: Schema.optionalKey(
    MetricValueSchema.annotate({ description: 'The number of bids that won the auction.' }),
  ),
  measurableImpressions: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of bids for which the corresponding impression was measurable for viewability (as defined by Active View).',
    }),
  ),
  reachedQueries: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of bids that won the auction and also won the mediation waterfall (if any).',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
  viewableImpressions: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of bids for which the corresponding impression was viewable (as defined by Active View).',
    }),
  ),
}).annotate({
  description:
    'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
})

export type BidMetricsRow = Schema.Schema.Type<typeof BidMetricsRowSchema>

export const BidResponseWithoutBidsStatusRowSchema = Schema.Struct({
  impressionCount: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of impressions for which there was a bid response with the specified status.',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'RESPONSES_WITHOUT_BIDS',
      'RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT',
      'RESPONSES_WITHOUT_BIDS_FOR_DEAL',
    ]).annotate({
      description:
        'The status specifying why the bid responses were considered to have no applicable bids.',
    }),
  ),
}).annotate({
  description:
    'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
})

export type BidResponseWithoutBidsStatusRow = Schema.Schema.Type<
  typeof BidResponseWithoutBidsStatusRowSchema
>

export const BuyerSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorized Buyers account ID of the buyer.' }),
  ),
}).annotate({
  description:
    'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
})

export type Buyer = Schema.Schema.Type<typeof BuyerSchema>

export const CalloutStatusRowSchema = Schema.Struct({
  calloutStatusId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
    }),
  ),
  impressionCount: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of impressions for which there was a bid request or bid response with the specified callout status.',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
}).annotate({
  description:
    'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
})

export type CalloutStatusRow = Schema.Schema.Type<typeof CalloutStatusRowSchema>

export const CancelNegotiationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to cancel an ongoing negotiation.',
})

export type CancelNegotiationRequest = Schema.Schema.Type<typeof CancelNegotiationRequestSchema>

export const ClientSchema = Schema.Struct({
  clientAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
    }),
  ),
  clientName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
    }),
  ),
  entityName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
    }),
  ),
  entityType: Schema.optionalKey(
    Schema.Literals([
      'ENTITY_TYPE_UNSPECIFIED',
      'ADVERTISER',
      'BRAND',
      'AGENCY',
      'ENTITY_TYPE_UNCLASSIFIED',
    ]).annotate({
      description:
        'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
    }),
  ),
  partnerClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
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
        'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']).annotate({
      description: 'The status of the client buyer.',
    }),
  ),
  visibleToSeller: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the client buyer will be visible to sellers.',
    }),
  ),
}).annotate({
  description:
    'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientUserSchema = Schema.Struct({
  clientAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User's email address. The value of this field is ignored in an update operation.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED']).annotate({
      description: 'The status of the client user.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
    }),
  ),
}).annotate({
  description:
    'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
})

export type ClientUser = Schema.Schema.Type<typeof ClientUserSchema>

export const ClientUserInvitationSchema = Schema.Struct({
  clientAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
    }),
  ),
  invitationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
    }),
  ),
}).annotate({
  description:
    'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
})

export type ClientUserInvitation = Schema.Schema.Type<typeof ClientUserInvitationSchema>

export const CompleteSetupRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for indicating that the proposal's setup step is complete.",
})

export type CompleteSetupRequest = Schema.Schema.Type<typeof CompleteSetupRequestSchema>

export const ContactInformationSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address for the contact.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the contact.' })),
}).annotate({ description: 'Contains information on how a buyer or seller can be reached.' })

export type ContactInformation = Schema.Schema.Type<typeof ContactInformationSchema>

export const LocationContextSchema = Schema.Struct({
  geoCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
    }),
  ),
}).annotate({ description: 'Output only. The Geo criteria the restriction applies to.' })

export type LocationContext = Schema.Schema.Type<typeof LocationContextSchema>

export const PlatformContextSchema = Schema.Struct({
  platforms: Schema.optionalKey(
    Schema.Array(Schema.Literals(['DESKTOP', 'ANDROID', 'IOS'])).annotate({
      description: 'The platforms this restriction applies to.',
    }),
  ),
}).annotate({ description: 'Output only. The type of platform the restriction applies to.' })

export type PlatformContext = Schema.Schema.Type<typeof PlatformContextSchema>

export const SecurityContextSchema = Schema.Struct({
  securities: Schema.optionalKey(
    Schema.Array(Schema.Literals(['INSECURE', 'SSL'])).annotate({
      description: 'The security types in this context.',
    }),
  ),
}).annotate({ description: 'Output only. A security context.' })

export type SecurityContext = Schema.Schema.Type<typeof SecurityContextSchema>

export const ServingContextSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Literal('SIMPLE_CONTEXT').annotate({ description: 'Matches all contexts.' }),
  ),
  appType: Schema.optionalKey(
    AppContextSchema.annotate({ description: 'Matches impressions for a particular app type.' }),
  ),
  auctionType: Schema.optionalKey(
    AuctionContextSchema.annotate({
      description: 'Matches impressions for a particular auction type.',
    }),
  ),
  location: Schema.optionalKey(
    LocationContextSchema.annotate({
      description: 'Matches impressions coming from users *or* publishers in a specific location.',
    }),
  ),
  platform: Schema.optionalKey(
    PlatformContextSchema.annotate({
      description: 'Matches impressions coming from a particular platform.',
    }),
  ),
  securityType: Schema.optionalKey(
    SecurityContextSchema.annotate({
      description: 'Matches impressions for a particular security type.',
    }),
  ),
}).annotate({ description: 'The serving context for this restriction.' })

export type ServingContext = Schema.Schema.Type<typeof ServingContextSchema>

export const CorrectionSchema = Schema.Struct({
  contexts: Schema.optionalKey(
    Schema.Array(ServingContextSchema).annotate({
      description: 'The contexts for the correction.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional details about what was corrected.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of correction that was applied to the creative.' }),
  ),
}).annotate({
  description: 'Output only. Shows any corrections that were applied to this creative.',
})

export type Correction = Schema.Schema.Type<typeof CorrectionSchema>

export const HtmlContentSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the HTML snippet in pixels.',
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML snippet that displays the ad when inserted in the web page.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the HTML snippet in pixels.',
    }),
  ),
}).annotate({ description: 'HTML content for a creative.' })

export type HtmlContent = Schema.Schema.Type<typeof HtmlContentSchema>

export const ImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image height in pixels.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the image.' })),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image width in pixels.' }),
  ),
}).annotate({
  description:
    'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const NativeContentSchema = Schema.Struct({
  advertiserName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the advertiser or sponsor, to be displayed in the ad creative.',
    }),
  ),
  appIcon: Schema.optionalKey(
    ImageSchema.annotate({ description: 'The app icon, for app download ads.' }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'A long description of the ad.' }),
  ),
  callToAction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A label for the button that the user is supposed to click.',
    }),
  ),
  clickLinkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL that the browser/SDK will load when the user clicks the ad.',
    }),
  ),
  clickTrackingUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to use for click tracking.' }),
  ),
  headline: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short title for the ad.' }),
  ),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'A large image.' })),
  logo: Schema.optionalKey(
    ImageSchema.annotate({ description: "A smaller image, for the advertiser's logo." }),
  ),
  priceDisplayText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The price of the promoted app including currency info.',
    }),
  ),
  starRating: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The app rating in the app store. Must be in the range [0-5].',
    }),
  ),
  storeUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to the app store to purchase/download the promoted app.',
    }),
  ),
  videoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to fetch a native video ad.' }),
  ),
}).annotate({ description: 'Native content for a creative.' })

export type NativeContent = Schema.Schema.Type<typeof NativeContentSchema>

export const DisapprovalSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional details about the reason for disapproval.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The categorized reason for disapproval.' }),
  ),
}).annotate({ description: 'Output only. The reason and details for a disapproval.' })

export type Disapproval = Schema.Schema.Type<typeof DisapprovalSchema>

export const ServingRestrictionSchema = Schema.Struct({
  contexts: Schema.optionalKey(
    Schema.Array(ServingContextSchema).annotate({
      description: 'The contexts for the restriction.',
    }),
  ),
  disapproval: Schema.optionalKey(
    DisapprovalSchema.annotate({
      description:
        'Disapproval bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method.',
    }),
  ),
  disapprovalReasons: Schema.optionalKey(
    Schema.Array(DisapprovalSchema).annotate({
      description:
        'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'DISAPPROVAL', 'PENDING_REVIEW']).annotate({
      description:
        'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
    }),
  ),
}).annotate({
  description:
    'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
})

export type ServingRestriction = Schema.Schema.Type<typeof ServingRestrictionSchema>

export const VideoContentSchema = Schema.Struct({
  videoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to fetch a video ad.' }),
  ),
  videoVastXml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
    }),
  ),
}).annotate({ description: 'Video content for a creative.' })

export type VideoContent = Schema.Schema.Type<typeof VideoContentSchema>

export const CreativeSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
    }),
  ),
  adChoicesDestinationUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to AdChoices destination page.' }),
  ),
  adTechnologyProviders: Schema.optionalKey(
    AdTechnologyProvidersSchema.annotate({
      description: 'Output only. The detected ad technology providers.',
    }),
  ),
  advertiserName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the company being advertised in the creative.',
    }),
  ),
  agencyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The agency ID for this creative.' }),
  ),
  apiUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of the creative through the API.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
    }),
  ),
  clickThroughUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of destination URLs for the creative.',
    }),
  ),
  corrections: Schema.optionalKey(
    Schema.Array(CorrectionSchema).annotate({
      description: 'Output only. Shows any corrections that were applied to this creative.',
    }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
    }),
  ),
  dealsStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'NOT_CHECKED',
      'CONDITIONALLY_APPROVED',
      'APPROVED',
      'DISAPPROVED',
      'PENDING_REVIEW',
      'STATUS_TYPE_UNSPECIFIED',
    ]).annotate({
      description:
        "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
    }),
  ),
  declaredClickThroughUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of declared destination URLs for the creative.',
    }),
  ),
  detectedAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Detected advertiser IDs, if any.',
    }),
  ),
  detectedDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The detected domains for this creative.',
    }),
  ),
  detectedLanguages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
    }),
  ),
  detectedProductCategories: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
    }),
  ),
  detectedSensitiveCategories: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
    }),
  ),
  html: Schema.optionalKey(HtmlContentSchema.annotate({ description: 'An HTML creative.' })),
  impressionTrackingUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of URLs to be called to record an impression.',
    }),
  ),
  native: Schema.optionalKey(NativeContentSchema.annotate({ description: 'A native creative.' })),
  openAuctionStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'NOT_CHECKED',
      'CONDITIONALLY_APPROVED',
      'APPROVED',
      'DISAPPROVED',
      'PENDING_REVIEW',
      'STATUS_TYPE_UNSPECIFIED',
    ]).annotate({
      description:
        "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
    }),
  ),
  restrictedCategories: Schema.optionalKey(
    Schema.Array(Schema.Literals(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])).annotate({
      description: 'All restricted categories for the ads that may be shown from this creative.',
    }),
  ),
  servingRestrictions: Schema.optionalKey(
    Schema.Array(ServingRestrictionSchema).annotate({
      description:
        'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
    }),
  ),
  vendorIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The version of this creative.',
    }),
  ),
  video: Schema.optionalKey(VideoContentSchema.annotate({ description: 'A video creative.' })),
}).annotate({ description: 'A creative and its classification data.' })

export type Creative = Schema.Schema.Type<typeof CreativeSchema>

export const CreativeSpecificationSchema = Schema.Struct({
  creativeCompanionSizes: Schema.optionalKey(
    Schema.Array(AdSizeSchema).annotate({
      description: 'Companion sizes may be filled in only when this is a video creative.',
    }),
  ),
  creativeSize: Schema.optionalKey(
    AdSizeSchema.annotate({ description: 'The size of the creative.' }),
  ),
}).annotate({
  description:
    'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
})

export type CreativeSpecification = Schema.Schema.Type<typeof CreativeSpecificationSchema>

export const CreativeRestrictionsSchema = Schema.Struct({
  creativeFormat: Schema.optionalKey(
    Schema.Literals(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO']).annotate({
      description: 'The format of the environment that the creatives will be displayed in.',
    }),
  ),
  creativeSpecifications: Schema.optionalKey(Schema.Array(CreativeSpecificationSchema)),
  skippableAdType: Schema.optionalKey(
    Schema.Literals([
      'SKIPPABLE_AD_TYPE_UNSPECIFIED',
      'SKIPPABLE',
      'INSTREAM_SELECT',
      'NOT_SKIPPABLE',
    ]).annotate({ description: 'Skippable video ads allow viewers to skip ads after 5 seconds.' }),
  ),
}).annotate({
  description:
    "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
})

export type CreativeRestrictions = Schema.Schema.Type<typeof CreativeRestrictionsSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The height of the creative.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width of the creative' }),
  ),
}).annotate({
  description:
    'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
})

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const CreativeSizeSchema = Schema.Struct({
  allowedFormats: Schema.optionalKey(
    Schema.Array(Schema.Literals(['UNKNOWN', 'AUDIO'])).annotate({
      description:
        'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
    }),
  ),
  companionSizes: Schema.optionalKey(
    Schema.Array(SizeSchema).annotate({
      description:
        'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
    }),
  ),
  creativeSizeType: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_SIZE_TYPE_UNSPECIFIED',
      'REGULAR',
      'INTERSTITIAL',
      'VIDEO',
      'NATIVE',
    ]).annotate({ description: 'The creative size type.' }),
  ),
  nativeTemplate: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_NATIVE_TEMPLATE',
      'NATIVE_CONTENT_AD',
      'NATIVE_APP_INSTALL_AD',
      'NATIVE_VIDEO_CONTENT_AD',
      'NATIVE_VIDEO_APP_INSTALL_AD',
    ]).annotate({
      description:
        'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
    }),
  ),
  size: Schema.optionalKey(
    SizeSchema.annotate({
      description: 'For regular or video creative size type, specifies the size of the creative',
    }),
  ),
  skippableAdType: Schema.optionalKey(
    Schema.Literals([
      'SKIPPABLE_AD_TYPE_UNSPECIFIED',
      'GENERIC',
      'INSTREAM_SELECT',
      'NOT_SKIPPABLE',
    ]).annotate({
      description:
        'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
    }),
  ),
}).annotate({ description: 'Specifies the size of the creative.' })

export type CreativeSize = Schema.Schema.Type<typeof CreativeSizeSchema>

export const CreativeStatusRowSchema = Schema.Struct({
  bidCount: Schema.optionalKey(
    MetricValueSchema.annotate({ description: 'The number of bids with the specified status.' }),
  ),
  creativeStatusId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
}).annotate({
  description:
    'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
})

export type CreativeStatusRow = Schema.Schema.Type<typeof CreativeStatusRowSchema>

export const CriteriaTargetingSchema = Schema.Struct({
  excludedCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of numeric IDs to be excluded.' }),
  ),
  targetedCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of numeric IDs to be included.' }),
  ),
}).annotate({
  description:
    'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
})

export type CriteriaTargeting = Schema.Schema.Type<typeof CriteriaTargetingSchema>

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
    ]).annotate({
      description: 'The day of the week to target. If unspecified, applicable to all days.',
    }),
  ),
  endTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The ending time of the day for the ad to show (minute level granularity). The end time is exclusive. This field is not available for filtering in PQL queries.',
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The starting time of day for the ad to show (minute level granularity). The start time is inclusive. This field is not available for filtering in PQL queries.',
    }),
  ),
}).annotate({
  description:
    'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
})

export type DayPart = Schema.Schema.Type<typeof DayPartSchema>

export const DayPartTargetingSchema = Schema.Struct({
  dayParts: Schema.optionalKey(
    Schema.Array(DayPartSchema).annotate({
      description: 'A list of day part targeting criterion.',
    }),
  ),
  timeZoneType: Schema.optionalKey(
    Schema.Literals(['TIME_ZONE_SOURCE_UNSPECIFIED', 'PUBLISHER', 'USER']).annotate({
      description: 'The timezone to use for interpreting the day part targeting.',
    }),
  ),
}).annotate({ description: 'Specifies the day part targeting criteria.' })

export type DayPartTargeting = Schema.Schema.Type<typeof DayPartTargetingSchema>

export const PrivateDataSchema = Schema.Struct({
  referenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
    }),
  ),
}).annotate({
  description: 'Buyers are allowed to store certain types of private data in a proposal/deal.',
})

export type PrivateData = Schema.Schema.Type<typeof PrivateDataSchema>

export const DealPauseStatusSchema = Schema.Struct({
  buyerPauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The buyer's reason for pausing, if the buyer paused the deal.",
    }),
  ),
  firstPausedBy: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'The role of the person who first paused this deal.',
    }),
  ),
  hasBuyerPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True, if the buyer has paused the deal unilaterally.',
    }),
  ),
  hasSellerPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True, if the seller has paused the deal unilaterally.',
    }),
  ),
  sellerPauseReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The seller's reason for pausing, if the seller paused the deal.",
    }),
  ),
}).annotate({
  description:
    'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
})

export type DealPauseStatus = Schema.Schema.Type<typeof DealPauseStatusSchema>

export const DealServingMetadataSchema = Schema.Struct({
  dealPauseStatus: Schema.optionalKey(
    DealPauseStatusSchema.annotate({
      description: 'Output only. Tracks which parties (if any) have paused a deal.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message captures metadata about the serving status of a deal.' })

export type DealServingMetadata = Schema.Schema.Type<typeof DealServingMetadataSchema>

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
  pricingType: Schema.optionalKey(
    Schema.Literals(['PRICING_TYPE_UNSPECIFIED', 'COST_PER_MILLE', 'COST_PER_DAY']).annotate({
      description: 'The pricing type for the deal/product. (default: CPM)',
    }),
  ),
}).annotate({ description: 'Represents a price and a pricing type for a product / deal.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const PricePerBuyerSchema = Schema.Struct({
  advertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
    }),
  ),
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
    }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'The specified price.' })),
}).annotate({
  description:
    'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
})

export type PricePerBuyer = Schema.Schema.Type<typeof PricePerBuyerSchema>

export const GuaranteedFixedPriceTermsSchema = Schema.Struct({
  fixedPrices: Schema.optionalKey(
    Schema.Array(PricePerBuyerSchema).annotate({
      description: 'Fixed price for the specified buyer.',
    }),
  ),
  guaranteedImpressions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
    }),
  ),
  guaranteedLooks: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of guaranteed looks. Required for deal, optional for product.',
    }),
  ),
  impressionCap: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
    }),
  ),
  minimumDailyLooks: Schema.optionalKey(
    Schema.String.annotate({ description: 'Daily minimum looks for CPD deal types.' }),
  ),
  percentShareOfVoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
    }),
  ),
  reservationType: Schema.optionalKey(
    Schema.Literals(['RESERVATION_TYPE_UNSPECIFIED', 'STANDARD', 'SPONSORSHIP']).annotate({
      description:
        'The reservation type for a Programmatic Guaranteed deal. This indicates whether the number of impressions is fixed, or a percent of available impressions. If not specified, the default reservation type is STANDARD.',
    }),
  ),
}).annotate({ description: 'Terms for Programmatic Guaranteed Deals.' })

export type GuaranteedFixedPriceTerms = Schema.Schema.Type<typeof GuaranteedFixedPriceTermsSchema>

export const NonGuaranteedAuctionTermsSchema = Schema.Struct({
  autoOptimizePrivateAuction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
    }),
  ),
  reservePricesPerBuyer: Schema.optionalKey(
    Schema.Array(PricePerBuyerSchema).annotate({
      description: 'Reserve price for the specified buyer.',
    }),
  ),
}).annotate({
  description:
    'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
})

export type NonGuaranteedAuctionTerms = Schema.Schema.Type<typeof NonGuaranteedAuctionTermsSchema>

export const NonGuaranteedFixedPriceTermsSchema = Schema.Struct({
  fixedPrices: Schema.optionalKey(
    Schema.Array(PricePerBuyerSchema).annotate({
      description: 'Fixed price for the specified buyer.',
    }),
  ),
}).annotate({ description: 'Terms for Preferred Deals.' })

export type NonGuaranteedFixedPriceTerms = Schema.Schema.Type<
  typeof NonGuaranteedFixedPriceTermsSchema
>

export const DealTermsSchema = Schema.Struct({
  brandingType: Schema.optionalKey(
    Schema.Literals(['BRANDING_TYPE_UNSPECIFIED', 'BRANDED', 'SEMI_TRANSPARENT']).annotate({
      description: 'Visibility of the URL in bid requests. (default: BRANDED)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher provided description for the terms.' }),
  ),
  estimatedGrossSpend: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Non-binding estimate of the estimated gross spend for this deal. Can be set by buyer or seller.',
    }),
  ),
  estimatedImpressionsPerDay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
    }),
  ),
  guaranteedFixedPriceTerms: Schema.optionalKey(
    GuaranteedFixedPriceTermsSchema.annotate({
      description: 'The terms for guaranteed fixed price deals.',
    }),
  ),
  nonGuaranteedAuctionTerms: Schema.optionalKey(
    NonGuaranteedAuctionTermsSchema.annotate({
      description: 'The terms for non-guaranteed auction deals.',
    }),
  ),
  nonGuaranteedFixedPriceTerms: Schema.optionalKey(
    NonGuaranteedFixedPriceTermsSchema.annotate({
      description: 'The terms for non-guaranteed fixed price deals.',
    }),
  ),
  sellerTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
    }),
  ),
}).annotate({
  description:
    'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
})

export type DealTerms = Schema.Schema.Type<typeof DealTermsSchema>

export const FrequencyCapSchema = Schema.Struct({
  maxImpressions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of impressions that can be served to a user within the specified time period.',
    }),
  ),
  numTimeUnits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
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
}).annotate({ description: 'Frequency cap.' })

export type FrequencyCap = Schema.Schema.Type<typeof FrequencyCapSchema>

export const DeliveryControlSchema = Schema.Struct({
  creativeBlockingLevel: Schema.optionalKey(
    Schema.Literals([
      'CREATIVE_BLOCKING_LEVEL_UNSPECIFIED',
      'PUBLISHER_BLOCKING_RULES',
      'ADX_POLICY_BLOCKING_ONLY',
    ]).annotate({
      description: 'Output only. Specified the creative blocking levels to be applied.',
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
  frequencyCaps: Schema.optionalKey(
    Schema.Array(FrequencyCapSchema).annotate({
      description: 'Output only. Specifies any frequency caps.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message contains details about how the deals will be paced.' })

export type DeliveryControl = Schema.Schema.Type<typeof DeliveryControlSchema>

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
  description:
    'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
})

export type InventorySizeTargeting = Schema.Schema.Type<typeof InventorySizeTargetingSchema>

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
    'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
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

export const UrlTargetingSchema = Schema.Struct({
  excludedUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of URLs to be excluded.' }),
  ),
  targetedUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of URLs to be included.' }),
  ),
}).annotate({
  description:
    "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
})

export type UrlTargeting = Schema.Schema.Type<typeof UrlTargetingSchema>

export const PlacementTargetingSchema = Schema.Struct({
  mobileApplicationTargeting: Schema.optionalKey(
    MobileApplicationTargetingSchema.annotate({
      description:
        "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
    }),
  ),
  urlTargeting: Schema.optionalKey(
    UrlTargetingSchema.annotate({ description: 'URLs to be included/excluded.' }),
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
        'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
    }),
  ),
  targetedPositionTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']),
    ).annotate({
      description:
        'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
    }),
  ),
}).annotate({ description: 'Represents targeting information about video.' })

export type VideoTargeting = Schema.Schema.Type<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = Schema.Struct({
  geoTargeting: Schema.optionalKey(
    CriteriaTargetingSchema.annotate({ description: 'Geo criteria IDs to be included/excluded.' }),
  ),
  inventorySizeTargeting: Schema.optionalKey(
    InventorySizeTargetingSchema.annotate({
      description: 'Inventory sizes to be included/excluded.',
    }),
  ),
  placementTargeting: Schema.optionalKey(
    PlacementTargetingSchema.annotate({
      description: 'Placement targeting information, for example, URL, mobile applications.',
    }),
  ),
  technologyTargeting: Schema.optionalKey(
    TechnologyTargetingSchema.annotate({
      description:
        'Technology targeting information, for example, operating system, device category.',
    }),
  ),
  videoTargeting: Schema.optionalKey(
    VideoTargetingSchema.annotate({ description: 'Video targeting information.' }),
  ),
}).annotate({
  description:
    'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
})

export type MarketplaceTargeting = Schema.Schema.Type<typeof MarketplaceTargetingSchema>

export const TargetingValueSchema = Schema.Struct({
  creativeSizeValue: Schema.optionalKey(
    CreativeSizeSchema.annotate({
      description:
        'The creative size value to include/exclude. Filled in when key = GOOG_CREATIVE_SIZE',
    }),
  ),
  dayPartTargetingValue: Schema.optionalKey(
    DayPartTargetingSchema.annotate({
      description:
        'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING. The definition of this targeting is derived from the structure used by Ad Manager.',
    }),
  ),
  longValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The long value to include/exclude.' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string value to include/exclude.' }),
  ),
}).annotate({ description: 'A polymorphic targeting value used as part of Shared Targeting.' })

export type TargetingValue = Schema.Schema.Type<typeof TargetingValueSchema>

export const TargetingCriteriaSchema = Schema.Struct({
  exclusions: Schema.optionalKey(
    Schema.Array(TargetingValueSchema).annotate({
      description: "The list of values to exclude from targeting. Each value is AND'd together.",
    }),
  ),
  inclusions: Schema.optionalKey(
    Schema.Array(TargetingValueSchema).annotate({
      description:
        "The list of value to include as part of the targeting. Each value is OR'd together.",
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
    }),
  ),
}).annotate({
  description:
    'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
})

export type TargetingCriteria = Schema.Schema.Type<typeof TargetingCriteriaSchema>

export const DealSchema = Schema.Struct({
  availableEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
    }),
  ),
  availableStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
    }),
  ),
  buyerPrivateData: Schema.optionalKey(
    PrivateDataSchema.annotate({ description: 'Buyer private data (hidden from seller).' }),
  ),
  createProductId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  createProductRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time of the deal creation.',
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
  creativeRestrictions: Schema.optionalKey(
    CreativeRestrictionsSchema.annotate({
      description:
        'Output only. Restricitions about the creatives associated with the deal (for example, size) This is available for Programmatic Guaranteed/Preferred Deals in Ad Manager.',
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
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A unique deal ID for the deal (server-assigned).',
      readOnly: true,
    }),
  ),
  dealServingMetadata: Schema.optionalKey(
    DealServingMetadataSchema.annotate({
      description: 'Output only. Metadata about the serving status of this deal.',
      readOnly: true,
    }),
  ),
  dealTerms: Schema.optionalKey(
    DealTermsSchema.annotate({ description: 'The negotiable terms of the deal.' }),
  ),
  deliveryControl: Schema.optionalKey(
    DeliveryControlSchema.annotate({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the deal terms.' }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the deal.' })),
  externalDealId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
      readOnly: true,
    }),
  ),
  isSetupComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. True, if the buyside inventory setup is complete for this deal.',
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
        'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
      readOnly: true,
    }),
  ),
  proposalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the proposal that this deal is part of.',
      readOnly: true,
    }),
  ),
  sellerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Output only. Seller contact information for the deal.',
      readOnly: true,
    }),
  ),
  syndicationProduct: Schema.optionalKey(
    Schema.Literals([
      'SYNDICATION_PRODUCT_UNSPECIFIED',
      'CONTENT',
      'MOBILE',
      'VIDEO',
      'GAMES',
    ]).annotate({
      description:
        'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  targeting: Schema.optionalKey(
    MarketplaceTargetingSchema.annotate({
      description: 'Output only. Specifies the subset of inventory targeted by the deal.',
      readOnly: true,
    }),
  ),
  targetingCriterion: Schema.optionalKey(
    Schema.Array(TargetingCriteriaSchema).annotate({
      description:
        "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the deal was last updated.',
      readOnly: true,
    }),
  ),
  webPropertyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The web property code for the seller copied over from the product.',
    }),
  ),
}).annotate({
  description:
    'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
})

export type Deal = Schema.Schema.Type<typeof DealSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const RealtimeTimeRangeSchema = Schema.Struct({
  startTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start timestamp of the real-time RTB metrics aggregation.',
    }),
  ),
}).annotate({
  description:
    'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
})

export type RealtimeTimeRange = Schema.Schema.Type<typeof RealtimeTimeRangeSchema>

export const RelativeDateRangeSchema = Schema.Struct({
  durationDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
    }),
  ),
  offsetDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
    }),
  ),
}).annotate({
  description:
    'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
})

export type RelativeDateRange = Schema.Schema.Type<typeof RelativeDateRangeSchema>

export const FilterSetSchema = Schema.Struct({
  absoluteDateRange: Schema.optionalKey(
    AbsoluteDateRangeSchema.annotate({
      description:
        'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
    }),
  ),
  breakdownDimensions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER']),
    ).annotate({
      description:
        'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
    }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
    }),
  ),
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Literals(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP']).annotate({
      description: 'The environment on which to filter; optional.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'FORMAT_UNSPECIFIED',
      'NATIVE_DISPLAY',
      'NATIVE_VIDEO',
      'NON_NATIVE_DISPLAY',
      'NON_NATIVE_VIDEO',
    ]).annotate({ description: 'Creative format bidded on or allowed to bid on, can be empty.' }),
  ),
  formats: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'FORMAT_UNSPECIFIED',
        'NATIVE_DISPLAY',
        'NATIVE_VIDEO',
        'NON_NATIVE_DISPLAY',
        'NON_NATIVE_VIDEO',
      ]),
    ).annotate({
      description:
        'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
    }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(Schema.Literals(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE'])).annotate(
      {
        description:
          'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
      },
    ),
  ),
  publisherIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
    }),
  ),
  realtimeTimeRange: Schema.optionalKey(
    RealtimeTimeRangeSchema.annotate({
      description: 'An open-ended realtime time range, defined by the aggregation start timestamp.',
    }),
  ),
  relativeDateRange: Schema.optionalKey(
    RelativeDateRangeSchema.annotate({
      description:
        'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
    }),
  ),
  sellerNetworkIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
    }),
  ),
  timeSeriesGranularity: Schema.optionalKey(
    Schema.Literals(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY']).annotate({
      description:
        'The granularity of time intervals if a time series breakdown is preferred; optional.',
    }),
  ),
}).annotate({
  description:
    'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
})

export type FilterSet = Schema.Schema.Type<typeof FilterSetSchema>

export const FilteredBidCreativeRowSchema = Schema.Struct({
  bidCount: Schema.optionalKey(
    MetricValueSchema.annotate({ description: 'The number of bids with the specified creative.' }),
  ),
  creativeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the creative.' }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
}).annotate({
  description:
    'The number of filtered bids with the specified dimension values that have the specified creative.',
})

export type FilteredBidCreativeRow = Schema.Schema.Type<typeof FilteredBidCreativeRowSchema>

export const FilteredBidDetailRowSchema = Schema.Struct({
  bidCount: Schema.optionalKey(
    MetricValueSchema.annotate({ description: 'The number of bids with the specified detail.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
    }),
  ),
  detailId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
}).annotate({
  description:
    'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
})

export type FilteredBidDetailRow = Schema.Schema.Type<typeof FilteredBidDetailRowSchema>

export const ImpressionMetricsRowSchema = Schema.Struct({
  availableImpressions: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of impressions available to the buyer on Ad Exchange. In some cases this value may be unavailable.',
    }),
  ),
  bidRequests: Schema.optionalKey(
    MetricValueSchema.annotate({
      description: 'The number of impressions for which Ad Exchange sent the buyer a bid request.',
    }),
  ),
  inventoryMatches: Schema.optionalKey(
    MetricValueSchema.annotate({
      description: "The number of impressions that match the buyer's inventory pretargeting.",
    }),
  ),
  responsesWithBids: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of impressions for which Ad Exchange received a response from the buyer that contained at least one applicable bid.',
    }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
  successfulResponses: Schema.optionalKey(
    MetricValueSchema.annotate({
      description:
        'The number of impressions for which the buyer successfully sent a response to Ad Exchange.',
    }),
  ),
}).annotate({
  description:
    'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
})

export type ImpressionMetricsRow = Schema.Schema.Type<typeof ImpressionMetricsRowSchema>

export const ListBidMetricsResponseSchema = Schema.Struct({
  bidMetricsRows: Schema.optionalKey(
    Schema.Array(BidMetricsRowSchema).annotate({
      description: 'List of rows, each containing a set of bid metrics.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for listing the metrics that are measured in number of bids.',
})

export type ListBidMetricsResponse = Schema.Schema.Type<typeof ListBidMetricsResponseSchema>

export const ListBidResponseErrorsResponseSchema = Schema.Struct({
  calloutStatusRows: Schema.optionalKey(
    Schema.Array(CalloutStatusRowSchema).annotate({
      description: 'List of rows, with counts of bid responses aggregated by callout status.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for listing all reasons that bid responses resulted in an error.',
})

export type ListBidResponseErrorsResponse = Schema.Schema.Type<
  typeof ListBidResponseErrorsResponseSchema
>

export const ListBidResponsesWithoutBidsResponseSchema = Schema.Struct({
  bidResponseWithoutBidsStatusRows: Schema.optionalKey(
    Schema.Array(BidResponseWithoutBidsStatusRowSchema).annotate({
      description: 'List of rows, with counts of bid responses without bids aggregated by status.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
})

export type ListBidResponsesWithoutBidsResponse = Schema.Schema.Type<
  typeof ListBidResponsesWithoutBidsResponseSchema
>

export const ListClientUserInvitationsResponseSchema = Schema.Struct({
  invitations: Schema.optionalKey(
    Schema.Array(ClientUserInvitationSchema).annotate({
      description: 'The returned list of client users.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    }),
  ),
})

export type ListClientUserInvitationsResponse = Schema.Schema.Type<
  typeof ListClientUserInvitationsResponseSchema
>

export const ListClientUsersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(ClientUserSchema).annotate({ description: 'The returned list of client users.' }),
  ),
})

export type ListClientUsersResponse = Schema.Schema.Type<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = Schema.Struct({
  clients: Schema.optionalKey(
    Schema.Array(ClientSchema).annotate({ description: 'The returned list of clients.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
    }),
  ),
})

export type ListClientsResponse = Schema.Schema.Type<typeof ListClientsResponseSchema>

export const ListCreativeStatusBreakdownByCreativeResponseSchema = Schema.Struct({
  filteredBidCreativeRows: Schema.optionalKey(
    Schema.Array(FilteredBidCreativeRowSchema).annotate({
      description:
        'List of rows, with counts of bids with a given creative status aggregated by creative.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing all creatives associated with a given filtered bid reason.',
})

export type ListCreativeStatusBreakdownByCreativeResponse = Schema.Schema.Type<
  typeof ListCreativeStatusBreakdownByCreativeResponseSchema
>

export const ListCreativeStatusBreakdownByDetailResponseSchema = Schema.Struct({
  detailType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of detail that the detail IDs represent.' }),
  ),
  filteredBidDetailRows: Schema.optionalKey(
    Schema.Array(FilteredBidDetailRowSchema).annotate({
      description:
        'List of rows, with counts of bids with a given creative status aggregated by detail.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing all details associated with a given filtered bid reason.',
})

export type ListCreativeStatusBreakdownByDetailResponse = Schema.Schema.Type<
  typeof ListCreativeStatusBreakdownByDetailResponseSchema
>

export const ListCreativesResponseSchema = Schema.Struct({
  creatives: Schema.optionalKey(
    Schema.Array(CreativeSchema).annotate({ description: 'The list of creatives.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'A response for listing creatives.' })

export type ListCreativesResponse = Schema.Schema.Type<typeof ListCreativesResponseSchema>

export const ListDealAssociationsResponseSchema = Schema.Struct({
  associations: Schema.optionalKey(
    Schema.Array(CreativeDealAssociationSchema).annotate({
      description: 'The list of associations.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
    }),
  ),
}).annotate({ description: 'A response for listing creative and deal associations' })

export type ListDealAssociationsResponse = Schema.Schema.Type<
  typeof ListDealAssociationsResponseSchema
>

export const ListFilterSetsResponseSchema = Schema.Struct({
  filterSets: Schema.optionalKey(
    Schema.Array(FilterSetSchema).annotate({
      description: 'The filter sets belonging to the buyer.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for listing filter sets.' })

export type ListFilterSetsResponse = Schema.Schema.Type<typeof ListFilterSetsResponseSchema>

export const ListFilteredBidRequestsResponseSchema = Schema.Struct({
  calloutStatusRows: Schema.optionalKey(
    Schema.Array(CalloutStatusRowSchema).annotate({
      description:
        'List of rows, with counts of filtered bid requests aggregated by callout status.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
})

export type ListFilteredBidRequestsResponse = Schema.Schema.Type<
  typeof ListFilteredBidRequestsResponseSchema
>

export const ListFilteredBidsResponseSchema = Schema.Struct({
  creativeStatusRows: Schema.optionalKey(
    Schema.Array(CreativeStatusRowSchema).annotate({
      description:
        'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for listing all reasons that bids were filtered from the auction.',
})

export type ListFilteredBidsResponse = Schema.Schema.Type<typeof ListFilteredBidsResponseSchema>

export const ListImpressionMetricsResponseSchema = Schema.Struct({
  impressionMetricsRows: Schema.optionalKey(
    Schema.Array(ImpressionMetricsRowSchema).annotate({
      description: 'List of rows, each containing a set of impression metrics.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing the metrics that are measured in number of impressions.',
})

export type ListImpressionMetricsResponse = Schema.Schema.Type<
  typeof ListImpressionMetricsResponseSchema
>

export const ListLosingBidsResponseSchema = Schema.Struct({
  creativeStatusRows: Schema.optionalKey(
    Schema.Array(CreativeStatusRowSchema).annotate({
      description:
        'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response message for listing all reasons that bids lost in the auction.',
})

export type ListLosingBidsResponse = Schema.Schema.Type<typeof ListLosingBidsResponseSchema>

export const NonBillableWinningBidStatusRowSchema = Schema.Struct({
  bidCount: Schema.optionalKey(
    MetricValueSchema.annotate({ description: 'The number of bids with the specified status.' }),
  ),
  rowDimensions: Schema.optionalKey(
    RowDimensionsSchema.annotate({
      description: 'The values of all dimensions associated with metric values in this row.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'AD_NOT_RENDERED',
      'INVALID_IMPRESSION',
      'FATAL_VAST_ERROR',
      'LOST_IN_MEDIATION',
    ]).annotate({ description: 'The status specifying why the winning bids were not billed.' }),
  ),
}).annotate({
  description:
    'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
})

export type NonBillableWinningBidStatusRow = Schema.Schema.Type<
  typeof NonBillableWinningBidStatusRowSchema
>

export const ListNonBillableWinningBidsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
    }),
  ),
  nonBillableWinningBidStatusRows: Schema.optionalKey(
    Schema.Array(NonBillableWinningBidStatusRowSchema).annotate({
      description: 'List of rows, with counts of bids not billed aggregated by reason.',
    }),
  ),
}).annotate({
  description:
    'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
})

export type ListNonBillableWinningBidsResponse = Schema.Schema.Type<
  typeof ListNonBillableWinningBidsResponseSchema
>

export const SellerSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
    }),
  ),
  subAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Ad manager network code for the seller.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
})

export type Seller = Schema.Schema.Type<typeof SellerSchema>

export const ProductSchema = Schema.Struct({
  availableEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
    }),
  ),
  availableStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Creation time.' })),
  creatorContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Optional contact information for the creator of this product.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for this product as set by the seller.',
    }),
  ),
  hasCreatorSignedOff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for the product.' }),
  ),
  productRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The revision number of the product (auto-assigned by Marketplace).',
    }),
  ),
  publisherProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
    }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({
      description: 'Information about the seller that created this product.',
    }),
  ),
  syndicationProduct: Schema.optionalKey(
    Schema.Literals([
      'SYNDICATION_PRODUCT_UNSPECIFIED',
      'CONTENT',
      'MOBILE',
      'VIDEO',
      'GAMES',
    ]).annotate({ description: 'The syndication product associated with the deal.' }),
  ),
  targetingCriterion: Schema.optionalKey(
    Schema.Array(TargetingCriteriaSchema).annotate({
      description:
        'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
    }),
  ),
  terms: Schema.optionalKey(
    DealTermsSchema.annotate({ description: 'The negotiable terms of the deal.' }),
  ),
  updateTime: Schema.optionalKey(Schema.String.annotate({ description: 'Time of last update.' })),
  webPropertyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
    }),
  ),
}).annotate({
  description:
    'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ListProductsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'List pagination support.' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({
      description: 'The list of matching products at their head revision number.',
    }),
  ),
}).annotate({ description: 'Response message for listing products visible to the buyer.' })

export type ListProductsResponse = Schema.Schema.Type<typeof ListProductsResponseSchema>

export const ProposalSchema = Schema.Struct({
  billedBuyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description: 'Output only. Reference to the buyer that will get billed for this proposal.',
      readOnly: true,
    }),
  ),
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  buyerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Contact information for the buyer.',
    }),
  ),
  buyerPrivateData: Schema.optionalKey(
    PrivateDataSchema.annotate({ description: 'Private data for buyer. (hidden from seller).' }),
  ),
  deals: Schema.optionalKey(
    Schema.Array(DealSchema).annotate({
      description:
        'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name for the proposal.' }),
  ),
  isRenegotiating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. True if the proposal is being renegotiated.',
      readOnly: true,
    }),
  ),
  isSetupComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True, if the buyside inventory setup is complete for this proposal.',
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
  notes: Schema.optionalKey(
    Schema.Array(NoteSchema).annotate({
      description: 'Output only. The notes associated with this proposal.',
      readOnly: true,
    }),
  ),
  originatorRole: Schema.optionalKey(
    Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
      description: 'Output only. Indicates whether the buyer/seller created the proposal.',
      readOnly: true,
    }),
  ),
  privateAuctionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Private auction ID if this proposal is a private auction proposal.',
      readOnly: true,
    }),
  ),
  proposalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique ID of the proposal.',
      readOnly: true,
    }),
  ),
  proposalRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
      readOnly: true,
    }),
  ),
  proposalState: Schema.optionalKey(
    Schema.Literals([
      'PROPOSAL_STATE_UNSPECIFIED',
      'PROPOSED',
      'BUYER_ACCEPTED',
      'SELLER_ACCEPTED',
      'CANCELED',
      'FINALIZED',
    ]).annotate({ description: 'Output only. The current state of the proposal.', readOnly: true }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({
      description:
        'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }),
  ),
  sellerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Output only. Contact information for the seller.',
      readOnly: true,
    }),
  ),
  termsAndConditions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The terms and conditions set by the publisher for this proposal.',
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
    "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
      'AMAZON_FIRETV',
      'PLAYSTATION',
      'XBOX',
      'SAMSUNG_TV',
      'AMAZON',
      'OPPO',
      'SAMSUNG',
      'VIVO',
      'XIAOMI',
    ]).annotate({ description: 'The app store the app belongs to.' }),
  ),
  externalAppId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The external ID for the app from its app store.' }),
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
  buyerPitchStatement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
    }),
  ),
  directDealsContact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the publisher profile.' }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
    }),
  ),
  googlePlusUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "URL to publisher's Google+ page." }),
  ),
  isParent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
  overview: Schema.optionalKey(
    Schema.String.annotate({ description: 'Overview of the publisher.' }),
  ),
  programmaticDealsContact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
    }),
  ),
  publisherProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for publisher profile.' }),
  ),
  rateCardInfoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to a publisher rate card.' }),
  ),
  samplePageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to a sample content page.' }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({ description: 'Seller of the publisher profile.' }),
  ),
  topHeadlines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
    }),
  ),
}).annotate({
  description:
    'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
})

export type PublisherProfile = Schema.Schema.Type<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'List pagination support' }),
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

export const PauseProposalDealsRequestSchema = Schema.Struct({
  externalDealIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
    }),
  ),
}).annotate({ description: 'Request message to pause serving for finalized deals.' })

export type PauseProposalDealsRequest = Schema.Schema.Type<typeof PauseProposalDealsRequestSchema>

export const PauseProposalRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
    }),
  ),
}).annotate({ description: 'Request message to pause serving for an already-finalized proposal.' })

export type PauseProposalRequest = Schema.Schema.Type<typeof PauseProposalRequestSchema>

export const RemoveDealAssociationRequestSchema = Schema.Struct({
  association: Schema.optionalKey(
    CreativeDealAssociationSchema.annotate({
      description: 'The association between a creative and a deal that should be removed.',
    }),
  ),
}).annotate({
  description: 'A request for removing the association between a deal and a creative.',
})

export type RemoveDealAssociationRequest = Schema.Schema.Type<
  typeof RemoveDealAssociationRequestSchema
>

export const ResumeProposalDealsRequestSchema = Schema.Struct({
  externalDealIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
    }),
  ),
}).annotate({
  description: 'Request message to resume (unpause) serving for already-finalized deals.',
})

export type ResumeProposalDealsRequest = Schema.Schema.Type<typeof ResumeProposalDealsRequestSchema>

export const ResumeProposalRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message to resume (unpause) serving for an already-finalized proposal.',
})

export type ResumeProposalRequest = Schema.Schema.Type<typeof ResumeProposalRequestSchema>

export const StopWatchingCreativeRequestSchema = Schema.Struct({}).annotate({
  description: 'A request for stopping notifications for changes to creative Status.',
})

export type StopWatchingCreativeRequest = Schema.Schema.Type<
  typeof StopWatchingCreativeRequestSchema
>

export const WatchCreativeRequestSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
    }),
  ),
}).annotate({ description: 'A request for watching changes to creative Status.' })

export type WatchCreativeRequest = Schema.Schema.Type<typeof WatchCreativeRequestSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
      partnerClientId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClientsResponseSchema),
})

export const postV2beta1AccountsAccountIdClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, clientAccountId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, clientAccountId: Schema.String }),
  ),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, clientAccountId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(ListClientUserInvitationsResponseSchema),
})

export const postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, clientAccountId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(ClientUserInvitationSchema),
  response: Schema.toStandardSchemaV1(ClientUserInvitationSchema),
})

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        clientAccountId: Schema.String,
        invitationId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(ClientUserInvitationSchema),
  })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, clientAccountId: Schema.String }),
  ),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      clientAccountId: Schema.String,
      userId: Schema.String,
    }),
  ),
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
  response: Schema.toStandardSchemaV1(ClientUserSchema),
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String,
      clientAccountId: Schema.String,
      userId: Schema.String,
    }),
  ),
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

export const getV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCreativesResponseSchema),
})

export const postV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
      duplicateIdMode: Schema.optionalKey(
        Schema.Literals(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const putV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
  ),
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
      query: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDealAssociationsResponseSchema),
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(AddDealAssociationRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(RemoveDealAssociationRequestSchema),
    response: Schema.toStandardSchemaV1(EmptySchema),
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(StopWatchingCreativeRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, creativeId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(WatchCreativeRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV2beta1AccountsAccountIdFinalizedProposalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
      filterSyntax: Schema.optionalKey(
        Schema.Literals(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
      ),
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

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(PauseProposalDealsRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(ResumeProposalDealsRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getV2beta1AccountsAccountIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListProductsResponseSchema),
})

export const getV2beta1AccountsAccountIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, productId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
      filterSyntax: Schema.optionalKey(
        Schema.Literals(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
      ),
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

export const postV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ProposalSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const putV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(ProposalSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
    ),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(CompleteSetupRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(PauseProposalRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, proposalId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(ResumeProposalRequestSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getV2beta1AccountsAccountIdPublisherProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListPublisherProfilesResponseSchema),
})

export const getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, publisherProfileId: Schema.String }),
  ),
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

export const getV2beta1FilterSetNameBidMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListBidMetricsResponseSchema),
})

export const getV2beta1FilterSetNameBidResponseErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListBidResponseErrorsResponseSchema),
})

export const getV2beta1FilterSetNameBidResponsesWithoutBidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListBidResponsesWithoutBidsResponseSchema),
})

export const getV2beta1FilterSetNameFilteredBidRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListFilteredBidRequestsResponseSchema),
})

export const getV2beta1FilterSetNameFilteredBidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListFilteredBidsResponseSchema),
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterSetName: Schema.String,
      creativeStatusId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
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
  response: Schema.toStandardSchemaV1(ListCreativeStatusBreakdownByCreativeResponseSchema),
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterSetName: Schema.String,
      creativeStatusId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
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
  response: Schema.toStandardSchemaV1(ListCreativeStatusBreakdownByDetailResponseSchema),
})

export const getV2beta1FilterSetNameImpressionMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListImpressionMetricsResponseSchema),
})

export const getV2beta1FilterSetNameLosingBidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListLosingBidsResponseSchema),
})

export const getV2beta1FilterSetNameNonBillableWinningBidsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filterSetName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListNonBillableWinningBidsResponseSchema),
})

export const getV2beta1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(FilterSetSchema),
})

export const deleteV2beta1NameHandler = defineHandler({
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

export const getV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListFilterSetsResponseSchema),
})

export const postV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerName: Schema.String })),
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
      isTransient: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterSetSchema),
  response: Schema.toStandardSchemaV1(FilterSetSchema),
})
