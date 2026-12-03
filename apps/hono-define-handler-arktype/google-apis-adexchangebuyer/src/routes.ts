import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  'applyPretargetingToNonGuaranteedDeals?': type('boolean').describe(
    'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
  ),
  'bidderLocation?': type(
    type({
      'bidProtocol?': type('string').describe(
        'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
      ),
      'maximumQps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum queries per second the Ad Exchange will send.',
      ),
      'region?': type('string').describe(
        'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
      ),
      'url?': type('string').describe('The URL to which the Ad Exchange will send bid requests.'),
    }),
  )
    .array()
    .describe('Your bidder locations that have distinct URLs.'),
  'cookieMatchingNid?': type('string').describe(
    'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
  ),
  'cookieMatchingUrl?': type('string').describe('The base URL used in cookie match requests.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Account id.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'maximumActiveCreatives?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
  ),
  'maximumTotalQps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
  ),
  'numberActiveCreatives?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of creatives that this account inserted or bid with in the last 30 days.'),
}).describe('Configuration data for an Ad Exchange buyer account.')

export type Account = typeof AccountSchema.infer

export const AccountsListSchema = type({
  'items?': type(AccountSchema).array().describe('A list of accounts.'),
  'kind?': type('string').describe('Resource type.'),
}).describe(
  'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
)

export type AccountsList = typeof AccountsListSchema.infer

export const PrivateDataSchema = type({ 'referenceId?': 'string', 'referencePayload?': 'string' })

export type PrivateData = typeof PrivateDataSchema.infer

export const DealServingMetadataDealPauseStatusSchema = type({
  'buyerPauseReason?': 'string',
  'firstPausedBy?': type('string').describe(
    'If the deal is paused, records which party paused the deal first.',
  ),
  'hasBuyerPaused?': 'boolean',
  'hasSellerPaused?': 'boolean',
  'sellerPauseReason?': 'string',
}).describe(
  'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
)

export type DealServingMetadataDealPauseStatus =
  typeof DealServingMetadataDealPauseStatusSchema.infer

export const DealServingMetadataSchema = type({
  'alcoholAdsAllowed?': type('boolean').describe(
    'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
  ),
  'dealPauseStatus?': DealServingMetadataDealPauseStatusSchema.describe(
    'Tracks which parties (if any) have paused a deal. (readonly, except via PauseResumeOrderDeals action)',
  ),
})

export type DealServingMetadata = typeof DealServingMetadataSchema.infer

export const DeliveryControlFrequencyCapSchema = type({
  'maxImpressions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numTimeUnits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeUnitType?': 'string',
})

export type DeliveryControlFrequencyCap = typeof DeliveryControlFrequencyCapSchema.infer

export const DeliveryControlSchema = type({
  'creativeBlockingLevel?': 'string',
  'deliveryRateType?': 'string',
  'frequencyCaps?': type(DeliveryControlFrequencyCapSchema).array(),
})

export type DeliveryControl = typeof DeliveryControlSchema.infer

export const ContactInformationSchema = type({
  'email?': type('string').describe('Email address of the contact.'),
  'name?': type('string').describe('The name of the contact.'),
})

export type ContactInformation = typeof ContactInformationSchema.infer

export const TargetingValueSizeSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the creative.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the creative.',
  ),
})

export type TargetingValueSize = typeof TargetingValueSizeSchema.infer

export const TargetingValueCreativeSizeSchema = type({
  'allowedFormats?': type('string[]').describe('The formats allowed by the publisher.'),
  'companionSizes?': type(TargetingValueSizeSchema)
    .array()
    .describe('For video size type, the list of companion sizes.'),
  'creativeSizeType?': type('string').describe('The Creative size type.'),
  'nativeTemplate?': type('string').describe('The native template for native ad.'),
  'size?': TargetingValueSizeSchema.describe(
    'For regular or video creative size type, specifies the size of the creative.',
  ),
  'skippableAdType?': type('string').describe('The skippable ad type for video size.'),
}).describe('Next Id: 7')

export type TargetingValueCreativeSize = typeof TargetingValueCreativeSizeSchema.infer

export const TargetingValueDayPartTargetingDayPartSchema = type({
  'dayOfWeek?': 'string',
  'endHour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startHour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startMinute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TargetingValueDayPartTargetingDayPart =
  typeof TargetingValueDayPartTargetingDayPartSchema.infer

export const TargetingValueDayPartTargetingSchema = type({
  'dayParts?': type(TargetingValueDayPartTargetingDayPartSchema).array(),
  'timeZoneType?': 'string',
})

export type TargetingValueDayPartTargeting = typeof TargetingValueDayPartTargetingSchema.infer

export const TargetingValueDemogAgeCriteriaSchema = type({ 'demogAgeCriteriaIds?': 'string[]' })

export type TargetingValueDemogAgeCriteria = typeof TargetingValueDemogAgeCriteriaSchema.infer

export const TargetingValueDemogGenderCriteriaSchema = type({
  'demogGenderCriteriaIds?': 'string[]',
})

export type TargetingValueDemogGenderCriteria = typeof TargetingValueDemogGenderCriteriaSchema.infer

export const TargetingValueRequestPlatformTargetingSchema = type({
  'requestPlatforms?': 'string[]',
})

export type TargetingValueRequestPlatformTargeting =
  typeof TargetingValueRequestPlatformTargetingSchema.infer

export const TargetingValueSchema = type({
  'creativeSizeValue?': TargetingValueCreativeSizeSchema.describe(
    'The creative size value to exclude/include.',
  ),
  'dayPartTargetingValue?': TargetingValueDayPartTargetingSchema.describe(
    'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING.',
  ),
  'demogAgeCriteriaValue?': TargetingValueDemogAgeCriteriaSchema,
  'demogGenderCriteriaValue?': TargetingValueDemogGenderCriteriaSchema,
  'longValue?': type('string').describe('The long value to exclude/include.'),
  'requestPlatformTargetingValue?': TargetingValueRequestPlatformTargetingSchema,
  'stringValue?': type('string').describe('The string value to exclude/include.'),
})

export type TargetingValue = typeof TargetingValueSchema.infer

export const SharedTargetingSchema = type({
  'exclusions?': type(TargetingValueSchema)
    .array()
    .describe("The list of values to exclude from targeting. Each value is AND'd together."),
  'inclusions?': type(TargetingValueSchema)
    .array()
    .describe(
      "The list of value to include as part of the targeting. Each value is OR'd together.",
    ),
  'key?': type('string').describe('The key representing the shared targeting criterion.'),
})

export type SharedTargeting = typeof SharedTargetingSchema.infer

export const PriceSchema = type({
  'amountMicros?': type('number').describe('The price value in micros.'),
  'currencyCode?': type('string').describe('The currency code for the price.'),
  'expectedCpmMicros?': type('number').describe(
    'In case of CPD deals, the expected CPM in micros.',
  ),
  'pricingType?': type('string').describe('The pricing type for the deal/product.'),
})

export type Price = typeof PriceSchema.infer

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = type({
  'currencyConversionTimeMs?': type('string').describe(
    "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
  ),
  'dfpLineItemId?': type('string').describe(
    'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
  ),
  'originalContractedQuantity?': type('string').describe(
    'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
  ),
  'price?': PriceSchema.describe(
    'The original reservation price for the deal, if the currency code is different from the one used in negotiation.',
  ),
})

export type DealTermsGuaranteedFixedPriceTermsBillingInfo =
  typeof DealTermsGuaranteedFixedPriceTermsBillingInfoSchema.infer

export const BuyerSchema = type({
  'accountId?': type('string').describe('Adx account id of the buyer.'),
})

export type Buyer = typeof BuyerSchema.infer

export const PricePerBuyerSchema = type({
  'auctionTier?': type('string').describe('Optional access type for this buyer.'),
  'billedBuyer?': BuyerSchema.describe('Reference to the buyer that will get billed.'),
  'buyer?': BuyerSchema.describe(
    "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
  ),
  'price?': PriceSchema.describe('The specified price'),
}).describe(
  'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
)

export type PricePerBuyer = typeof PricePerBuyerSchema.infer

export const DealTermsGuaranteedFixedPriceTermsSchema = type({
  'billingInfo?': DealTermsGuaranteedFixedPriceTermsBillingInfoSchema.describe(
    'External billing info for this Deal. This field is relevant when external billing info such as price has a different currency code than DFP/AdX.',
  ),
  'fixedPrices?': type(PricePerBuyerSchema)
    .array()
    .describe('Fixed price for the specified buyer.'),
  'guaranteedImpressions?': type('string').describe(
    'Guaranteed impressions as a percentage. This is the percentage of guaranteed looks that the buyer is guaranteeing to buy.',
  ),
  'guaranteedLooks?': type('string').describe(
    'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
  ),
  'minimumDailyLooks?': type('string').describe(
    'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
  ),
})

export type DealTermsGuaranteedFixedPriceTerms =
  typeof DealTermsGuaranteedFixedPriceTermsSchema.infer

export const DealTermsNonGuaranteedAuctionTermsSchema = type({
  'autoOptimizePrivateAuction?': type('boolean').describe(
    'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
  ),
  'reservePricePerBuyers?': type(PricePerBuyerSchema)
    .array()
    .describe('Reserve price for the specified buyer.'),
})

export type DealTermsNonGuaranteedAuctionTerms =
  typeof DealTermsNonGuaranteedAuctionTermsSchema.infer

export const DealTermsNonGuaranteedFixedPriceTermsSchema = type({
  'fixedPrices?': type(PricePerBuyerSchema)
    .array()
    .describe('Fixed price for the specified buyer.'),
})

export type DealTermsNonGuaranteedFixedPriceTerms =
  typeof DealTermsNonGuaranteedFixedPriceTermsSchema.infer

export const DealTermsRubiconNonGuaranteedTermsSchema = type({
  'priorityPrice?': PriceSchema.describe(
    'Optional price for Rubicon priority access in the auction.',
  ),
  'standardPrice?': PriceSchema.describe(
    'Optional price for Rubicon standard access in the auction.',
  ),
})

export type DealTermsRubiconNonGuaranteedTerms =
  typeof DealTermsRubiconNonGuaranteedTermsSchema.infer

export const DealTermsSchema = type({
  'brandingType?': type('string').describe('Visibility of the URL in bid requests.'),
  'crossListedExternalDealIdType?': type('string').describe(
    'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
  ),
  'description?': type('string').describe('Description for the proposed terms of the deal.'),
  'estimatedGrossSpend?': PriceSchema.describe(
    'Non-binding estimate of the estimated gross spend for this deal Can be set by buyer or seller.',
  ),
  'estimatedImpressionsPerDay?': type('string').describe(
    'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
  ),
  'guaranteedFixedPriceTerms?': DealTermsGuaranteedFixedPriceTermsSchema.describe(
    'The terms for guaranteed fixed price deals.',
  ),
  'nonGuaranteedAuctionTerms?': DealTermsNonGuaranteedAuctionTermsSchema.describe(
    'The terms for non-guaranteed auction deals.',
  ),
  'nonGuaranteedFixedPriceTerms?': DealTermsNonGuaranteedFixedPriceTermsSchema.describe(
    'The terms for non-guaranteed fixed price deals.',
  ),
  'rubiconNonGuaranteedTerms?': DealTermsRubiconNonGuaranteedTermsSchema.describe(
    'The terms for rubicon non-guaranteed deals.',
  ),
  'sellerTimeZone?': type('string').describe(
    'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
  ),
})

export type DealTerms = typeof DealTermsSchema.infer

export const MarketplaceDealSchema = type({
  'buyerPrivateData?': PrivateDataSchema.describe('Buyer private data (hidden from seller).'),
  'creationTimeMs?': type('string').describe(
    'The time (ms since epoch) of the deal creation. (readonly)',
  ),
  'creativePreApprovalPolicy?': type('string').describe(
    'Specifies the creative pre-approval policy (buyer-readonly)',
  ),
  'creativeSafeFrameCompatibility?': type('string').describe(
    'Specifies whether the creative is safeFrame compatible (buyer-readonly)',
  ),
  'dealId?': type('string').describe('A unique deal-id for the deal (readonly).'),
  'dealServingMetadata?': DealServingMetadataSchema.describe(
    'Metadata about the serving status of this deal (readonly, writes via custom actions)',
  ),
  'deliveryControl?': DeliveryControlSchema.describe(
    'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
  ),
  'externalDealId?': type('string').describe(
    'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
  ),
  'flightEndTimeMs?': type('string').describe(
    'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
  ),
  'flightStartTimeMs?': type('string').describe(
    'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
  ),
  'inventoryDescription?': type('string').describe(
    'Description for the deal terms. (buyer-readonly)',
  ),
  'isRfpTemplate?': type('boolean').describe(
    'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
  ),
  'isSetupComplete?': type('boolean').describe(
    'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
  ),
  'lastUpdateTimeMs?': type('string').describe(
    'The time (ms since epoch) when the deal was last updated. (readonly)',
  ),
  'makegoodRequestedReason?': 'string',
  'name?': type('string').describe('The name of the deal. (updatable)'),
  'productId?': type('string').describe(
    'The product-id from which this deal was created. (readonly, except on create)',
  ),
  'productRevisionNumber?': type('string').describe(
    'The revision number of the product that the deal was created from (readonly, except on create)',
  ),
  'programmaticCreativeSource?': type('string').describe(
    'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
  ),
  'proposalId?': 'string',
  'sellerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Optional Seller contact information for the deal (buyer-readonly)'),
  'sharedTargetings?': type(SharedTargetingSchema)
    .array()
    .describe(
      "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
    ),
  'syndicationProduct?': type('string').describe(
    'The syndication product associated with the deal. (readonly, except on create)',
  ),
  'terms?': DealTermsSchema.describe('The negotiable terms of the deal. (updatable)'),
  'webPropertyCode?': 'string',
}).describe(
  'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
)

export type MarketplaceDeal = typeof MarketplaceDealSchema.infer

export const AddOrderDealsRequestSchema = type({
  'deals?': type(MarketplaceDealSchema).array().describe('The list of deals to add'),
  'proposalRevisionNumber?': type('string').describe('The last known proposal revision number.'),
  'updateAction?': type('string').describe('Indicates an optional action to take on the proposal'),
})

export type AddOrderDealsRequest = typeof AddOrderDealsRequestSchema.infer

export const AddOrderDealsResponseSchema = type({
  'deals?': type(MarketplaceDealSchema)
    .array()
    .describe('List of deals added (in the same proposal as passed in the request)'),
  'proposalRevisionNumber?': type('string').describe(
    'The updated revision number for the proposal.',
  ),
})

export type AddOrderDealsResponse = typeof AddOrderDealsResponseSchema.infer

export const MarketplaceNoteSchema = type({
  'creatorRole?': type('string').describe(
    'The role of the person (buyer/seller) creating the note. (readonly)',
  ),
  'dealId?': type('string').describe(
    'Notes can optionally be associated with a deal. (readonly, except on create)',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
  ),
  'note?': type('string').describe('The actual note to attach. (readonly, except on create)'),
  'noteId?': type('string').describe('The unique id for the note. (readonly)'),
  'proposalId?': type('string').describe('The proposalId that a note is attached to. (readonly)'),
  'proposalRevisionNumber?': type('string').describe(
    'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
  ),
  'timestampMs?': type('string').describe(
    'The timestamp (ms since epoch) that this note was created. (readonly)',
  ),
}).describe(
  'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
)

export type MarketplaceNote = typeof MarketplaceNoteSchema.infer

export const AddOrderNotesRequestSchema = type({
  'notes?': type(MarketplaceNoteSchema).array().describe('The list of notes to add.'),
})

export type AddOrderNotesRequest = typeof AddOrderNotesRequestSchema.infer

export const AddOrderNotesResponseSchema = type({ 'notes?': type(MarketplaceNoteSchema).array() })

export type AddOrderNotesResponse = typeof AddOrderNotesResponseSchema.infer

export const BillingInfoSchema = type({
  'accountId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Account id.',
  ),
  'accountName?': type('string').describe('Account name.'),
  'billingId?': type('string[]').describe(
    'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
  ),
  'kind?': type('string').describe('Resource type.'),
}).describe('The configuration data for an Ad Exchange billing info.')

export type BillingInfo = typeof BillingInfoSchema.infer

export const BillingInfoListSchema = type({
  'items?': type(BillingInfoSchema)
    .array()
    .describe('A list of billing info relevant for your account.'),
  'kind?': type('string').describe('Resource type.'),
}).describe(
  'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
)

export type BillingInfoList = typeof BillingInfoListSchema.infer

export const BudgetSchema = type({
  'accountId?': type('string').describe(
    'The id of the account. This is required for get and update requests.',
  ),
  'billingId?': type('string').describe(
    'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
  ),
  'budgetAmount?': type('string').describe(
    'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
  ),
  'currencyCode?': type('string').describe(
    'The currency code for the buyer. This cannot be altered here.',
  ),
  'id?': type('string').describe('The unique id that describes this item.'),
  'kind?': type('string').describe('The kind of the resource, i.e. "adexchangebuyer#budget".'),
}).describe('The configuration data for Ad Exchange RTB - Budget API.')

export type Budget = typeof BudgetSchema.infer

export const SellerSchema = type({
  'accountId?': type('string').describe(
    'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
  ),
  'subAccountId?': type('string').describe('Optional sub-account id for the seller.'),
})

export type Seller = typeof SellerSchema.infer

export const MarketplaceDealPartySchema = type({
  'buyer?': BuyerSchema.describe(
    'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal-party.',
  ),
  'seller?': SellerSchema.describe(
    'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal party.',
  ),
})

export type MarketplaceDealParty = typeof MarketplaceDealPartySchema.infer

export const MarketplaceLabelSchema = type({
  'accountId?': type('string').describe('The accountId of the party that created the label.'),
  'createTimeMs?': type('string').describe('The creation time (in ms since epoch) for the label.'),
  'deprecatedMarketplaceDealParty?': MarketplaceDealPartySchema.describe(
    'Information about the party that created the label.',
  ),
  'label?': type('string').describe('The label to use.'),
})

export type MarketplaceLabel = typeof MarketplaceLabelSchema.infer

export const ProposalSchema = type({
  'billedBuyer?': BuyerSchema.describe(
    'Reference to the buyer that will get billed for this proposal. (readonly)',
  ),
  'buyer?': BuyerSchema.describe(
    'Reference to the buyer on the proposal. (readonly, except on create)',
  ),
  'buyerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Optional contact information of the buyer. (seller-readonly)'),
  'buyerPrivateData?': PrivateDataSchema.describe('Private data for buyer. (hidden from seller).'),
  'dbmAdvertiserIds?': type('string[]').describe(
    'IDs of DBM advertisers permission to this proposal.',
  ),
  'hasBuyerSignedOff?': type('boolean').describe(
    'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
  ),
  'hasSellerSignedOff?': type('boolean').describe(
    'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
  ),
  'inventorySource?': type('string').describe(
    'What exchange will provide this inventory (readonly, except on create).',
  ),
  'isRenegotiating?': type('boolean').describe(
    'True if the proposal is being renegotiated (readonly).',
  ),
  'isSetupComplete?': type('boolean').describe(
    'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
  ),
  'labels?': type(MarketplaceLabelSchema)
    .array()
    .describe('List of labels associated with the proposal. (readonly)'),
  'lastUpdaterOrCommentorRole?': type('string').describe(
    'The role of the last user that either updated the proposal or left a comment. (readonly)',
  ),
  'name?': type('string').describe('The name for the proposal (updatable)'),
  'negotiationId?': type('string').describe(
    'Optional negotiation id if this proposal is a preferred deal proposal.',
  ),
  'originatorRole?': type('string').describe(
    'Indicates whether the buyer/seller created the proposal.(readonly)',
  ),
  'privateAuctionId?': type('string').describe(
    'Optional private auction id if this proposal is a private auction proposal.',
  ),
  'proposalId?': type('string').describe('The unique id of the proposal. (readonly).'),
  'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
  'revisionNumber?': type('string').describe('The revision number for the proposal (readonly).'),
  'revisionTimeMs?': type('string').describe(
    'The time (ms since epoch) when the proposal was last revised (readonly).',
  ),
  'seller?': SellerSchema.describe(
    'Reference to the seller on the proposal. (readonly, except on create)',
  ),
  'sellerContacts?': type(ContactInformationSchema)
    .array()
    .describe('Optional contact information of the seller (buyer-readonly).'),
}).describe(
  'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
)

export type Proposal = typeof ProposalSchema.infer

export const CreateOrdersRequestSchema = type({
  'proposals?': type(ProposalSchema).array().describe('The list of proposals to create.'),
  'webPropertyCode?': type('string').describe(
    'Web property id of the seller creating these orders',
  ),
})

export type CreateOrdersRequest = typeof CreateOrdersRequestSchema.infer

export const CreateOrdersResponseSchema = type({
  'proposals?': type(ProposalSchema)
    .array()
    .describe('The list of proposals successfully created.'),
})

export type CreateOrdersResponse = typeof CreateOrdersResponseSchema.infer

export const CreativeSchema = type({
  'HTMLSnippet?': type('string').describe(
    'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
  ),
  'accountId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Account id.',
  ),
  'adChoicesDestinationUrl?': type('string').describe(
    'The link to the Ad Preferences page. This is only supported for native ads.',
  ),
  'adTechnologyProviders?': type({
    'detectedProviderIds?': type('string[]').describe(
      'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
    ),
    'hasUnidentifiedProvider?': type('boolean').describe(
      'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
    ),
  }),
  'advertiserId?': type('string[]').describe(
    'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
  ),
  'advertiserName?': type('string').describe(
    'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
  ),
  'agencyId?': type('string').describe('The agency id for this creative.'),
  'apiUploadTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
  ),
  'attribute?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
    ),
  'buyerCreativeId?': type('string').describe(
    'A buyer-specific id identifying the creative in this ad.',
  ),
  'clickThroughUrl?': type('string[]').describe('The set of destination urls for the snippet.'),
  'corrections?': type(
    type({
      'contexts?': type(
        type({
          'auctionType?': type('string[]').describe(
            'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
          ),
          'contextType?': type('string').describe(
            'The type of context (e.g., location, platform, auction type, SSL-ness).',
          ),
          'geoCriteriaId?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .describe(
              'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
            ),
          'platform?': type('string[]').describe(
            'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
          ),
        }),
      )
        .array()
        .describe('All known serving contexts containing serving status information.'),
      'details?': type('string[]').describe('Additional details about the correction.'),
      'reason?': type('string').describe(
        'The type of correction that was applied to the creative.',
      ),
    }),
  )
    .array()
    .describe(
      'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
    ),
  'creativeStatusIdentityType?': type('string').describe(
    'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
  ),
  'dealsStatus?': type('string').describe(
    'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
  ),
  'detectedDomains?': type('string[]').describe(
    'Detected domains for this creative. Read-only. This field should not be set in requests.',
  ),
  'filteringReasons?': type({
    'date?': type('string').describe(
      'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
    ),
    'reasons?': type(
      type({
        'filteringCount?': type('string').describe(
          'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
        ),
        'filteringStatus?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The filtering status code as defined in  creative-status-codes.txt.'),
      }),
    )
      .array()
      .describe('The filtering reasons.'),
  }).describe(
    'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Ad height.',
  ),
  'impressionTrackingUrl?': type('string[]').describe(
    'The set of urls to be called to record an impression.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'languages?': type('string[]').describe(
    'Detected languages for this creative. Read-only. This field should not be set in requests.',
  ),
  'nativeAd?': type({
    'advertiser?': 'string',
    'appIcon?': type({
      'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'url?': 'string',
      'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }).describe('The app icon, for app download ads.'),
    'body?': type('string').describe('A long description of the ad.'),
    'callToAction?': type('string').describe(
      'A label for the button that the user is supposed to click.',
    ),
    'clickLinkUrl?': type('string').describe(
      'The URL that the browser/SDK will load when the user clicks the ad.',
    ),
    'clickTrackingUrl?': type('string').describe('The URL to use for click tracking.'),
    'headline?': type('string').describe('A short title for the ad.'),
    'image?': type({
      'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'url?': 'string',
      'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }).describe('A large image.'),
    'impressionTrackingUrl?': type('string[]').describe(
      'The URLs are called when the impression is rendered.',
    ),
    'logo?': type({
      'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'url?': 'string',
      'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }).describe('A smaller image, for the advertiser logo.'),
    'price?': type('string').describe('The price of the promoted app including the currency info.'),
    'starRating?': type('number').describe(
      'The app rating in the app store. Must be in the range [0-5].',
    ),
    'videoURL?': type('string').describe(
      'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
    ),
  }).describe(
    'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
  ),
  'openAuctionStatus?': type('string').describe(
    'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
  ),
  'productCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
    ),
  'restrictedCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
    ),
  'sensitiveCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
    ),
  'servingRestrictions?': type(
    type({
      'contexts?': type(
        type({
          'auctionType?': type('string[]').describe(
            'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
          ),
          'contextType?': type('string').describe(
            'The type of context (e.g., location, platform, auction type, SSL-ness).',
          ),
          'geoCriteriaId?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .describe(
              'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
            ),
          'platform?': type('string[]').describe(
            'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
          ),
        }),
      )
        .array()
        .describe('All known contexts/restrictions.'),
      'disapprovalReasons?': type(
        type({
          'details?': type('string[]').describe(
            'Additional details about the reason for disapproval.',
          ),
          'reason?': type('string').describe('The categorized reason for disapproval.'),
        }),
      )
        .array()
        .describe(
          'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
        ),
      'reason?': type('string').describe(
        'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
      ),
    }),
  )
    .array()
    .describe(
      'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
    ),
  'vendorType?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
    ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version for this creative. Read-only. This field should not be set in requests.',
  ),
  'videoURL?': type('string').describe(
    'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
  ),
  'videoVastXML?': type('string').describe(
    'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Ad width.',
  ),
}).describe('A creative and its classification data.')

export type Creative = typeof CreativeSchema.infer

export const CreativeDealIdsSchema = type({
  'dealStatuses?': type(
    type({
      'arcStatus?': type('string').describe('ARC approval status.'),
      'dealId?': type('string').describe('External deal ID.'),
      'webPropertyId?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Publisher ID.'),
    }),
  )
    .array()
    .describe('A list of external deal ids and ARC approval status.'),
  'kind?': type('string').describe('Resource type.'),
}).describe('The external deal ids associated with a creative.')

export type CreativeDealIds = typeof CreativeDealIdsSchema.infer

export const CreativesListSchema = type({
  'items?': type(CreativeSchema).array().describe('A list of creatives.'),
  'kind?': type('string').describe('Resource type.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
}).describe(
  'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
)

export type CreativesList = typeof CreativesListSchema.infer

export const DeleteOrderDealsRequestSchema = type({
  'dealIds?': type('string[]').describe('List of deals to delete for a given proposal'),
  'proposalRevisionNumber?': type('string').describe('The last known proposal revision number.'),
  'updateAction?': type('string').describe('Indicates an optional action to take on the proposal'),
})

export type DeleteOrderDealsRequest = typeof DeleteOrderDealsRequestSchema.infer

export const DeleteOrderDealsResponseSchema = type({
  'deals?': type(MarketplaceDealSchema)
    .array()
    .describe('List of deals deleted (in the same proposal as passed in the request)'),
  'proposalRevisionNumber?': type('string').describe(
    'The updated revision number for the proposal.',
  ),
})

export type DeleteOrderDealsResponse = typeof DeleteOrderDealsResponseSchema.infer

export const DimensionDimensionValueSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the dimension.',
  ),
  'name?': type('string').describe(
    'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
  ),
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
  ),
}).describe('Value of the dimension.')

export type DimensionDimensionValue = typeof DimensionDimensionValueSchema.infer

export const DimensionSchema = type({
  'dimensionType?': 'string',
  'dimensionValues?': type(DimensionDimensionValueSchema).array(),
}).describe(
  "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
)

export type Dimension = typeof DimensionSchema.infer

export const EditAllOrderDealsRequestSchema = type({
  'deals?': type(MarketplaceDealSchema)
    .array()
    .describe(
      'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
    ),
  'proposal?': ProposalSchema.describe(
    'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
  ),
  'proposalRevisionNumber?': type('string').describe(
    'The last known revision number for the proposal.',
  ),
  'updateAction?': type('string').describe('Indicates an optional action to take on the proposal'),
})

export type EditAllOrderDealsRequest = typeof EditAllOrderDealsRequestSchema.infer

export const EditAllOrderDealsResponseSchema = type({
  'deals?': type(MarketplaceDealSchema)
    .array()
    .describe('List of all deals in the proposal after edit.'),
  'orderRevisionNumber?': type('string').describe(
    'The latest revision number after the update has been applied.',
  ),
})

export type EditAllOrderDealsResponse = typeof EditAllOrderDealsResponseSchema.infer

export const PublisherProvidedForecastSchema = type({
  'dimensions?': type(DimensionSchema)
    .array()
    .describe('Publisher provided dimensions. E.g. geo, sizes etc...'),
  'weeklyImpressions?': type('string').describe('Publisher provided weekly impressions.'),
  'weeklyUniques?': type('string').describe('Publisher provided weekly uniques.'),
}).describe('This message carries publisher provided forecasting information.')

export type PublisherProvidedForecast = typeof PublisherProvidedForecastSchema.infer

export const ProductSchema = type({
  'billedBuyer?': BuyerSchema.describe(
    'The billed buyer corresponding to the buyer that created the offer. (readonly, except on create)',
  ),
  'buyer?': BuyerSchema.describe(
    'The buyer that created the offer if this is a buyer initiated offer (readonly, except on create)',
  ),
  'creationTimeMs?': type('string').describe('Creation time in ms. since epoch (readonly)'),
  'creatorContacts?': type(ContactInformationSchema)
    .array()
    .describe('Optional contact information for the creator of this product. (buyer-readonly)'),
  'creatorRole?': type('string').describe(
    'The role that created the offer. Set to BUYER for buyer initiated offers.',
  ),
  'deliveryControl?': DeliveryControlSchema.describe(
    'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
  ),
  'flightEndTimeMs?': type('string').describe(
    'The proposed end time for the deal (ms since epoch) (buyer-readonly)',
  ),
  'flightStartTimeMs?': type('string').describe(
    'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
  ),
  'hasCreatorSignedOff?': type('boolean').describe(
    'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
  ),
  'inventorySource?': type('string').describe(
    'What exchange will provide this inventory (readonly, except on create).',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
  ),
  'labels?': type(MarketplaceLabelSchema)
    .array()
    .describe('Optional List of labels for the product (optional, buyer-readonly).'),
  'lastUpdateTimeMs?': type('string').describe('Time of last update in ms. since epoch (readonly)'),
  'legacyOfferId?': type('string').describe(
    'Optional legacy offer id if this offer is a preferred deal offer.',
  ),
  'marketplacePublisherProfileId?': type('string').describe(
    'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
  ),
  'name?': type('string').describe(
    'The name for this product as set by the seller. (buyer-readonly)',
  ),
  'privateAuctionId?': type('string').describe(
    'Optional private auction id if this offer is a private auction offer.',
  ),
  'productId?': type('string').describe('The unique id for the product (readonly)'),
  'publisherProfileId?': type('string').describe(
    'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
  ),
  'publisherProvidedForecast?': PublisherProvidedForecastSchema.describe(
    'Publisher self-provided forecast information.',
  ),
  'revisionNumber?': type('string').describe('The revision number of the product. (readonly)'),
  'seller?': SellerSchema.describe(
    'Information about the seller that created this product (readonly, except on create)',
  ),
  'sharedTargetings?': type(SharedTargetingSchema)
    .array()
    .describe(
      'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
    ),
  'state?': type('string').describe('The state of the product. (buyer-readonly)'),
  'syndicationProduct?': type('string').describe(
    'The syndication product associated with the deal. (readonly, except on create)',
  ),
  'terms?': DealTermsSchema.describe('The negotiable terms of the deal (buyer-readonly)'),
  'webPropertyCode?': type('string').describe(
    'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
  ),
}).describe(
  'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
)

export type Product = typeof ProductSchema.infer

export const GetOffersResponseSchema = type({
  'products?': type(ProductSchema).array().describe('The returned list of products.'),
})

export type GetOffersResponse = typeof GetOffersResponseSchema.infer

export const GetOrderDealsResponseSchema = type({
  'deals?': type(MarketplaceDealSchema).array().describe('List of deals for the proposal'),
})

export type GetOrderDealsResponse = typeof GetOrderDealsResponseSchema.infer

export const GetOrderNotesResponseSchema = type({
  'notes?': type(MarketplaceNoteSchema)
    .array()
    .describe(
      'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
    ),
})

export type GetOrderNotesResponse = typeof GetOrderNotesResponseSchema.infer

export const GetOrdersResponseSchema = type({
  'proposals?': type(ProposalSchema).array().describe('The list of matching proposals.'),
})

export type GetOrdersResponse = typeof GetOrdersResponseSchema.infer

export const MobileApplicationSchema = type({ 'appStore?': 'string', 'externalAppId?': 'string' })

export type MobileApplication = typeof MobileApplicationSchema.infer

export const PublisherProfileApiProtoSchema = type({
  'audience?': type('string').describe('Publisher provided info on its audience.'),
  'buyerPitchStatement?': type('string').describe('A pitch statement for the buyer'),
  'directContact?': type('string').describe('Direct contact for the publisher profile.'),
  'exchange?': type('string').describe(
    'Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...',
  ),
  'forecastInventory?': 'string',
  'googlePlusLink?': type('string').describe("Link to publisher's Google+ page."),
  'isParent?': type('boolean').describe(
    'True, if this is the parent profile, which represents all domains owned by the publisher.',
  ),
  'isPublished?': type('boolean').describe(
    'True, if this profile is published. Deprecated for state.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
  ),
  'logoUrl?': type('string').describe('The url to the logo for the publisher.'),
  'mediaKitLink?': type('string').describe('The url for additional marketing and sales materials.'),
  'name?': 'string',
  'overview?': type('string').describe('Publisher provided overview.'),
  'profileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
  ),
  'programmaticContact?': type('string').describe(
    'Programmatic contact for the publisher profile.',
  ),
  'publisherAppIds?': type('string[]').describe(
    'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
  ),
  'publisherApps?': type(MobileApplicationSchema)
    .array()
    .describe(
      'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    ),
  'publisherDomains?': type('string[]').describe(
    'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
  ),
  'publisherProfileId?': type('string').describe('Unique Id for publisher profile.'),
  'publisherProvidedForecast?': PublisherProvidedForecastSchema.describe(
    'Publisher provided forecasting information.',
  ),
  'rateCardInfoLink?': type('string').describe('Link to publisher rate card'),
  'samplePageLink?': type('string').describe('Link for a sample content page.'),
  'seller?': SellerSchema.describe('Seller of the publisher profile.'),
  'state?': type('string').describe('State of the publisher profile.'),
  'topHeadlines?': type('string[]').describe('Publisher provided key metrics and rankings.'),
})

export type PublisherProfileApiProto = typeof PublisherProfileApiProtoSchema.infer

export const GetPublisherProfilesByAccountIdResponseSchema = type({
  'profiles?': type(PublisherProfileApiProtoSchema)
    .array()
    .describe('Profiles for the requested publisher'),
})

export type GetPublisherProfilesByAccountIdResponse =
  typeof GetPublisherProfilesByAccountIdResponseSchema.infer

export const PerformanceReportSchema = type({
  'bidRate?': type('number').describe('The number of bid responses with an ad.'),
  'bidRequestRate?': type('number').describe('The number of bid requests sent to your bidder.'),
  'calloutStatusRate?': type('unknown[]').describe(
    'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
  ),
  'cookieMatcherStatusRate?': type('unknown[]').describe(
    'Average QPS for cookie matcher operations.',
  ),
  'creativeStatusRate?': type('unknown[]').describe(
    'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
  ),
  'filteredBidRate?': type('number').describe(
    'The number of bid responses that were filtered due to a policy violation or other errors.',
  ),
  'hostedMatchStatusRate?': type('unknown[]').describe('Average QPS for hosted match operations.'),
  'inventoryMatchRate?': type('number').describe(
    'The number of potential queries based on your pretargeting settings.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'latency50thPercentile?': type('number').describe(
    'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
  ),
  'latency85thPercentile?': type('number').describe(
    'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
  ),
  'latency95thPercentile?': type('number').describe(
    'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
  ),
  'noQuotaInRegion?': type('number').describe(
    'Rate of various quota account statuses per quota check.',
  ),
  'outOfQuota?': type('number').describe('Rate of various quota account statuses per quota check.'),
  'pixelMatchRequests?': type('number').describe(
    'Average QPS for pixel match requests from clients.',
  ),
  'pixelMatchResponses?': type('number').describe(
    'Average QPS for pixel match responses from clients.',
  ),
  'quotaConfiguredLimit?': type('number').describe('The configured quota limits for this account.'),
  'quotaThrottledLimit?': type('number').describe('The throttled quota limits for this account.'),
  'region?': type('string').describe('The trading location of this data.'),
  'successfulRequestRate?': type('number').describe(
    'The number of properly formed bid responses received by our servers within the deadline.',
  ),
  'timestamp?': type('string').describe(
    'The unix timestamp of the starting time of this performance data.',
  ),
  'unsuccessfulRequestRate?': type('number').describe(
    'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
  ),
}).describe('The configuration data for an Ad Exchange performance report list.')

export type PerformanceReport = typeof PerformanceReportSchema.infer

export const PerformanceReportListSchema = type({
  'kind?': type('string').describe('Resource type.'),
  'performanceReport?': type(PerformanceReportSchema)
    .array()
    .describe('A list of performance reports relevant for the account.'),
}).describe('The configuration data for an Ad Exchange performance report list.')

export type PerformanceReportList = typeof PerformanceReportListSchema.infer

export const PretargetingConfigSchema = type({
  'billingId?': type('string').describe(
    'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
  ),
  'configId?': type('string').describe(
    'The config id; generated automatically. Leave this field blank for insert requests.',
  ),
  'configName?': type('string').describe(
    'The name of the config. Must be unique. Required for all requests.',
  ),
  'creativeType?': type('string[]').describe(
    'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
  ),
  'dimensions?': type(
    type({
      'height?': type('string').describe('Height in pixels.'),
      'width?': type('string').describe('Width in pixels.'),
    }),
  )
    .array()
    .describe(
      'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
    ),
  'excludedContentLabels?': type('string[]').describe(
    'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
  ),
  'excludedGeoCriteriaIds?': type('string[]').describe(
    'Requests containing any of these geo criteria ids will not match.',
  ),
  'excludedPlacements?': type(
    type({
      'token?': type('string').describe(
        'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
      ),
      'type?': type('string').describe('The type of the placement.'),
    }),
  )
    .array()
    .describe('Requests containing any of these placements will not match.'),
  'excludedUserLists?': type('string[]').describe(
    'Requests containing any of these users list ids will not match.',
  ),
  'excludedVerticals?': type('string[]').describe(
    'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
  ),
  'geoCriteriaIds?': type('string[]').describe(
    'Requests containing any of these geo criteria ids will match.',
  ),
  'isActive?': type('boolean').describe(
    'Whether this config is active. Required for all requests.',
  ),
  'kind?': type('string').describe(
    'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
  ),
  'languages?': type('string[]').describe(
    'Request containing any of these language codes will match.',
  ),
  'maximumQps?': type('string').describe(
    'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
  ),
  'minimumViewabilityDecile?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
  ),
  'mobileCarriers?': type('string[]').describe(
    'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
  ),
  'mobileDevices?': type('string[]').describe(
    'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
  ),
  'mobileOperatingSystemVersions?': type('string[]').describe(
    'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
  ),
  'placements?': type(
    type({
      'token?': type('string').describe(
        'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
      ),
      'type?': type('string').describe('The type of the placement.'),
    }),
  )
    .array()
    .describe('Requests containing any of these placements will match.'),
  'platforms?': type('string[]').describe(
    'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
  ),
  'supportedCreativeAttributes?': type('string[]').describe(
    'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
  ),
  'userIdentifierDataRequired?': type('string[]').describe(
    "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
  ),
  'userLists?': type('string[]').describe(
    'Requests containing any of these user list ids will match.',
  ),
  'vendorTypes?': type('string[]').describe(
    'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
  ),
  'verticals?': type('string[]').describe(
    'Requests containing any of these vertical ids will match.',
  ),
  'videoPlayerSizes?': type(
    type({
      'aspectRatio?': type('string').describe(
        'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
      ),
      'minHeight?': type('string').describe(
        'The minimum player height in pixels. Leave this field blank to match any player height.',
      ),
      'minWidth?': type('string').describe(
        'The minimum player width in pixels. Leave this field blank to match any player width.',
      ),
    }),
  )
    .array()
    .describe('Video requests satisfying any of these player size constraints will match.'),
})

export type PretargetingConfig = typeof PretargetingConfigSchema.infer

export const PretargetingConfigListSchema = type({
  'items?': type(PretargetingConfigSchema).array().describe('A list of pretargeting configs'),
  'kind?': type('string').describe('Resource type.'),
})

export type PretargetingConfigList = typeof PretargetingConfigListSchema.infer

export const UpdatePrivateAuctionProposalRequestSchema = type({
  'externalDealId?': type('string').describe('The externalDealId of the deal to be updated.'),
  'note?': MarketplaceNoteSchema.describe('Optional note to be added.'),
  'proposalRevisionNumber?': type('string').describe(
    'The current revision number of the proposal to be updated.',
  ),
  'updateAction?': type('string').describe('The proposed action on the private auction proposal.'),
})

export type UpdatePrivateAuctionProposalRequest =
  typeof UpdatePrivateAuctionProposalRequestSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountsListSchema['~standard'] },
})

export const getAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const putAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'confirmUnsafeAccountChange?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const patchAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'confirmUnsafeAccountChange?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getBillinginfoHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillingInfoListSchema['~standard'] },
})

export const getBillinginfoAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': BillingInfoSchema['~standard'] },
})

export const getBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', billingId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': BudgetSchema['~standard'] },
})

export const putBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', billingId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': BudgetSchema['~standard'] },
  response: { '~standard': BudgetSchema['~standard'] },
})

export const patchBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', billingId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': BudgetSchema['~standard'] },
  response: { '~standard': BudgetSchema['~standard'] },
})

export const getCreativesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'accountId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'buyerCreativeId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dealsStatusFilter?': "'approved' | 'conditionally_approved' | 'disapproved' | 'not_checked'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'openAuctionStatusFilter?':
        "'approved' | 'conditionally_approved' | 'disapproved' | 'not_checked'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativesListSchema['~standard'] },
})

export const postCreativesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreativeSchema['~standard'] },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const getCreativesAccountIdBuyerCreativeIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      buyerCreativeId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativeSchema['~standard'] },
})

export const postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      buyerCreativeId: 'string',
      dealId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const getCreativesAccountIdBuyerCreativeIdListDealsHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      buyerCreativeId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreativeDealIdsSchema['~standard'] },
})

export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      buyerCreativeId: 'string',
      dealId: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const getPerformancereportHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      accountId: 'string',
      endDateTime: 'string',
      startDateTime: 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PerformanceReportListSchema['~standard'] },
})

export const getPretargetingconfigsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': PretargetingConfigListSchema['~standard'] },
})

export const postPretargetingconfigsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': PretargetingConfigSchema['~standard'] },
  response: { '~standard': PretargetingConfigSchema['~standard'] },
})

export const getPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', configId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': PretargetingConfigSchema['~standard'] },
})

export const putPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', configId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': PretargetingConfigSchema['~standard'] },
  response: { '~standard': PretargetingConfigSchema['~standard'] },
})

export const deletePretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', configId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const patchPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', configId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': PretargetingConfigSchema['~standard'] },
  response: { '~standard': PretargetingConfigSchema['~standard'] },
})

export const postPrivateauctionPrivateAuctionIdUpdateproposalHandler = defineHandler({
  param: { '~standard': type({ privateAuctionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdatePrivateAuctionProposalRequestSchema['~standard'] },
})

export const getProductsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pqlQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOffersResponseSchema['~standard'] },
})

export const getProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductSchema['~standard'] },
})

export const postProposalsInsertHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateOrdersRequestSchema['~standard'] },
  response: { '~standard': CreateOrdersResponseSchema['~standard'] },
})

export const getProposalsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pqlQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOrdersResponseSchema['~standard'] },
})

export const getProposalsProposalIdHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getProposalsProposalIdDealsHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pqlQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOrderDealsResponseSchema['~standard'] },
})

export const postProposalsProposalIdDealsDeleteHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeleteOrderDealsRequestSchema['~standard'] },
  response: { '~standard': DeleteOrderDealsResponseSchema['~standard'] },
})

export const postProposalsProposalIdDealsInsertHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddOrderDealsRequestSchema['~standard'] },
  response: { '~standard': AddOrderDealsResponseSchema['~standard'] },
})

export const postProposalsProposalIdDealsUpdateHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': EditAllOrderDealsRequestSchema['~standard'] },
  response: { '~standard': EditAllOrderDealsResponseSchema['~standard'] },
})

export const getProposalsProposalIdNotesHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'pqlQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOrderNotesResponseSchema['~standard'] },
})

export const postProposalsProposalIdNotesInsertHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddOrderNotesRequestSchema['~standard'] },
  response: { '~standard': AddOrderNotesResponseSchema['~standard'] },
})

export const postProposalsProposalIdSetupcompleteHandler = defineHandler({
  param: { '~standard': type({ proposalId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const putProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: {
    '~standard': type({
      proposalId: 'string',
      revisionNumber: 'string',
      updateAction:
        "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProposalSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const patchProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: {
    '~standard': type({
      proposalId: 'string',
      revisionNumber: 'string',
      updateAction:
        "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProposalSchema['~standard'] },
  response: { '~standard': ProposalSchema['~standard'] },
})

export const getPublisherAccountIdProfilesHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPublisherProfilesByAccountIdResponseSchema['~standard'] },
})
