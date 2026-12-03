import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const AbsoluteDateRangeSchema = z
  .object({
    endDate: DateSchema.meta({
      description:
        'The end date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or after start_date.',
    }).exactOptional(),
    startDate: DateSchema.meta({
      description:
        'The start date of the range (inclusive). Must be within the 30 days leading up to current date, and must be equal to or before end_date.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An absolute date range, specified by its start date and end date. The supported range of dates begins 30 days before today and ends today. Validity checked upon filter set creation. If a filter set with an absolute date range is run at a later date more than 30 days after start_date, it will fail.',
  })

export type AbsoluteDateRange = z.infer<typeof AbsoluteDateRangeSchema>

export const AcceptProposalRequestSchema = z
  .object({
    proposalRevision: z
      .string()
      .meta({ description: 'The last known client revision number of the proposal.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to accept a proposal.' })

export type AcceptProposalRequest = z.infer<typeof AcceptProposalRequestSchema>

export const AdSizeSchema = z
  .object({
    height: z
      .string()
      .meta({
        description:
          'The height of the ad slot in pixels. This field will be present only when size type is `PIXEL`.',
      })
      .exactOptional(),
    sizeType: z
      .enum(['SIZE_TYPE_UNSPECIFIED', 'PIXEL', 'INTERSTITIAL', 'NATIVE', 'FLUID'])
      .meta({ description: 'The size type of the ad slot.' })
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

export const AdTechnologyProvidersSchema = z
  .object({
    detectedProviderIds: z
      .array(z.string())
      .meta({
        description:
          'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If the creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the (Google bid protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/realtime-bidding-proto] and the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the (OpenRTB protocol)[https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-adx-proto], and a bid is submitted with that creative for an impression that will serve to an EEA user, the bid will be filtered before the auction.',
      })
      .exactOptional(),
    hasUnidentifiedProvider: z
      .boolean()
      .meta({
        description:
          'Whether the creative contains an unidentified ad technology provider. If true for a given creative, any bid submitted with that creative for an impression that will serve to an EEA user will be filtered before the auction.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detected ad technology provider information.' })

export type AdTechnologyProviders = z.infer<typeof AdTechnologyProvidersSchema>

export const CreativeDealAssociationSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The account the creative belongs to.' })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({ description: 'The ID of the creative associated with the deal.' })
      .exactOptional(),
    dealsId: z
      .string()
      .meta({ description: 'The externalDealId for the deal associated with the creative.' })
      .exactOptional(),
  })
  .meta({ description: 'The association between a creative and a deal.' })

export type CreativeDealAssociation = z.infer<typeof CreativeDealAssociationSchema>

export const AddDealAssociationRequestSchema = z
  .object({
    association: CreativeDealAssociationSchema.meta({
      description: 'The association between a creative and a deal that should be added.',
    }).exactOptional(),
  })
  .meta({ description: 'A request for associating a deal and a creative.' })

export type AddDealAssociationRequest = z.infer<typeof AddDealAssociationRequestSchema>

export const NoteSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp for when this note was created.',
        readOnly: true,
      })
      .exactOptional(),
    creatorRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({
        description: 'Output only. The role of the person (buyer/seller) creating the note.',
        readOnly: true,
      })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description:
          'The actual note to attach. (max-length: 1024 unicode code units) Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      })
      .exactOptional(),
    noteId: z
      .string()
      .meta({ description: 'Output only. The unique ID for the note.', readOnly: true })
      .exactOptional(),
    proposalRevision: z
      .string()
      .meta({
        description: 'Output only. The revision number of the proposal when the note is created.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A proposal may be associated to several notes.' })

export type Note = z.infer<typeof NoteSchema>

export const AddNoteRequestSchema = z
  .object({ note: NoteSchema.meta({ description: 'Details of the note to add.' }).exactOptional() })
  .meta({ description: 'Request message for adding a note to a given proposal.' })

export type AddNoteRequest = z.infer<typeof AddNoteRequestSchema>

export const AppContextSchema = z
  .object({
    appTypes: z
      .array(z.enum(['NATIVE', 'WEB']))
      .meta({ description: 'The app types this restriction applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. The app type the restriction applies to for mobile device.' })

export type AppContext = z.infer<typeof AppContextSchema>

export const AuctionContextSchema = z
  .object({
    auctionTypes: z
      .array(z.enum(['OPEN_AUCTION', 'DIRECT_DEALS']))
      .meta({ description: 'The auction types this restriction applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. The auction type the restriction applies to.' })

export type AuctionContext = z.infer<typeof AuctionContextSchema>

export const MetricValueSchema = z
  .object({
    value: z.string().meta({ description: 'The expected value of the metric.' }).exactOptional(),
    variance: z
      .string()
      .meta({
        description:
          'The variance (for example, square of the standard deviation) of the metric value. If value is exact, variance is 0. Can be used to calculate margin of error as a percentage of value, using the following formula, where Z is the standard constant that depends on the preferred size of the confidence interval (for example, for 90% confidence interval, use Z = 1.645): marginOfError = 100 * Z * sqrt(variance) / value',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A metric value, with an expected value and a variance; represents a count that may be either exact or estimated (for example, when sampled).',
  })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const TimeIntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The timestamp marking the end of the range (exclusive) for which data is included.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The timestamp marking the start of the range (inclusive) for which data is included.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An interval of time, with an absolute start and end.' })

export type TimeInterval = z.infer<typeof TimeIntervalSchema>

export const RowDimensionsSchema = z
  .object({
    publisherIdentifier: z
      .string()
      .meta({
        description:
          'The publisher identifier for this row, if a breakdown by [BreakdownDimension.PUBLISHER_IDENTIFIER](https://developers.google.com/authorized-buyers/apis/reference/rest/v2beta1/bidders.accounts.filterSets#FilterSet.BreakdownDimension) was requested.',
      })
      .exactOptional(),
    timeInterval: TimeIntervalSchema.meta({
      description: 'The time interval that this row represents.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A response may include multiple rows, breaking down along various dimensions. Encapsulates the values of all dimensions for a given row.',
  })

export type RowDimensions = z.infer<typeof RowDimensionsSchema>

export const BidMetricsRowSchema = z
  .object({
    bids: MetricValueSchema.meta({
      description: 'The number of bids that Ad Exchange received from the buyer.',
    }).exactOptional(),
    bidsInAuction: MetricValueSchema.meta({
      description: 'The number of bids that were permitted to compete in the auction.',
    }).exactOptional(),
    billedImpressions: MetricValueSchema.meta({
      description:
        'The number of bids for which the buyer was billed. Also called valid impressions as invalid impressions are not billed.',
    }).exactOptional(),
    impressionsWon: MetricValueSchema.meta({
      description: 'The number of bids that won the auction.',
    }).exactOptional(),
    measurableImpressions: MetricValueSchema.meta({
      description:
        'The number of bids for which the corresponding impression was measurable for viewability (as defined by Active View).',
    }).exactOptional(),
    reachedQueries: MetricValueSchema.meta({
      description:
        'The number of bids that won the auction and also won the mediation waterfall (if any).',
    }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
    viewableImpressions: MetricValueSchema.meta({
      description:
        'The number of bids for which the corresponding impression was viewable (as defined by Active View).',
    }).exactOptional(),
  })
  .meta({
    description:
      'The set of metrics that are measured in numbers of bids, representing how many bids with the specified dimension values were considered eligible at each stage of the bidding funnel;',
  })

export type BidMetricsRow = z.infer<typeof BidMetricsRowSchema>

export const BidResponseWithoutBidsStatusRowSchema = z
  .object({
    impressionCount: MetricValueSchema.meta({
      description:
        'The number of impressions for which there was a bid response with the specified status.',
    }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
    status: z
      .enum([
        'STATUS_UNSPECIFIED',
        'RESPONSES_WITHOUT_BIDS',
        'RESPONSES_WITHOUT_BIDS_FOR_ACCOUNT',
        'RESPONSES_WITHOUT_BIDS_FOR_DEAL',
      ])
      .meta({
        description:
          'The status specifying why the bid responses were considered to have no applicable bids.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The number of impressions with the specified dimension values that were considered to have no applicable bids, as described by the specified status.',
  })

export type BidResponseWithoutBidsStatusRow = z.infer<typeof BidResponseWithoutBidsStatusRowSchema>

export const BuyerSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Authorized Buyers account ID of the buyer.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a buyer of inventory. Each buyer is identified by a unique Authorized Buyers account ID.',
  })

export type Buyer = z.infer<typeof BuyerSchema>

export const CalloutStatusRowSchema = z
  .object({
    calloutStatusId: z
      .int32()
      .meta({
        description:
          'The ID of the callout status. See [callout-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/callout-status-codes).',
      })
      .exactOptional(),
    impressionCount: MetricValueSchema.meta({
      description:
        'The number of impressions for which there was a bid request or bid response with the specified callout status.',
    }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The number of impressions with the specified dimension values where the corresponding bid request or bid response was not successful, as described by the specified callout status.',
  })

export type CalloutStatusRow = z.infer<typeof CalloutStatusRowSchema>

export const CancelNegotiationRequestSchema = z
  .object({})
  .meta({ description: 'Request to cancel an ongoing negotiation.' })

export type CancelNegotiationRequest = z.infer<typeof CancelNegotiationRequestSchema>

export const ClientSchema = z
  .object({
    clientAccountId: z
      .string()
      .meta({
        description:
          'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
      })
      .exactOptional(),
    clientName: z
      .string()
      .meta({
        description:
          'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
      })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
      })
      .exactOptional(),
    entityName: z
      .string()
      .meta({
        description:
          'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
      })
      .exactOptional(),
    entityType: z
      .enum([
        'ENTITY_TYPE_UNSPECIFIED',
        'ADVERTISER',
        'BRAND',
        'AGENCY',
        'ENTITY_TYPE_UNCLASSIFIED',
      ])
      .meta({
        description:
          'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
      })
      .exactOptional(),
    partnerClientId: z
      .string()
      .meta({
        description:
          'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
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
          'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
      })
      .exactOptional(),
    status: z
      .enum(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE'])
      .meta({ description: 'The status of the client buyer.' })
      .exactOptional(),
    visibleToSeller: z
      .boolean()
      .meta({ description: 'Whether the client buyer will be visible to sellers.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A client resource represents a client buyer—an agency, a brand, or an advertiser customer of the sponsor buyer. Users associated with the client buyer have restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the client buyer. All fields are required unless otherwise specified.',
  })

export type Client = z.infer<typeof ClientSchema>

export const ClientUserSchema = z
  .object({
    clientAccountId: z
      .string()
      .meta({
        description:
          'Numerical account ID of the client buyer with which the user is associated; the buyer must be a client of the current sponsor buyer. The value of this field is ignored in an update operation.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "User's email address. The value of this field is ignored in an update operation.",
      })
      .exactOptional(),
    status: z
      .enum(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED'])
      .meta({ description: 'The status of the client user.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'The unique numerical ID of the client user that has accepted an invitation. The value of this field is ignored in an update operation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A client user is created under a client buyer and has restricted access to the Marketplace and certain other sections of the Authorized Buyers UI based on the role granted to the associated client buyer. The only way a new client user can be created is through accepting an email invitation (see the accounts.clients.invitations.create method). All fields are required unless otherwise specified.',
  })

export type ClientUser = z.infer<typeof ClientUserSchema>

export const ClientUserInvitationSchema = z
  .object({
    clientAccountId: z
      .string()
      .meta({
        description:
          'Numerical account ID of the client buyer that the invited user is associated with. The value of this field is ignored in create operations.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
      })
      .exactOptional(),
    invitationId: z
      .string()
      .meta({
        description:
          'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An invitation for a new client user to get access to the Authorized Buyers UI. All fields are required unless otherwise specified.',
  })

export type ClientUserInvitation = z.infer<typeof ClientUserInvitationSchema>

export const CompleteSetupRequestSchema = z
  .object({})
  .meta({
    description: "Request message for indicating that the proposal's setup step is complete.",
  })

export type CompleteSetupRequest = z.infer<typeof CompleteSetupRequestSchema>

export const ContactInformationSchema = z
  .object({
    email: z.string().meta({ description: 'Email address for the contact.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the contact.' }).exactOptional(),
  })
  .meta({ description: 'Contains information on how a buyer or seller can be reached.' })

export type ContactInformation = z.infer<typeof ContactInformationSchema>

export const LocationContextSchema = z
  .object({
    geoCriteriaIds: z
      .array(z.int32())
      .meta({
        description:
          'IDs representing the geo location for this context. Refer to the [geo-table.csv](https://storage.googleapis.com/adx-rtb-dictionaries/geo-table.csv) file for different geo criteria IDs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Output only. The Geo criteria the restriction applies to.' })

export type LocationContext = z.infer<typeof LocationContextSchema>

export const PlatformContextSchema = z
  .object({
    platforms: z
      .array(z.enum(['DESKTOP', 'ANDROID', 'IOS']))
      .meta({ description: 'The platforms this restriction applies to.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. The type of platform the restriction applies to.' })

export type PlatformContext = z.infer<typeof PlatformContextSchema>

export const SecurityContextSchema = z
  .object({
    securities: z
      .array(z.enum(['INSECURE', 'SSL']))
      .meta({ description: 'The security types in this context.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. A security context.' })

export type SecurityContext = z.infer<typeof SecurityContextSchema>

export const ServingContextSchema = z
  .object({
    all: z.literal('SIMPLE_CONTEXT').meta({ description: 'Matches all contexts.' }).exactOptional(),
    appType: AppContextSchema.meta({
      description: 'Matches impressions for a particular app type.',
    }).exactOptional(),
    auctionType: AuctionContextSchema.meta({
      description: 'Matches impressions for a particular auction type.',
    }).exactOptional(),
    location: LocationContextSchema.meta({
      description: 'Matches impressions coming from users *or* publishers in a specific location.',
    }).exactOptional(),
    platform: PlatformContextSchema.meta({
      description: 'Matches impressions coming from a particular platform.',
    }).exactOptional(),
    securityType: SecurityContextSchema.meta({
      description: 'Matches impressions for a particular security type.',
    }).exactOptional(),
  })
  .meta({ description: 'The serving context for this restriction.' })

export type ServingContext = z.infer<typeof ServingContextSchema>

export const CorrectionSchema = z
  .object({
    contexts: z
      .array(ServingContextSchema)
      .meta({ description: 'The contexts for the correction.' })
      .exactOptional(),
    details: z
      .array(z.string())
      .meta({ description: 'Additional details about what was corrected.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of correction that was applied to the creative.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. Shows any corrections that were applied to this creative.' })

export type Correction = z.infer<typeof CorrectionSchema>

export const HtmlContentSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'The height of the HTML snippet in pixels.' })
      .exactOptional(),
    snippet: z
      .string()
      .meta({ description: 'The HTML snippet that displays the ad when inserted in the web page.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'The width of the HTML snippet in pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'HTML content for a creative.' })

export type HtmlContent = z.infer<typeof HtmlContentSchema>

export const ImageSchema = z
  .object({
    height: z.int32().meta({ description: 'Image height in pixels.' }).exactOptional(),
    url: z.string().meta({ description: 'The URL of the image.' }).exactOptional(),
    width: z.int32().meta({ description: 'Image width in pixels.' }).exactOptional(),
  })
  .meta({
    description:
      'An image resource. You may provide a larger image than was requested, so long as the aspect ratio is preserved.',
  })

export type Image = z.infer<typeof ImageSchema>

export const NativeContentSchema = z
  .object({
    advertiserName: z
      .string()
      .meta({
        description: 'The name of the advertiser or sponsor, to be displayed in the ad creative.',
      })
      .exactOptional(),
    appIcon: ImageSchema.meta({
      description: 'The app icon, for app download ads.',
    }).exactOptional(),
    body: z.string().meta({ description: 'A long description of the ad.' }).exactOptional(),
    callToAction: z
      .string()
      .meta({ description: 'A label for the button that the user is supposed to click.' })
      .exactOptional(),
    clickLinkUrl: z
      .string()
      .meta({ description: 'The URL that the browser/SDK will load when the user clicks the ad.' })
      .exactOptional(),
    clickTrackingUrl: z
      .string()
      .meta({ description: 'The URL to use for click tracking.' })
      .exactOptional(),
    headline: z.string().meta({ description: 'A short title for the ad.' }).exactOptional(),
    image: ImageSchema.meta({ description: 'A large image.' }).exactOptional(),
    logo: ImageSchema.meta({
      description: "A smaller image, for the advertiser's logo.",
    }).exactOptional(),
    priceDisplayText: z
      .string()
      .meta({ description: 'The price of the promoted app including currency info.' })
      .exactOptional(),
    starRating: z
      .number()
      .meta({ description: 'The app rating in the app store. Must be in the range [0-5].' })
      .exactOptional(),
    storeUrl: z
      .string()
      .meta({ description: 'The URL to the app store to purchase/download the promoted app.' })
      .exactOptional(),
    videoUrl: z
      .string()
      .meta({ description: 'The URL to fetch a native video ad.' })
      .exactOptional(),
  })
  .meta({ description: 'Native content for a creative.' })

export type NativeContent = z.infer<typeof NativeContentSchema>

export const DisapprovalSchema = z
  .object({
    details: z
      .array(z.string())
      .meta({ description: 'Additional details about the reason for disapproval.' })
      .exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ description: 'The categorized reason for disapproval.' })
      .exactOptional(),
  })
  .meta({ description: 'Output only. The reason and details for a disapproval.' })

export type Disapproval = z.infer<typeof DisapprovalSchema>

export const ServingRestrictionSchema = z
  .object({
    contexts: z
      .array(ServingContextSchema)
      .meta({ description: 'The contexts for the restriction.' })
      .exactOptional(),
    disapproval: DisapprovalSchema.meta({
      description:
        'Disapproval bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method.',
    }).exactOptional(),
    disapprovalReasons: z
      .array(DisapprovalSchema)
      .meta({
        description:
          'Any disapprovals bound to this restriction. Only present if status=DISAPPROVED. Can be used to filter the response of the creatives.list method. Deprecated; use disapproval field instead.',
      })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'DISAPPROVAL', 'PENDING_REVIEW'])
      .meta({
        description:
          'The status of the creative in this context (for example, it has been explicitly disapproved or is pending review).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Output only. A representation of the status of an ad in a specific context. A context here relates to where something ultimately serves (for example, a user or publisher geo, a platform, an HTTPS versus HTTP request, or the type of auction).',
  })

export type ServingRestriction = z.infer<typeof ServingRestrictionSchema>

export const VideoContentSchema = z
  .object({
    videoUrl: z.string().meta({ description: 'The URL to fetch a video ad.' }).exactOptional(),
    videoVastXml: z
      .string()
      .meta({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video content for a creative.' })

export type VideoContent = z.infer<typeof VideoContentSchema>

export const CreativeSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The account that this creative belongs to. Can be used to filter the response of the creatives.list method.',
      })
      .exactOptional(),
    adChoicesDestinationUrl: z
      .string()
      .meta({ description: 'The link to AdChoices destination page.' })
      .exactOptional(),
    adTechnologyProviders: AdTechnologyProvidersSchema.meta({
      description: 'Output only. The detected ad technology providers.',
    }).exactOptional(),
    advertiserName: z
      .string()
      .meta({ description: 'The name of the company being advertised in the creative.' })
      .exactOptional(),
    agencyId: z.string().meta({ description: 'The agency ID for this creative.' }).exactOptional(),
    apiUpdateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of the creative through the API.',
      })
      .exactOptional(),
    attributes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
      })
      .exactOptional(),
    clickThroughUrls: z
      .array(z.string())
      .meta({ description: 'The set of destination URLs for the creative.' })
      .exactOptional(),
    corrections: z
      .array(CorrectionSchema)
      .meta({
        description: 'Output only. Shows any corrections that were applied to this creative.',
      })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({
        description:
          'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
      })
      .exactOptional(),
    dealsStatus: z
      .enum([
        'STATUS_UNSPECIFIED',
        'NOT_CHECKED',
        'CONDITIONALLY_APPROVED',
        'APPROVED',
        'DISAPPROVED',
        'PENDING_REVIEW',
        'STATUS_TYPE_UNSPECIFIED',
      ])
      .meta({
        description:
          "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      })
      .exactOptional(),
    declaredClickThroughUrls: z
      .array(z.string())
      .meta({ description: 'The set of declared destination URLs for the creative.' })
      .exactOptional(),
    detectedAdvertiserIds: z
      .array(z.string())
      .meta({ description: 'Output only. Detected advertiser IDs, if any.' })
      .exactOptional(),
    detectedDomains: z
      .array(z.string())
      .meta({ description: 'Output only. The detected domains for this creative.' })
      .exactOptional(),
    detectedLanguages: z
      .array(z.string())
      .meta({
        description:
          'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
      })
      .exactOptional(),
    detectedProductCategories: z
      .array(z.int32())
      .meta({
        description:
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
      })
      .exactOptional(),
    detectedSensitiveCategories: z
      .array(z.int32())
      .meta({
        description:
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
      })
      .exactOptional(),
    html: HtmlContentSchema.meta({ description: 'An HTML creative.' }).exactOptional(),
    impressionTrackingUrls: z
      .array(z.string())
      .meta({ description: 'The set of URLs to be called to record an impression.' })
      .exactOptional(),
    native: NativeContentSchema.meta({ description: 'A native creative.' }).exactOptional(),
    openAuctionStatus: z
      .enum([
        'STATUS_UNSPECIFIED',
        'NOT_CHECKED',
        'CONDITIONALLY_APPROVED',
        'APPROVED',
        'DISAPPROVED',
        'PENDING_REVIEW',
        'STATUS_TYPE_UNSPECIFIED',
      ])
      .meta({
        description:
          "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      })
      .exactOptional(),
    restrictedCategories: z
      .array(z.enum(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL']))
      .meta({
        description: 'All restricted categories for the ads that may be shown from this creative.',
      })
      .exactOptional(),
    servingRestrictions: z
      .array(ServingRestrictionSchema)
      .meta({
        description:
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
      })
      .exactOptional(),
    vendorIds: z
      .array(z.int32())
      .meta({
        description:
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({ description: 'Output only. The version of this creative.' })
      .exactOptional(),
    video: VideoContentSchema.meta({ description: 'A video creative.' }).exactOptional(),
  })
  .meta({ description: 'A creative and its classification data.' })

export type Creative = z.infer<typeof CreativeSchema>

export const CreativeSpecificationSchema = z
  .object({
    creativeCompanionSizes: z
      .array(AdSizeSchema)
      .meta({ description: 'Companion sizes may be filled in only when this is a video creative.' })
      .exactOptional(),
    creativeSize: AdSizeSchema.meta({ description: 'The size of the creative.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents information for a creative that is associated with a Programmatic Guaranteed/Preferred Deal in Ad Manager.',
  })

export type CreativeSpecification = z.infer<typeof CreativeSpecificationSchema>

export const CreativeRestrictionsSchema = z
  .object({
    creativeFormat: z
      .enum(['CREATIVE_FORMAT_UNSPECIFIED', 'DISPLAY', 'VIDEO'])
      .meta({
        description: 'The format of the environment that the creatives will be displayed in.',
      })
      .exactOptional(),
    creativeSpecifications: z.array(CreativeSpecificationSchema).exactOptional(),
    skippableAdType: z
      .enum(['SKIPPABLE_AD_TYPE_UNSPECIFIED', 'SKIPPABLE', 'INSTREAM_SELECT', 'NOT_SKIPPABLE'])
      .meta({ description: 'Skippable video ads allow viewers to skip ads after 5 seconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents creative restrictions associated to Programmatic Guaranteed/ Preferred Deal in Ad Manager. This doesn't apply to Private Auction and AdX Preferred Deals.",
  })

export type CreativeRestrictions = z.infer<typeof CreativeRestrictionsSchema>

export const SizeSchema = z
  .object({
    height: z.int32().meta({ description: 'The height of the creative.' }).exactOptional(),
    width: z.int32().meta({ description: 'The width of the creative' }).exactOptional(),
  })
  .meta({
    description:
      'Message depicting the size of the creative. The units of width and height depend on the type of the targeting.',
  })

export type Size = z.infer<typeof SizeSchema>

export const CreativeSizeSchema = z
  .object({
    allowedFormats: z
      .array(z.enum(['UNKNOWN', 'AUDIO']))
      .meta({
        description:
          'What formats are allowed by the publisher. If this repeated field is empty then all formats are allowed. For example, if this field contains AllowedFormatType.AUDIO then the publisher only allows an audio ad (without any video).',
      })
      .exactOptional(),
    companionSizes: z
      .array(SizeSchema)
      .meta({
        description:
          'For video creatives specifies the sizes of companion ads (if present). Companion sizes may be filled in only when creative_size_type = VIDEO',
      })
      .exactOptional(),
    creativeSizeType: z
      .enum(['CREATIVE_SIZE_TYPE_UNSPECIFIED', 'REGULAR', 'INTERSTITIAL', 'VIDEO', 'NATIVE'])
      .meta({ description: 'The creative size type.' })
      .exactOptional(),
    nativeTemplate: z
      .enum([
        'UNKNOWN_NATIVE_TEMPLATE',
        'NATIVE_CONTENT_AD',
        'NATIVE_APP_INSTALL_AD',
        'NATIVE_VIDEO_CONTENT_AD',
        'NATIVE_VIDEO_APP_INSTALL_AD',
      ])
      .meta({
        description:
          'Output only. The native template for this creative. It will have a value only if creative_size_type = CreativeSizeType.NATIVE.',
      })
      .exactOptional(),
    size: SizeSchema.meta({
      description: 'For regular or video creative size type, specifies the size of the creative',
    }).exactOptional(),
    skippableAdType: z
      .enum(['SKIPPABLE_AD_TYPE_UNSPECIFIED', 'GENERIC', 'INSTREAM_SELECT', 'NOT_SKIPPABLE'])
      .meta({
        description:
          'The type of skippable ad for this creative. It will have a value only if creative_size_type = CreativeSizeType.VIDEO.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the size of the creative.' })

export type CreativeSize = z.infer<typeof CreativeSizeSchema>

export const CreativeStatusRowSchema = z
  .object({
    bidCount: MetricValueSchema.meta({
      description: 'The number of bids with the specified status.',
    }).exactOptional(),
    creativeStatusId: z
      .int32()
      .meta({
        description:
          'The ID of the creative status. See [creative-status-codes](https://developers.google.com/authorized-buyers/rtb/downloads/creative-status-codes).',
      })
      .exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The number of bids with the specified dimension values that did not win the auction (either were filtered pre-auction or lost the auction), as described by the specified creative status.',
  })

export type CreativeStatusRow = z.infer<typeof CreativeStatusRowSchema>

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
      'Generic targeting used for targeting dimensions that contains a list of included and excluded numeric IDs.',
  })

export type CriteriaTargeting = z.infer<typeof CriteriaTargetingSchema>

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
      .meta({
        description: 'The day of the week to target. If unspecified, applicable to all days.',
      })
      .exactOptional(),
    endTime: TimeOfDaySchema.meta({
      description:
        'The ending time of the day for the ad to show (minute level granularity). The end time is exclusive. This field is not available for filtering in PQL queries.',
    }).exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description:
        'The starting time of day for the ad to show (minute level granularity). The start time is inclusive. This field is not available for filtering in PQL queries.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Daypart targeting message that specifies if the ad can be shown only during certain parts of a day/week.',
  })

export type DayPart = z.infer<typeof DayPartSchema>

export const DayPartTargetingSchema = z
  .object({
    dayParts: z
      .array(DayPartSchema)
      .meta({ description: 'A list of day part targeting criterion.' })
      .exactOptional(),
    timeZoneType: z
      .enum(['TIME_ZONE_SOURCE_UNSPECIFIED', 'PUBLISHER', 'USER'])
      .meta({ description: 'The timezone to use for interpreting the day part targeting.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the day part targeting criteria.' })

export type DayPartTargeting = z.infer<typeof DayPartTargetingSchema>

export const PrivateDataSchema = z
  .object({
    referenceId: z
      .string()
      .meta({
        description:
          'A buyer or seller specified reference ID. This can be queried in the list operations (max-length: 1024 unicode code units).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Buyers are allowed to store certain types of private data in a proposal/deal.',
  })

export type PrivateData = z.infer<typeof PrivateDataSchema>

export const DealPauseStatusSchema = z
  .object({
    buyerPauseReason: z
      .string()
      .meta({ description: "The buyer's reason for pausing, if the buyer paused the deal." })
      .exactOptional(),
    firstPausedBy: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({ description: 'The role of the person who first paused this deal.' })
      .exactOptional(),
    hasBuyerPaused: z
      .boolean()
      .meta({ description: 'True, if the buyer has paused the deal unilaterally.' })
      .exactOptional(),
    hasSellerPaused: z
      .boolean()
      .meta({ description: 'True, if the seller has paused the deal unilaterally.' })
      .exactOptional(),
    sellerPauseReason: z
      .string()
      .meta({ description: "The seller's reason for pausing, if the seller paused the deal." })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if either hasBuyerPaused or hasSellPaused is true.',
  })

export type DealPauseStatus = z.infer<typeof DealPauseStatusSchema>

export const DealServingMetadataSchema = z
  .object({
    dealPauseStatus: DealPauseStatusSchema.meta({
      description: 'Output only. Tracks which parties (if any) have paused a deal.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Message captures metadata about the serving status of a deal.' })

export type DealServingMetadata = z.infer<typeof DealServingMetadataSchema>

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
    pricingType: z
      .enum(['PRICING_TYPE_UNSPECIFIED', 'COST_PER_MILLE', 'COST_PER_DAY'])
      .meta({ description: 'The pricing type for the deal/product. (default: CPM)' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a price and a pricing type for a product / deal.' })

export type Price = z.infer<typeof PriceSchema>

export const PricePerBuyerSchema = z
  .object({
    advertiserIds: z
      .array(z.string())
      .meta({
        description:
          'The list of advertisers for this price when associated with this buyer. If empty, all advertisers with this buyer pay this price.',
      })
      .exactOptional(),
    buyer: BuyerSchema.meta({
      description:
        "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
    }).exactOptional(),
    price: PriceSchema.meta({ description: 'The specified price.' }).exactOptional(),
  })
  .meta({
    description:
      'Used to specify pricing rules for buyers/advertisers. Each PricePerBuyer in a product can become 0 or 1 deals. To check if there is a PricePerBuyer for a particular buyer or buyer/advertiser pair, we look for the most specific matching rule - we first look for a rule matching the buyer and advertiser, next a rule with the buyer but an empty advertiser list, and otherwise look for a matching rule where no buyer is set.',
  })

export type PricePerBuyer = z.infer<typeof PricePerBuyerSchema>

export const GuaranteedFixedPriceTermsSchema = z
  .object({
    fixedPrices: z
      .array(PricePerBuyerSchema)
      .meta({ description: 'Fixed price for the specified buyer.' })
      .exactOptional(),
    guaranteedImpressions: z
      .string()
      .meta({
        description:
          'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
      })
      .exactOptional(),
    guaranteedLooks: z
      .string()
      .meta({ description: 'Count of guaranteed looks. Required for deal, optional for product.' })
      .exactOptional(),
    impressionCap: z
      .string()
      .meta({
        description:
          'The lifetime impression cap for CPM sponsorship deals. The deal will stop serving when the cap is reached.',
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
          "For sponsorship deals, this is the percentage of the seller's eligible impressions that the deal will serve until the cap is reached.",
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
  .meta({ description: 'Terms for Programmatic Guaranteed Deals.' })

export type GuaranteedFixedPriceTerms = z.infer<typeof GuaranteedFixedPriceTermsSchema>

export const NonGuaranteedAuctionTermsSchema = z
  .object({
    autoOptimizePrivateAuction: z
      .boolean()
      .meta({
        description:
          'True if open auction buyers are allowed to compete with invited buyers in this private auction.',
      })
      .exactOptional(),
    reservePricesPerBuyer: z
      .array(PricePerBuyerSchema)
      .meta({ description: 'Reserve price for the specified buyer.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Terms for Private Auctions. Note that Private Auctions can be created only by the seller, but they can be returned in a get or list request.',
  })

export type NonGuaranteedAuctionTerms = z.infer<typeof NonGuaranteedAuctionTermsSchema>

export const NonGuaranteedFixedPriceTermsSchema = z
  .object({
    fixedPrices: z
      .array(PricePerBuyerSchema)
      .meta({ description: 'Fixed price for the specified buyer.' })
      .exactOptional(),
  })
  .meta({ description: 'Terms for Preferred Deals.' })

export type NonGuaranteedFixedPriceTerms = z.infer<typeof NonGuaranteedFixedPriceTermsSchema>

export const DealTermsSchema = z
  .object({
    brandingType: z
      .enum(['BRANDING_TYPE_UNSPECIFIED', 'BRANDED', 'SEMI_TRANSPARENT'])
      .meta({ description: 'Visibility of the URL in bid requests. (default: BRANDED)' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Publisher provided description for the terms.' })
      .exactOptional(),
    estimatedGrossSpend: PriceSchema.meta({
      description:
        'Non-binding estimate of the estimated gross spend for this deal. Can be set by buyer or seller.',
    }).exactOptional(),
    estimatedImpressionsPerDay: z
      .string()
      .meta({
        description:
          'Non-binding estimate of the impressions served per day. Can be set by buyer or seller.',
      })
      .exactOptional(),
    guaranteedFixedPriceTerms: GuaranteedFixedPriceTermsSchema.meta({
      description: 'The terms for guaranteed fixed price deals.',
    }).exactOptional(),
    nonGuaranteedAuctionTerms: NonGuaranteedAuctionTermsSchema.meta({
      description: 'The terms for non-guaranteed auction deals.',
    }).exactOptional(),
    nonGuaranteedFixedPriceTerms: NonGuaranteedFixedPriceTermsSchema.meta({
      description: 'The terms for non-guaranteed fixed price deals.',
    }).exactOptional(),
    sellerTimeZone: z
      .string()
      .meta({
        description:
          'The time zone name. For deals with Cost Per Day billing, defines the time zone used to mark the boundaries of a day. It should be an IANA TZ name, such as "America/Los_Angeles". For more information, see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The deal terms specify the details of a Product/deal. They specify things like price per buyer, the type of pricing model (for example, fixed price, auction) and expected impressions from the publisher.',
  })

export type DealTerms = z.infer<typeof DealTermsSchema>

export const FrequencyCapSchema = z
  .object({
    maxImpressions: z
      .int32()
      .meta({
        description:
          'The maximum number of impressions that can be served to a user within the specified time period.',
      })
      .exactOptional(),
    numTimeUnits: z
      .int32()
      .meta({
        description:
          'The amount of time, in the units specified by time_unit_type. Defines the amount of time over which impressions per user are counted and capped.',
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
  })
  .meta({ description: 'Frequency cap.' })

export type FrequencyCap = z.infer<typeof FrequencyCapSchema>

export const DeliveryControlSchema = z
  .object({
    creativeBlockingLevel: z
      .enum([
        'CREATIVE_BLOCKING_LEVEL_UNSPECIFIED',
        'PUBLISHER_BLOCKING_RULES',
        'ADX_POLICY_BLOCKING_ONLY',
      ])
      .meta({
        description: 'Output only. Specified the creative blocking levels to be applied.',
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
    frequencyCaps: z
      .array(FrequencyCapSchema)
      .meta({ description: 'Output only. Specifies any frequency caps.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Message contains details about how the deals will be paced.' })

export type DeliveryControl = z.infer<typeof DeliveryControlSchema>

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
  .meta({
    description:
      'Represents the size of an ad unit that can be targeted on an ad request. It only applies to Private Auction, AdX Preferred Deals and Auction Packages. This targeting does not apply to Programmatic Guaranteed and Preferred Deals in Ad Manager.',
  })

export type InventorySizeTargeting = z.infer<typeof InventorySizeTargetingSchema>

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
      'Represents a list of targeted and excluded mobile application IDs that publishers own. Mobile application IDs are from App Store and Google Play Store. Android App ID, for example, com.google.android.apps.maps, can be found in Google Play Store URL. iOS App ID (which is a number) can be found at the end of iTunes store URL. First party mobile applications is either included or excluded.',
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

export const UrlTargetingSchema = z
  .object({
    excludedUrls: z
      .array(z.string())
      .meta({ description: 'A list of URLs to be excluded.' })
      .exactOptional(),
    targetedUrls: z
      .array(z.string())
      .meta({ description: 'A list of URLs to be included.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a list of targeted and excluded URLs (for example, google.com). For Private Auction and AdX Preferred Deals, URLs are either included or excluded. For Programmatic Guaranteed and Preferred Deals, this doesn't apply.",
  })

export type UrlTargeting = z.infer<typeof UrlTargetingSchema>

export const PlacementTargetingSchema = z
  .object({
    mobileApplicationTargeting: MobileApplicationTargetingSchema.meta({
      description:
        "Mobile application targeting information in a deal. This doesn't apply to Auction Packages.",
    }).exactOptional(),
    urlTargeting: UrlTargetingSchema.meta({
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
          'A list of video positions to be excluded. Position types can either be included or excluded (XOR).',
      })
      .exactOptional(),
    targetedPositionTypes: z
      .array(z.enum(['POSITION_TYPE_UNSPECIFIED', 'PREROLL', 'MIDROLL', 'POSTROLL']))
      .meta({
        description:
          'A list of video positions to be included. When the included list is present, the excluded list must be empty. When the excluded list is present, the included list must be empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents targeting information about video.' })

export type VideoTargeting = z.infer<typeof VideoTargetingSchema>

export const MarketplaceTargetingSchema = z
  .object({
    geoTargeting: CriteriaTargetingSchema.meta({
      description: 'Geo criteria IDs to be included/excluded.',
    }).exactOptional(),
    inventorySizeTargeting: InventorySizeTargetingSchema.meta({
      description: 'Inventory sizes to be included/excluded.',
    }).exactOptional(),
    placementTargeting: PlacementTargetingSchema.meta({
      description: 'Placement targeting information, for example, URL, mobile applications.',
    }).exactOptional(),
    technologyTargeting: TechnologyTargetingSchema.meta({
      description:
        'Technology targeting information, for example, operating system, device category.',
    }).exactOptional(),
    videoTargeting: VideoTargetingSchema.meta({
      description: 'Video targeting information.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Targeting represents different criteria that can be used by advertisers to target ad inventory. For example, they can choose to target ad requests only if the user is in the US. Multiple types of targeting are always applied as a logical AND, unless noted otherwise.',
  })

export type MarketplaceTargeting = z.infer<typeof MarketplaceTargetingSchema>

export const TargetingValueSchema = z
  .object({
    creativeSizeValue: CreativeSizeSchema.meta({
      description:
        'The creative size value to include/exclude. Filled in when key = GOOG_CREATIVE_SIZE',
    }).exactOptional(),
    dayPartTargetingValue: DayPartTargetingSchema.meta({
      description:
        'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING. The definition of this targeting is derived from the structure used by Ad Manager.',
    }).exactOptional(),
    longValue: z
      .string()
      .meta({ description: 'The long value to include/exclude.' })
      .exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'The string value to include/exclude.' })
      .exactOptional(),
  })
  .meta({ description: 'A polymorphic targeting value used as part of Shared Targeting.' })

export type TargetingValue = z.infer<typeof TargetingValueSchema>

export const TargetingCriteriaSchema = z
  .object({
    exclusions: z
      .array(TargetingValueSchema)
      .meta({
        description: "The list of values to exclude from targeting. Each value is AND'd together.",
      })
      .exactOptional(),
    inclusions: z
      .array(TargetingValueSchema)
      .meta({
        description:
          "The list of value to include as part of the targeting. Each value is OR'd together.",
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key representing the shared targeting criterion. Targeting criteria defined by Google ad servers will begin with GOOG_. Third parties may define their own keys. A list of permissible keys along with the acceptable values will be provided as part of the external documentation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Advertisers can target different attributes of an ad slot. For example, they can choose to show ads only if the user is in the U.S. Such targeting criteria can be specified as part of Shared Targeting.',
  })

export type TargetingCriteria = z.infer<typeof TargetingCriteriaSchema>

export const DealSchema = z
  .object({
    availableEndTime: z
      .string()
      .meta({
        description:
          'Proposed flight end time of the deal. This will generally be stored in a granularity of a second. A value is not required for Private Auction deals or Preferred Deals.',
      })
      .exactOptional(),
    availableStartTime: z
      .string()
      .meta({
        description:
          'Optional. Proposed flight start time of the deal. This will generally be stored in the granularity of one second since deal serving starts at seconds boundary. Any time specified with more granularity (for example, in milliseconds) will be truncated towards the start of time in seconds.',
      })
      .exactOptional(),
    buyerPrivateData: PrivateDataSchema.meta({
      description: 'Buyer private data (hidden from seller).',
    }).exactOptional(),
    createProductId: z
      .string()
      .meta({
        description:
          'The product ID from which this deal was created. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      })
      .exactOptional(),
    createProductRevision: z
      .string()
      .meta({
        description:
          'Optional. Revision number of the product that the deal was created from. If present on create, and the server `product_revision` has advanced since the passed-in `create_product_revision`, an `ABORTED` error will be returned. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time of the deal creation.', readOnly: true })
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
    creativeRestrictions: CreativeRestrictionsSchema.meta({
      description:
        'Output only. Restricitions about the creatives associated with the deal (for example, size) This is available for Programmatic Guaranteed/Preferred Deals in Ad Manager.',
      readOnly: true,
    }).exactOptional(),
    creativeSafeFrameCompatibility: z
      .enum(['CREATIVE_SAFE_FRAME_COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE'])
      .meta({
        description: 'Output only. Specifies whether the creative is safeFrame compatible.',
        readOnly: true,
      })
      .exactOptional(),
    dealId: z
      .string()
      .meta({
        description: 'Output only. A unique deal ID for the deal (server-assigned).',
        readOnly: true,
      })
      .exactOptional(),
    dealServingMetadata: DealServingMetadataSchema.meta({
      description: 'Output only. Metadata about the serving status of this deal.',
      readOnly: true,
    }).exactOptional(),
    dealTerms: DealTermsSchema.meta({
      description: 'The negotiable terms of the deal.',
    }).exactOptional(),
    deliveryControl: DeliveryControlSchema.meta({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the deal terms.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The name of the deal.' }).exactOptional(),
    externalDealId: z
      .string()
      .meta({
        description:
          'Output only. The external deal ID assigned to this deal once the deal is finalized. This is the deal ID that shows up in serving/reporting etc.',
        readOnly: true,
      })
      .exactOptional(),
    isSetupComplete: z
      .boolean()
      .meta({
        description: 'Output only. True, if the buyside inventory setup is complete for this deal.',
        readOnly: true,
      })
      .exactOptional(),
    programmaticCreativeSource: z
      .enum(['PROGRAMMATIC_CREATIVE_SOURCE_UNSPECIFIED', 'ADVERTISER', 'PUBLISHER'])
      .meta({
        description:
          'Output only. Specifies the creative source for programmatic deals. PUBLISHER means creative is provided by seller and ADVERTISER means creative is provided by buyer.',
        readOnly: true,
      })
      .exactOptional(),
    proposalId: z
      .string()
      .meta({
        description: 'Output only. ID of the proposal that this deal is part of.',
        readOnly: true,
      })
      .exactOptional(),
    sellerContacts: z
      .array(ContactInformationSchema)
      .meta({
        description: 'Output only. Seller contact information for the deal.',
        readOnly: true,
      })
      .exactOptional(),
    syndicationProduct: z
      .enum(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES'])
      .meta({
        description:
          'The syndication product associated with the deal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
      })
      .exactOptional(),
    targeting: MarketplaceTargetingSchema.meta({
      description: 'Output only. Specifies the subset of inventory targeted by the deal.',
      readOnly: true,
    }).exactOptional(),
    targetingCriterion: z
      .array(TargetingCriteriaSchema)
      .meta({
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the deal was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    webPropertyCode: z
      .string()
      .meta({ description: 'The web property code for the seller copied over from the product.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A deal represents a segment of inventory for displaying ads on. A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  })

export type Deal = z.infer<typeof DealSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const RealtimeTimeRangeSchema = z
  .object({
    startTimestamp: z
      .string()
      .meta({ description: 'The start timestamp of the real-time RTB metrics aggregation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An open-ended realtime time range specified by the start timestamp. For filter sets that specify a realtime time range RTB metrics continue to be aggregated throughout the lifetime of the filter set.',
  })

export type RealtimeTimeRange = z.infer<typeof RealtimeTimeRangeSchema>

export const RelativeDateRangeSchema = z
  .object({
    durationDays: z
      .int32()
      .meta({
        description:
          'The number of days in the requested date range, for example, for a range spanning today: 1. For a range spanning the last 7 days: 7.',
      })
      .exactOptional(),
    offsetDays: z
      .int32()
      .meta({
        description:
          'The end date of the filter set, specified as the number of days before today, for example, for a range where the last date is today: 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A relative date range, specified by an offset and a duration. The supported range of dates begins 30 days before today and ends today, for example, the limits for these values are: offset_days >= 0 duration_days >= 1 offset_days + duration_days <= 30',
  })

export type RelativeDateRange = z.infer<typeof RelativeDateRangeSchema>

export const FilterSetSchema = z
  .object({
    absoluteDateRange: AbsoluteDateRangeSchema.meta({
      description:
        'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
    }).exactOptional(),
    breakdownDimensions: z
      .array(z.enum(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER']))
      .meta({
        description:
          'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
      })
      .exactOptional(),
    creativeId: z
      .string()
      .meta({
        description:
          'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      })
      .exactOptional(),
    dealId: z
      .string()
      .meta({
        description:
          'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      })
      .exactOptional(),
    environment: z
      .enum(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP'])
      .meta({ description: 'The environment on which to filter; optional.' })
      .exactOptional(),
    format: z
      .enum([
        'FORMAT_UNSPECIFIED',
        'NATIVE_DISPLAY',
        'NATIVE_VIDEO',
        'NON_NATIVE_DISPLAY',
        'NON_NATIVE_VIDEO',
      ])
      .meta({ description: 'Creative format bidded on or allowed to bid on, can be empty.' })
      .exactOptional(),
    formats: z
      .array(
        z.enum([
          'FORMAT_UNSPECIFIED',
          'NATIVE_DISPLAY',
          'NATIVE_VIDEO',
          'NON_NATIVE_DISPLAY',
          'NON_NATIVE_VIDEO',
        ]),
      )
      .meta({
        description:
          'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
      })
      .exactOptional(),
    platforms: z
      .array(z.enum(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE']))
      .meta({
        description:
          'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
      })
      .exactOptional(),
    publisherIdentifiers: z
      .array(z.string())
      .meta({
        description:
          'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
      })
      .exactOptional(),
    realtimeTimeRange: RealtimeTimeRangeSchema.meta({
      description: 'An open-ended realtime time range, defined by the aggregation start timestamp.',
    }).exactOptional(),
    relativeDateRange: RelativeDateRangeSchema.meta({
      description:
        'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
    }).exactOptional(),
    sellerNetworkIds: z
      .array(z.int32())
      .meta({
        description:
          'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
      })
      .exactOptional(),
    timeSeriesGranularity: z
      .enum(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY'])
      .meta({
        description:
          'The granularity of time intervals if a time series breakdown is preferred; optional.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of filters that is applied to a request for data. Within a filter set, an AND operation is performed across the filters represented by each field. An OR operation is performed across the filters represented by the multiple values of a repeated field, for example, "format=VIDEO AND deal_id=12 AND (seller_network_id=34 OR seller_network_id=56)".',
  })

export type FilterSet = z.infer<typeof FilterSetSchema>

export const FilteredBidCreativeRowSchema = z
  .object({
    bidCount: MetricValueSchema.meta({
      description: 'The number of bids with the specified creative.',
    }).exactOptional(),
    creativeId: z.string().meta({ description: 'The ID of the creative.' }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The number of filtered bids with the specified dimension values that have the specified creative.',
  })

export type FilteredBidCreativeRow = z.infer<typeof FilteredBidCreativeRowSchema>

export const FilteredBidDetailRowSchema = z
  .object({
    bidCount: MetricValueSchema.meta({
      description: 'The number of bids with the specified detail.',
    }).exactOptional(),
    detail: z
      .string()
      .meta({
        description:
          'The ID of the detail, can be numeric or text. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      })
      .exactOptional(),
    detailId: z
      .int32()
      .meta({
        description:
          'Note: this field will be deprecated, use "detail" field instead. When "detail" field represents an integer value, this field is populated as the same integer value "detail" field represents, otherwise this field will be 0. The ID of the detail. The associated value can be looked up in the dictionary file corresponding to the DetailType in the response message.',
      })
      .exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The number of filtered bids with the specified dimension values, among those filtered due to the requested filtering reason (for example, creative status), that have the specified detail.',
  })

export type FilteredBidDetailRow = z.infer<typeof FilteredBidDetailRowSchema>

export const ImpressionMetricsRowSchema = z
  .object({
    availableImpressions: MetricValueSchema.meta({
      description:
        'The number of impressions available to the buyer on Ad Exchange. In some cases this value may be unavailable.',
    }).exactOptional(),
    bidRequests: MetricValueSchema.meta({
      description: 'The number of impressions for which Ad Exchange sent the buyer a bid request.',
    }).exactOptional(),
    inventoryMatches: MetricValueSchema.meta({
      description: "The number of impressions that match the buyer's inventory pretargeting.",
    }).exactOptional(),
    responsesWithBids: MetricValueSchema.meta({
      description:
        'The number of impressions for which Ad Exchange received a response from the buyer that contained at least one applicable bid.',
    }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
    successfulResponses: MetricValueSchema.meta({
      description:
        'The number of impressions for which the buyer successfully sent a response to Ad Exchange.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The set of metrics that are measured in numbers of impressions, representing how many impressions with the specified dimension values were considered eligible at each stage of the bidding funnel.',
  })

export type ImpressionMetricsRow = z.infer<typeof ImpressionMetricsRowSchema>

export const ListBidMetricsResponseSchema = z
  .object({
    bidMetricsRows: z
      .array(BidMetricsRowSchema)
      .meta({ description: 'List of rows, each containing a set of bid metrics.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidMetricsRequest.pageToken field in the subsequent call to the bidMetrics.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for listing the metrics that are measured in number of bids.',
  })

export type ListBidMetricsResponse = z.infer<typeof ListBidMetricsResponseSchema>

export const ListBidResponseErrorsResponseSchema = z
  .object({
    calloutStatusRows: z
      .array(CalloutStatusRowSchema)
      .meta({
        description: 'List of rows, with counts of bid responses aggregated by callout status.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponseErrorsRequest.pageToken field in the subsequent call to the bidResponseErrors.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all reasons that bid responses resulted in an error.',
  })

export type ListBidResponseErrorsResponse = z.infer<typeof ListBidResponseErrorsResponseSchema>

export const ListBidResponsesWithoutBidsResponseSchema = z
  .object({
    bidResponseWithoutBidsStatusRows: z
      .array(BidResponseWithoutBidsStatusRowSchema)
      .meta({
        description:
          'List of rows, with counts of bid responses without bids aggregated by status.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListBidResponsesWithoutBidsRequest.pageToken field in the subsequent call to the bidResponsesWithoutBids.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all reasons that bid responses were considered to have no applicable bids.',
  })

export type ListBidResponsesWithoutBidsResponse = z.infer<
  typeof ListBidResponsesWithoutBidsResponseSchema
>

export const ListClientUserInvitationsResponseSchema = z.object({
  invitations: z
    .array(ClientUserInvitationSchema)
    .meta({ description: 'The returned list of client users.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUserInvitationsRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListClientUserInvitationsResponse = z.infer<
  typeof ListClientUserInvitationsResponseSchema
>

export const ListClientUsersResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientUsersRequest.pageToken field in the subsequent call to the clients.invitations.list method to retrieve the next page of results.',
    })
    .exactOptional(),
  users: z
    .array(ClientUserSchema)
    .meta({ description: 'The returned list of client users.' })
    .exactOptional(),
})

export type ListClientUsersResponse = z.infer<typeof ListClientUsersResponseSchema>

export const ListClientsResponseSchema = z.object({
  clients: z
    .array(ClientSchema)
    .meta({ description: 'The returned list of clients.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'A token to retrieve the next page of results. Pass this value in the ListClientsRequest.pageToken field in the subsequent call to the accounts.clients.list method to retrieve the next page of results.',
    })
    .exactOptional(),
})

export type ListClientsResponse = z.infer<typeof ListClientsResponseSchema>

export const ListCreativeStatusBreakdownByCreativeResponseSchema = z
  .object({
    filteredBidCreativeRows: z
      .array(FilteredBidCreativeRowSchema)
      .meta({
        description:
          'List of rows, with counts of bids with a given creative status aggregated by creative.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByCreativeRequest.pageToken field in the subsequent call to the filteredBids.creatives.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all creatives associated with a given filtered bid reason.',
  })

export type ListCreativeStatusBreakdownByCreativeResponse = z.infer<
  typeof ListCreativeStatusBreakdownByCreativeResponseSchema
>

export const ListCreativeStatusBreakdownByDetailResponseSchema = z
  .object({
    detailType: z
      .enum([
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
      ])
      .meta({ description: 'The type of detail that the detail IDs represent.' })
      .exactOptional(),
    filteredBidDetailRows: z
      .array(FilteredBidDetailRowSchema)
      .meta({
        description:
          'List of rows, with counts of bids with a given creative status aggregated by detail.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativeStatusBreakdownByDetailRequest.pageToken field in the subsequent call to the filteredBids.details.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all details associated with a given filtered bid reason.',
  })

export type ListCreativeStatusBreakdownByDetailResponse = z.infer<
  typeof ListCreativeStatusBreakdownByDetailResponseSchema
>

export const ListCreativesResponseSchema = z
  .object({
    creatives: z
      .array(CreativeSchema)
      .meta({ description: 'The list of creatives.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListCreativesRequest.page_token field in the subsequent call to `ListCreatives` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response for listing creatives.' })

export type ListCreativesResponse = z.infer<typeof ListCreativesResponseSchema>

export const ListDealAssociationsResponseSchema = z
  .object({
    associations: z
      .array(CreativeDealAssociationSchema)
      .meta({ description: 'The list of associations.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          "A token to retrieve the next page of results. Pass this value in the ListDealAssociationsRequest.page_token field in the subsequent call to 'ListDealAssociation' method to retrieve the next page of results.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A response for listing creative and deal associations' })

export type ListDealAssociationsResponse = z.infer<typeof ListDealAssociationsResponseSchema>

export const ListFilterSetsResponseSchema = z
  .object({
    filterSets: z
      .array(FilterSetSchema)
      .meta({ description: 'The filter sets belonging to the buyer.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilterSetsRequest.pageToken field in the subsequent call to the accounts.filterSets.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing filter sets.' })

export type ListFilterSetsResponse = z.infer<typeof ListFilterSetsResponseSchema>

export const ListFilteredBidRequestsResponseSchema = z
  .object({
    calloutStatusRows: z
      .array(CalloutStatusRowSchema)
      .meta({
        description:
          'List of rows, with counts of filtered bid requests aggregated by callout status.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidRequestsRequest.pageToken field in the subsequent call to the filteredBidRequests.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all reasons that bid requests were filtered and not sent to the buyer.',
  })

export type ListFilteredBidRequestsResponse = z.infer<typeof ListFilteredBidRequestsResponseSchema>

export const ListFilteredBidsResponseSchema = z
  .object({
    creativeStatusRows: z
      .array(CreativeStatusRowSchema)
      .meta({
        description:
          'List of rows, with counts of filtered bids aggregated by filtering reason (for example, creative status).',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListFilteredBidsRequest.pageToken field in the subsequent call to the filteredBids.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all reasons that bids were filtered from the auction.',
  })

export type ListFilteredBidsResponse = z.infer<typeof ListFilteredBidsResponseSchema>

export const ListImpressionMetricsResponseSchema = z
  .object({
    impressionMetricsRows: z
      .array(ImpressionMetricsRowSchema)
      .meta({ description: 'List of rows, each containing a set of impression metrics.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListImpressionMetricsRequest.pageToken field in the subsequent call to the impressionMetrics.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing the metrics that are measured in number of impressions.',
  })

export type ListImpressionMetricsResponse = z.infer<typeof ListImpressionMetricsResponseSchema>

export const ListLosingBidsResponseSchema = z
  .object({
    creativeStatusRows: z
      .array(CreativeStatusRowSchema)
      .meta({
        description:
          'List of rows, with counts of losing bids aggregated by loss reason (for example, creative status).',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListLosingBidsRequest.pageToken field in the subsequent call to the losingBids.list method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing all reasons that bids lost in the auction.' })

export type ListLosingBidsResponse = z.infer<typeof ListLosingBidsResponseSchema>

export const NonBillableWinningBidStatusRowSchema = z
  .object({
    bidCount: MetricValueSchema.meta({
      description: 'The number of bids with the specified status.',
    }).exactOptional(),
    rowDimensions: RowDimensionsSchema.meta({
      description: 'The values of all dimensions associated with metric values in this row.',
    }).exactOptional(),
    status: z
      .enum([
        'STATUS_UNSPECIFIED',
        'AD_NOT_RENDERED',
        'INVALID_IMPRESSION',
        'FATAL_VAST_ERROR',
        'LOST_IN_MEDIATION',
      ])
      .meta({ description: 'The status specifying why the winning bids were not billed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The number of winning bids with the specified dimension values for which the buyer was not billed, as described by the specified status.',
  })

export type NonBillableWinningBidStatusRow = z.infer<typeof NonBillableWinningBidStatusRowSchema>

export const ListNonBillableWinningBidsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass this value in the ListNonBillableWinningBidsRequest.pageToken field in the subsequent call to the nonBillableWinningBids.list method to retrieve the next page of results.',
      })
      .exactOptional(),
    nonBillableWinningBidStatusRows: z
      .array(NonBillableWinningBidStatusRowSchema)
      .meta({ description: 'List of rows, with counts of bids not billed aggregated by reason.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for listing all reasons for which a buyer was not billed for a winning bid.',
  })

export type ListNonBillableWinningBidsResponse = z.infer<
  typeof ListNonBillableWinningBidsResponseSchema
>

export const SellerSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The unique ID for the seller. The seller fills in this field. The seller account ID is then available to buyer in the product.',
      })
      .exactOptional(),
    subAccountId: z
      .string()
      .meta({ description: 'Output only. Ad manager network code for the seller.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a seller of inventory. Each seller is identified by a unique Ad Manager account ID.',
  })

export type Seller = z.infer<typeof SellerSchema>

export const ProductSchema = z
  .object({
    availableEndTime: z
      .string()
      .meta({
        description:
          'The proposed end time for the deal. The field will be truncated to the order of seconds during serving.',
      })
      .exactOptional(),
    availableStartTime: z
      .string()
      .meta({
        description:
          'Inventory availability dates. The start time will be truncated to seconds during serving. Thus, a field specified as 3:23:34.456 (HH:mm:ss.SSS) will be truncated to 3:23:34 when serving.',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Creation time.' }).exactOptional(),
    creatorContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Optional contact information for the creator of this product.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name for this product as set by the seller.' })
      .exactOptional(),
    hasCreatorSignedOff: z
      .boolean()
      .meta({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      })
      .exactOptional(),
    productId: z.string().meta({ description: 'The unique ID for the product.' }).exactOptional(),
    productRevision: z
      .string()
      .meta({ description: 'The revision number of the product (auto-assigned by Marketplace).' })
      .exactOptional(),
    publisherProfileId: z
      .string()
      .meta({
        description:
          'An ID which can be used by the Publisher Profile API to get more information about the seller that created this product.',
      })
      .exactOptional(),
    seller: SellerSchema.meta({
      description: 'Information about the seller that created this product.',
    }).exactOptional(),
    syndicationProduct: z
      .enum(['SYNDICATION_PRODUCT_UNSPECIFIED', 'CONTENT', 'MOBILE', 'VIDEO', 'GAMES'])
      .meta({ description: 'The syndication product associated with the deal.' })
      .exactOptional(),
    targetingCriterion: z
      .array(TargetingCriteriaSchema)
      .meta({
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criterion has a specified key and for each key there is a list of inclusion value or exclusion values.',
      })
      .exactOptional(),
    terms: DealTermsSchema.meta({
      description: 'The negotiable terms of the deal.',
    }).exactOptional(),
    updateTime: z.string().meta({ description: 'Time of last update.' }).exactOptional(),
    webPropertyCode: z
      .string()
      .meta({
        description:
          'The web-property code for the seller. This needs to be copied as is when adding a new deal to a proposal.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A product is a segment of inventory that a seller wants to sell. It is associated with certain terms and targeting information which helps the buyer know more about the inventory.',
  })

export type Product = z.infer<typeof ProductSchema>

export const ListProductsResponseSchema = z
  .object({
    nextPageToken: z.string().meta({ description: 'List pagination support.' }).exactOptional(),
    products: z
      .array(ProductSchema)
      .meta({ description: 'The list of matching products at their head revision number.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing products visible to the buyer.' })

export type ListProductsResponse = z.infer<typeof ListProductsResponseSchema>

export const ProposalSchema = z
  .object({
    billedBuyer: BuyerSchema.meta({
      description: 'Output only. Reference to the buyer that will get billed for this proposal.',
      readOnly: true,
    }).exactOptional(),
    buyer: BuyerSchema.meta({
      description:
        'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }).exactOptional(),
    buyerContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Contact information for the buyer.' })
      .exactOptional(),
    buyerPrivateData: PrivateDataSchema.meta({
      description: 'Private data for buyer. (hidden from seller).',
    }).exactOptional(),
    deals: z
      .array(DealSchema)
      .meta({
        description:
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The name for the proposal.' }).exactOptional(),
    isRenegotiating: z
      .boolean()
      .meta({
        description: 'Output only. True if the proposal is being renegotiated.',
        readOnly: true,
      })
      .exactOptional(),
    isSetupComplete: z
      .boolean()
      .meta({
        description:
          'Output only. True, if the buyside inventory setup is complete for this proposal.',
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
    notes: z
      .array(NoteSchema)
      .meta({
        description: 'Output only. The notes associated with this proposal.',
        readOnly: true,
      })
      .exactOptional(),
    originatorRole: z
      .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
      .meta({
        description: 'Output only. Indicates whether the buyer/seller created the proposal.',
        readOnly: true,
      })
      .exactOptional(),
    privateAuctionId: z
      .string()
      .meta({
        description:
          'Output only. Private auction ID if this proposal is a private auction proposal.',
        readOnly: true,
      })
      .exactOptional(),
    proposalId: z
      .string()
      .meta({ description: 'Output only. The unique ID of the proposal.', readOnly: true })
      .exactOptional(),
    proposalRevision: z
      .string()
      .meta({
        description:
          'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
        readOnly: true,
      })
      .exactOptional(),
    proposalState: z
      .enum([
        'PROPOSAL_STATE_UNSPECIFIED',
        'PROPOSED',
        'BUYER_ACCEPTED',
        'SELLER_ACCEPTED',
        'CANCELED',
        'FINALIZED',
      ])
      .meta({ description: 'Output only. The current state of the proposal.', readOnly: true })
      .exactOptional(),
    seller: SellerSchema.meta({
      description:
        'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
    }).exactOptional(),
    sellerContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Output only. Contact information for the seller.', readOnly: true })
      .exactOptional(),
    termsAndConditions: z
      .string()
      .meta({
        description:
          'Output only. The terms and conditions set by the publisher for this proposal.',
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
      "Represents a proposal in the Marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Note: You can't update, create, or otherwise modify Private Auction deals through the API. Fields are updatable unless noted otherwise.",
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
        'AMAZON_FIRETV',
        'PLAYSTATION',
        'XBOX',
        'SAMSUNG_TV',
        'AMAZON',
        'OPPO',
        'SAMSUNG',
        'VIVO',
        'XIAOMI',
      ])
      .meta({ description: 'The app store the app belongs to.' })
      .exactOptional(),
    externalAppId: z
      .string()
      .meta({ description: 'The external ID for the app from its app store.' })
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
    buyerPitchStatement: z
      .string()
      .meta({
        description:
          "Statement explaining what's unique about publisher's business, and why buyers should partner with the publisher.",
      })
      .exactOptional(),
    directDealsContact: z
      .string()
      .meta({
        description:
          'Contact information for direct reservation deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Name of the publisher profile.' }).exactOptional(),
    domains: z
      .array(z.string())
      .meta({
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile. These are top private domains, meaning that these will not contain a string like "photos.google.co.uk/123", but will instead contain "google.co.uk".',
      })
      .exactOptional(),
    googlePlusUrl: z
      .string()
      .meta({ description: "URL to publisher's Google+ page." })
      .exactOptional(),
    isParent: z
      .boolean()
      .meta({
        description:
          'Indicates if this profile is the parent profile of the seller. A parent profile represents all the inventory from the seller, as opposed to child profile that is created to brand a portion of inventory. One seller should have only one parent publisher profile, and can have multiple child profiles. Publisher profiles for the same seller will have same value of field google.ads.adexchange.buyer.v2beta1.PublisherProfile.seller. See https://support.google.com/admanager/answer/6035806 for details.',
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
    overview: z.string().meta({ description: 'Overview of the publisher.' }).exactOptional(),
    programmaticDealsContact: z
      .string()
      .meta({
        description:
          'Contact information for programmatic deals. This is free text entered by the publisher and may include information like names, phone numbers and email addresses.',
      })
      .exactOptional(),
    publisherProfileId: z
      .string()
      .meta({ description: 'Unique ID for publisher profile.' })
      .exactOptional(),
    rateCardInfoUrl: z
      .string()
      .meta({ description: 'URL to a publisher rate card.' })
      .exactOptional(),
    samplePageUrl: z
      .string()
      .meta({ description: 'URL to a sample content page.' })
      .exactOptional(),
    seller: SellerSchema.meta({ description: 'Seller of the publisher profile.' }).exactOptional(),
    topHeadlines: z
      .array(z.string())
      .meta({
        description:
          'Up to three key metrics and rankings. Max 100 characters each. For example "#1 Mobile News Site for 20 Straight Months".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a publisher profile (https://support.google.com/admanager/answer/6035806) in Marketplace. All fields are read only. All string fields are free-form text entered by the publisher unless noted otherwise.',
  })

export type PublisherProfile = z.infer<typeof PublisherProfileSchema>

export const ListPublisherProfilesResponseSchema = z
  .object({
    nextPageToken: z.string().meta({ description: 'List pagination support' }).exactOptional(),
    publisherProfiles: z
      .array(PublisherProfileSchema)
      .meta({ description: 'The list of matching publisher profiles.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for profiles visible to the buyer.' })

export type ListPublisherProfilesResponse = z.infer<typeof ListPublisherProfilesResponseSchema>

export const PauseProposalDealsRequestSchema = z
  .object({
    externalDealIds: z
      .array(z.string())
      .meta({
        description:
          "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to pause serving for finalized deals.' })

export type PauseProposalDealsRequest = z.infer<typeof PauseProposalDealsRequestSchema>

export const PauseProposalRequestSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to pause serving for an already-finalized proposal.' })

export type PauseProposalRequest = z.infer<typeof PauseProposalRequestSchema>

export const RemoveDealAssociationRequestSchema = z
  .object({
    association: CreativeDealAssociationSchema.meta({
      description: 'The association between a creative and a deal that should be removed.',
    }).exactOptional(),
  })
  .meta({ description: 'A request for removing the association between a deal and a creative.' })

export type RemoveDealAssociationRequest = z.infer<typeof RemoveDealAssociationRequestSchema>

export const ResumeProposalDealsRequestSchema = z
  .object({
    externalDealIds: z
      .array(z.string())
      .meta({
        description:
          "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to resume (unpause) serving for already-finalized deals.' })

export type ResumeProposalDealsRequest = z.infer<typeof ResumeProposalDealsRequestSchema>

export const ResumeProposalRequestSchema = z
  .object({})
  .meta({
    description: 'Request message to resume (unpause) serving for an already-finalized proposal.',
  })

export type ResumeProposalRequest = z.infer<typeof ResumeProposalRequestSchema>

export const StopWatchingCreativeRequestSchema = z
  .object({})
  .meta({ description: 'A request for stopping notifications for changes to creative Status.' })

export type StopWatchingCreativeRequest = z.infer<typeof StopWatchingCreativeRequestSchema>

export const WatchCreativeRequestSchema = z
  .object({
    topic: z
      .string()
      .meta({
        description:
          'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for watching changes to creative Status.' })

export type WatchCreativeRequest = z.infer<typeof WatchCreativeRequestSchema>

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
  param: z.object({ accountId: z.string() }),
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
    partnerClientId: z.string().exactOptional(),
  }),
  response: ListClientsResponseSchema,
})

export const postV2beta1AccountsAccountIdClientsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string() }),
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
  response: ClientSchema,
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string() }),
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
  response: ListClientUserInvitationsResponseSchema,
})

export const postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string() }),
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
  json: ClientUserInvitationSchema,
  response: ClientUserInvitationSchema,
})

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      clientAccountId: z.string(),
      invitationId: z.string(),
    }),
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
    response: ClientUserInvitationSchema,
  })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string() }),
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

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string(), userId: z.string() }),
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
  response: ClientUserSchema,
})

export const putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), clientAccountId: z.string(), userId: z.string() }),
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

export const getV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
    query: z.string().exactOptional(),
  }),
  response: ListCreativesResponseSchema,
})

export const postV2beta1AccountsAccountIdCreativesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
    duplicateIdMode: z.enum(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS']).exactOptional(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
  response: CreativeSchema,
})

export const putV2beta1AccountsAccountIdCreativesCreativeIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler = defineHandler({
  param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
    query: z.string().exactOptional(),
  }),
  response: ListDealAssociationsResponseSchema,
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
    json: AddDealAssociationRequestSchema,
    response: EmptySchema,
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
    json: RemoveDealAssociationRequestSchema,
    response: EmptySchema,
  })

export const postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler = defineHandler({
  param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
  json: StopWatchingCreativeRequestSchema,
  response: EmptySchema,
})

export const postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler = defineHandler({
  param: z.object({ accountId: z.string(), creativeId: z.string() }),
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
  json: WatchCreativeRequestSchema,
  response: EmptySchema,
})

export const getV2beta1AccountsAccountIdFinalizedProposalsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
    filterSyntax: z.enum(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']).exactOptional(),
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

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: PauseProposalDealsRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: ResumeProposalDealsRequestSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdProductsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
  response: ListProductsResponseSchema,
})

export const getV2beta1AccountsAccountIdProductsProductIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), productId: z.string() }),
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
  response: ProductSchema,
})

export const getV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
    filterSyntax: z.enum(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']).exactOptional(),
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

export const postV2beta1AccountsAccountIdProposalsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
  json: ProposalSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  response: ProposalSchema,
})

export const putV2beta1AccountsAccountIdProposalsProposalIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: ProposalSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  response: NoteSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), proposalId: z.string() }),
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

export const postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: CompleteSetupRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: PauseProposalRequestSchema,
  response: ProposalSchema,
})

export const postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler = defineHandler({
  param: z.object({ accountId: z.string(), proposalId: z.string() }),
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
  json: ResumeProposalRequestSchema,
  response: ProposalSchema,
})

export const getV2beta1AccountsAccountIdPublisherProfilesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
  response: ListPublisherProfilesResponseSchema,
})

export const getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), publisherProfileId: z.string() }),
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

export const getV2beta1FilterSetNameBidMetricsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListBidMetricsResponseSchema,
})

export const getV2beta1FilterSetNameBidResponseErrorsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListBidResponseErrorsResponseSchema,
})

export const getV2beta1FilterSetNameBidResponsesWithoutBidsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListBidResponsesWithoutBidsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidRequestsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListFilteredBidRequestsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListFilteredBidsResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler = defineHandler({
  param: z.object({
    filterSetName: z.string(),
    creativeStatusId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
  response: ListCreativeStatusBreakdownByCreativeResponseSchema,
})

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler = defineHandler({
  param: z.object({
    filterSetName: z.string(),
    creativeStatusId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
  response: ListCreativeStatusBreakdownByDetailResponseSchema,
})

export const getV2beta1FilterSetNameImpressionMetricsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListImpressionMetricsResponseSchema,
})

export const getV2beta1FilterSetNameLosingBidsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListLosingBidsResponseSchema,
})

export const getV2beta1FilterSetNameNonBillableWinningBidsHandler = defineHandler({
  param: z.object({ filterSetName: z.string() }),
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
  response: ListNonBillableWinningBidsResponseSchema,
})

export const getV2beta1NameHandler = defineHandler({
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
  response: FilterSetSchema,
})

export const deleteV2beta1NameHandler = defineHandler({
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

export const getV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: z.object({ ownerName: z.string() }),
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
  response: ListFilterSetsResponseSchema,
})

export const postV2beta1OwnerNameFilterSetsHandler = defineHandler({
  param: z.object({ ownerName: z.string() }),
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
    isTransient: z.stringbool().exactOptional(),
  }),
  json: FilterSetSchema,
  response: FilterSetSchema,
})
