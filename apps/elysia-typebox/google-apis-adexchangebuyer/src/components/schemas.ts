import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    applyPretargetingToNonGuaranteedDeals: t.Optional(
      t.Boolean({
        description:
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
      }),
    ),
    bidderLocation: t.Optional(
      t.Array(
        t.Object({
          bidProtocol: t.Optional(
            t.String({
              description:
                'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            }),
          ),
          maximumQps: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The maximum queries per second the Ad Exchange will send.',
            }),
          ),
          region: t.Optional(
            t.String({
              description:
                'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            }),
          ),
          url: t.Optional(
            t.String({ description: 'The URL to which the Ad Exchange will send bid requests.' }),
          ),
        }),
        { description: 'Your bidder locations that have distinct URLs.' },
      ),
    ),
    cookieMatchingNid: t.Optional(
      t.String({
        description:
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
      }),
    ),
    cookieMatchingUrl: t.Optional(
      t.String({ description: 'The base URL used in cookie match requests.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Account id.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#account' }),
    ),
    maximumActiveCreatives: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
      }),
    ),
    maximumTotalQps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
      }),
    ),
    numberActiveCreatives: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of creatives that this account inserted or bid with in the last 30 days.',
      }),
    ),
  },
  { description: 'Configuration data for an Ad Exchange buyer account.' },
)

export const AccountsListSchema = t.Object(
  {
    items: t.Optional(t.Array(AccountSchema, { description: 'A list of accounts.' })),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#accountsList' }),
    ),
  },
  {
    description:
      'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
  },
)

export const PrivateDataSchema = t.Object({
  referenceId: t.Optional(t.String()),
  referencePayload: t.Optional(t.String({ format: 'byte' })),
})

export const DealServingMetadataDealPauseStatusSchema = t.Object(
  {
    buyerPauseReason: t.Optional(t.String()),
    firstPausedBy: t.Optional(
      t.String({
        description: 'If the deal is paused, records which party paused the deal first.',
      }),
    ),
    hasBuyerPaused: t.Optional(t.Boolean()),
    hasSellerPaused: t.Optional(t.Boolean()),
    sellerPauseReason: t.Optional(t.String()),
  },
  {
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
  },
)

export const DealServingMetadataSchema = t.Object({
  alcoholAdsAllowed: t.Optional(
    t.Boolean({
      description:
        'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
    }),
  ),
  dealPauseStatus: t.Optional(DealServingMetadataDealPauseStatusSchema),
})

export const DeliveryControlFrequencyCapSchema = t.Object({
  maxImpressions: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  numTimeUnits: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  timeUnitType: t.Optional(t.String()),
})

export const DeliveryControlSchema = t.Object({
  creativeBlockingLevel: t.Optional(t.String()),
  deliveryRateType: t.Optional(t.String()),
  frequencyCaps: t.Optional(t.Array(DeliveryControlFrequencyCapSchema)),
})

export const ContactInformationSchema = t.Object({
  email: t.Optional(t.String({ description: 'Email address of the contact.' })),
  name: t.Optional(t.String({ description: 'The name of the contact.' })),
})

export const TargetingValueSizeSchema = t.Object({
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
      description: 'The width of the creative.',
    }),
  ),
})

export const TargetingValueCreativeSizeSchema = t.Object(
  {
    allowedFormats: t.Optional(
      t.Array(t.String(), { description: 'The formats allowed by the publisher.' }),
    ),
    companionSizes: t.Optional(
      t.Array(TargetingValueSizeSchema, {
        description: 'For video size type, the list of companion sizes.',
      }),
    ),
    creativeSizeType: t.Optional(t.String({ description: 'The Creative size type.' })),
    nativeTemplate: t.Optional(t.String({ description: 'The native template for native ad.' })),
    size: t.Optional(TargetingValueSizeSchema),
    skippableAdType: t.Optional(t.String({ description: 'The skippable ad type for video size.' })),
  },
  { description: 'Next Id: 7' },
)

export const TargetingValueDayPartTargetingDayPartSchema = t.Object({
  dayOfWeek: t.Optional(t.String()),
  endHour: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  endMinute: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startHour: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  startMinute: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const TargetingValueDayPartTargetingSchema = t.Object({
  dayParts: t.Optional(t.Array(TargetingValueDayPartTargetingDayPartSchema)),
  timeZoneType: t.Optional(t.String()),
})

export const TargetingValueDemogAgeCriteriaSchema = t.Object({
  demogAgeCriteriaIds: t.Optional(t.Array(t.String())),
})

export const TargetingValueDemogGenderCriteriaSchema = t.Object({
  demogGenderCriteriaIds: t.Optional(t.Array(t.String())),
})

export const TargetingValueRequestPlatformTargetingSchema = t.Object({
  requestPlatforms: t.Optional(t.Array(t.String())),
})

export const TargetingValueSchema = t.Object({
  creativeSizeValue: t.Optional(TargetingValueCreativeSizeSchema),
  dayPartTargetingValue: t.Optional(TargetingValueDayPartTargetingSchema),
  demogAgeCriteriaValue: t.Optional(TargetingValueDemogAgeCriteriaSchema),
  demogGenderCriteriaValue: t.Optional(TargetingValueDemogGenderCriteriaSchema),
  longValue: t.Optional(t.String({ description: 'The long value to exclude/include.' })),
  requestPlatformTargetingValue: t.Optional(TargetingValueRequestPlatformTargetingSchema),
  stringValue: t.Optional(t.String({ description: 'The string value to exclude/include.' })),
})

export const SharedTargetingSchema = t.Object({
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
    t.String({ description: 'The key representing the shared targeting criterion.' }),
  ),
})

export const PriceSchema = t.Object({
  amountMicros: t.Optional(
    t.Number({ format: 'double', description: 'The price value in micros.' }),
  ),
  currencyCode: t.Optional(t.String({ description: 'The currency code for the price.' })),
  expectedCpmMicros: t.Optional(
    t.Number({
      format: 'double',
      description: 'In case of CPD deals, the expected CPM in micros.',
    }),
  ),
  pricingType: t.Optional(t.String({ description: 'The pricing type for the deal/product.' })),
})

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = t.Object({
  currencyConversionTimeMs: t.Optional(
    t.String({
      description:
        "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
    }),
  ),
  dfpLineItemId: t.Optional(
    t.String({
      description:
        'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
    }),
  ),
  originalContractedQuantity: t.Optional(
    t.String({
      description:
        'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
    }),
  ),
  price: t.Optional(PriceSchema),
})

export const BuyerSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'Adx account id of the buyer.' })),
})

export const PricePerBuyerSchema = t.Object(
  {
    auctionTier: t.Optional(t.String({ description: 'Optional access type for this buyer.' })),
    billedBuyer: t.Optional(BuyerSchema),
    buyer: t.Optional(BuyerSchema),
    price: t.Optional(PriceSchema),
  },
  {
    description:
      'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
  },
)

export const DealTermsGuaranteedFixedPriceTermsSchema = t.Object({
  billingInfo: t.Optional(DealTermsGuaranteedFixedPriceTermsBillingInfoSchema),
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
      description:
        'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
    }),
  ),
  minimumDailyLooks: t.Optional(
    t.String({
      description:
        'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
    }),
  ),
})

export const DealTermsNonGuaranteedAuctionTermsSchema = t.Object({
  autoOptimizePrivateAuction: t.Optional(
    t.Boolean({
      description:
        'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
    }),
  ),
  reservePricePerBuyers: t.Optional(
    t.Array(PricePerBuyerSchema, { description: 'Reserve price for the specified buyer.' }),
  ),
})

export const DealTermsNonGuaranteedFixedPriceTermsSchema = t.Object({
  fixedPrices: t.Optional(
    t.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
  ),
})

export const DealTermsRubiconNonGuaranteedTermsSchema = t.Object({
  priorityPrice: t.Optional(PriceSchema),
  standardPrice: t.Optional(PriceSchema),
})

export const DealTermsSchema = t.Object({
  brandingType: t.Optional(t.String({ description: 'Visibility of the URL in bid requests.' })),
  crossListedExternalDealIdType: t.Optional(
    t.String({
      description:
        'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
    }),
  ),
  description: t.Optional(
    t.String({ description: 'Description for the proposed terms of the deal.' }),
  ),
  estimatedGrossSpend: t.Optional(PriceSchema),
  estimatedImpressionsPerDay: t.Optional(
    t.String({
      description:
        'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
    }),
  ),
  guaranteedFixedPriceTerms: t.Optional(DealTermsGuaranteedFixedPriceTermsSchema),
  nonGuaranteedAuctionTerms: t.Optional(DealTermsNonGuaranteedAuctionTermsSchema),
  nonGuaranteedFixedPriceTerms: t.Optional(DealTermsNonGuaranteedFixedPriceTermsSchema),
  rubiconNonGuaranteedTerms: t.Optional(DealTermsRubiconNonGuaranteedTermsSchema),
  sellerTimeZone: t.Optional(
    t.String({
      description:
        'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
    }),
  ),
})

export const MarketplaceDealSchema = t.Object(
  {
    buyerPrivateData: t.Optional(PrivateDataSchema),
    creationTimeMs: t.Optional(
      t.String({ description: 'The time (ms since epoch) of the deal creation. (readonly)' }),
    ),
    creativePreApprovalPolicy: t.Optional(
      t.String({ description: 'Specifies the creative pre-approval policy (buyer-readonly)' }),
    ),
    creativeSafeFrameCompatibility: t.Optional(
      t.String({
        description: 'Specifies whether the creative is safeFrame compatible (buyer-readonly)',
      }),
    ),
    dealId: t.Optional(t.String({ description: 'A unique deal-id for the deal (readonly).' })),
    dealServingMetadata: t.Optional(DealServingMetadataSchema),
    deliveryControl: t.Optional(DeliveryControlSchema),
    externalDealId: t.Optional(
      t.String({
        description:
          'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
      }),
    ),
    flightEndTimeMs: t.Optional(
      t.String({
        description:
          'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      }),
    ),
    flightStartTimeMs: t.Optional(
      t.String({
        description:
          'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      }),
    ),
    inventoryDescription: t.Optional(
      t.String({ description: 'Description for the deal terms. (buyer-readonly)' }),
    ),
    isRfpTemplate: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
      }),
    ),
    isSetupComplete: t.Optional(
      t.Boolean({
        description:
          'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
        default: 'adexchangebuyer#marketplaceDeal',
      }),
    ),
    lastUpdateTimeMs: t.Optional(
      t.String({
        description: 'The time (ms since epoch) when the deal was last updated. (readonly)',
      }),
    ),
    makegoodRequestedReason: t.Optional(t.String()),
    name: t.Optional(t.String({ description: 'The name of the deal. (updatable)' })),
    productId: t.Optional(
      t.String({
        description:
          'The product-id from which this deal was created. (readonly, except on create)',
      }),
    ),
    productRevisionNumber: t.Optional(
      t.String({
        description:
          'The revision number of the product that the deal was created from (readonly, except on create)',
      }),
    ),
    programmaticCreativeSource: t.Optional(
      t.String({
        description:
          'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
      }),
    ),
    proposalId: t.Optional(t.String()),
    sellerContacts: t.Optional(
      t.Array(ContactInformationSchema, {
        description: 'Optional Seller contact information for the deal (buyer-readonly)',
      }),
    ),
    sharedTargetings: t.Optional(
      t.Array(SharedTargetingSchema, {
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
      }),
    ),
    syndicationProduct: t.Optional(
      t.String({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      }),
    ),
    terms: t.Optional(DealTermsSchema),
    webPropertyCode: t.Optional(t.String()),
  },
  {
    description:
      'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  },
)

export const AddOrderDealsRequestSchema = t.Object({
  deals: t.Optional(t.Array(MarketplaceDealSchema, { description: 'The list of deals to add' })),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The last known proposal revision number.' }),
  ),
  updateAction: t.Optional(
    t.String({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export const AddOrderDealsResponseSchema = t.Object({
  deals: t.Optional(
    t.Array(MarketplaceDealSchema, {
      description: 'List of deals added (in the same proposal as passed in the request)',
    }),
  ),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The updated revision number for the proposal.' }),
  ),
})

export const MarketplaceNoteSchema = t.Object(
  {
    creatorRole: t.Optional(
      t.String({
        description: 'The role of the person (buyer/seller) creating the note. (readonly)',
      }),
    ),
    dealId: t.Optional(
      t.String({
        description: 'Notes can optionally be associated with a deal. (readonly, except on create)',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
        default: 'adexchangebuyer#marketplaceNote',
      }),
    ),
    note: t.Optional(
      t.String({ description: 'The actual note to attach. (readonly, except on create)' }),
    ),
    noteId: t.Optional(t.String({ description: 'The unique id for the note. (readonly)' })),
    proposalId: t.Optional(
      t.String({ description: 'The proposalId that a note is attached to. (readonly)' }),
    ),
    proposalRevisionNumber: t.Optional(
      t.String({
        description:
          'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
      }),
    ),
    timestampMs: t.Optional(
      t.String({
        description: 'The timestamp (ms since epoch) that this note was created. (readonly)',
      }),
    ),
  },
  {
    description:
      'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
  },
)

export const AddOrderNotesRequestSchema = t.Object({
  notes: t.Optional(t.Array(MarketplaceNoteSchema, { description: 'The list of notes to add.' })),
})

export const AddOrderNotesResponseSchema = t.Object({
  notes: t.Optional(t.Array(MarketplaceNoteSchema)),
})

export const BillingInfoSchema = t.Object(
  {
    accountId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Account id.',
      }),
    ),
    accountName: t.Optional(t.String({ description: 'Account name.' })),
    billingId: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#billingInfo' }),
    ),
  },
  { description: 'The configuration data for an Ad Exchange billing info.' },
)

export const BillingInfoListSchema = t.Object(
  {
    items: t.Optional(
      t.Array(BillingInfoSchema, {
        description: 'A list of billing info relevant for your account.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#billingInfoList' }),
    ),
  },
  {
    description:
      'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
  },
)

export const BudgetSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'The id of the account. This is required for get and update requests.',
      }),
    ),
    billingId: t.Optional(
      t.String({
        description:
          'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
      }),
    ),
    budgetAmount: t.Optional(
      t.String({
        description:
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
      }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'The currency code for the buyer. This cannot be altered here.' }),
    ),
    id: t.Optional(t.String({ description: 'The unique id that describes this item.' })),
    kind: t.Optional(
      t.String({
        description: 'The kind of the resource, i.e. "adexchangebuyer#budget".',
        default: 'adexchangebuyer#budget',
      }),
    ),
  },
  { description: 'The configuration data for Ad Exchange RTB - Budget API.' },
)

export const SellerSchema = t.Object({
  accountId: t.Optional(
    t.String({
      description:
        'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
    }),
  ),
  subAccountId: t.Optional(t.String({ description: 'Optional sub-account id for the seller.' })),
})

export const MarketplaceDealPartySchema = t.Object({
  buyer: t.Optional(BuyerSchema),
  seller: t.Optional(SellerSchema),
})

export const MarketplaceLabelSchema = t.Object({
  accountId: t.Optional(
    t.String({ description: 'The accountId of the party that created the label.' }),
  ),
  createTimeMs: t.Optional(
    t.String({ description: 'The creation time (in ms since epoch) for the label.' }),
  ),
  deprecatedMarketplaceDealParty: t.Optional(MarketplaceDealPartySchema),
  label: t.Optional(t.String({ description: 'The label to use.' })),
})

export const ProposalSchema = t.Object(
  {
    billedBuyer: t.Optional(BuyerSchema),
    buyer: t.Optional(BuyerSchema),
    buyerContacts: t.Optional(
      t.Array(ContactInformationSchema, {
        description: 'Optional contact information of the buyer. (seller-readonly)',
      }),
    ),
    buyerPrivateData: t.Optional(PrivateDataSchema),
    dbmAdvertiserIds: t.Optional(
      t.Array(t.String(), { description: 'IDs of DBM advertisers permission to this proposal.' }),
    ),
    hasBuyerSignedOff: t.Optional(
      t.Boolean({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
      }),
    ),
    hasSellerSignedOff: t.Optional(
      t.Boolean({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
      }),
    ),
    inventorySource: t.Optional(
      t.String({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      }),
    ),
    isRenegotiating: t.Optional(
      t.Boolean({ description: 'True if the proposal is being renegotiated (readonly).' }),
    ),
    isSetupComplete: t.Optional(
      t.Boolean({
        description:
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        default: 'adexchangebuyer#proposal',
      }),
    ),
    labels: t.Optional(
      t.Array(MarketplaceLabelSchema, {
        description: 'List of labels associated with the proposal. (readonly)',
      }),
    ),
    lastUpdaterOrCommentorRole: t.Optional(
      t.String({
        description:
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name for the proposal (updatable)' })),
    negotiationId: t.Optional(
      t.String({
        description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
      }),
    ),
    originatorRole: t.Optional(
      t.String({
        description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
      }),
    ),
    privateAuctionId: t.Optional(
      t.String({
        description: 'Optional private auction id if this proposal is a private auction proposal.',
      }),
    ),
    proposalId: t.Optional(t.String({ description: 'The unique id of the proposal. (readonly).' })),
    proposalState: t.Optional(
      t.String({ description: 'The current state of the proposal. (readonly)' }),
    ),
    revisionNumber: t.Optional(
      t.String({ description: 'The revision number for the proposal (readonly).' }),
    ),
    revisionTimeMs: t.Optional(
      t.String({
        description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
      }),
    ),
    seller: t.Optional(SellerSchema),
    sellerContacts: t.Optional(
      t.Array(ContactInformationSchema, {
        description: 'Optional contact information of the seller (buyer-readonly).',
      }),
    ),
  },
  {
    description:
      'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  },
)

export const CreateOrdersRequestSchema = t.Object({
  proposals: t.Optional(
    t.Array(ProposalSchema, { description: 'The list of proposals to create.' }),
  ),
  webPropertyCode: t.Optional(
    t.String({ description: 'Web property id of the seller creating these orders' }),
  ),
})

export const CreateOrdersResponseSchema = t.Object({
  proposals: t.Optional(
    t.Array(ProposalSchema, { description: 'The list of proposals successfully created.' }),
  ),
})

export const CreativeSchema = t.Object(
  {
    HTMLSnippet: t.Optional(
      t.String({
        description:
          'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
      }),
    ),
    accountId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Account id.',
      }),
    ),
    adChoicesDestinationUrl: t.Optional(
      t.String({
        description: 'The link to the Ad Preferences page. This is only supported for native ads.',
      }),
    ),
    adTechnologyProviders: t.Optional(
      t.Object({
        detectedProviderIds: t.Optional(
          t.Array(t.String(), {
            description:
              'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          }),
        ),
        hasUnidentifiedProvider: t.Optional(
          t.Boolean({
            description:
              'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          }),
        ),
      }),
    ),
    advertiserId: t.Optional(
      t.Array(t.String(), {
        description:
          'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
      }),
    ),
    advertiserName: t.Optional(
      t.String({
        description:
          'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
      }),
    ),
    agencyId: t.Optional(t.String({ description: 'The agency id for this creative.' })),
    apiUploadTimestamp: t.Optional(
      t.Date({
        description:
          'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
      }),
    ),
    attribute: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
      }),
    ),
    buyerCreativeId: t.Optional(
      t.String({ description: 'A buyer-specific id identifying the creative in this ad.' }),
    ),
    clickThroughUrl: t.Optional(
      t.Array(t.String(), { description: 'The set of destination urls for the snippet.' }),
    ),
    corrections: t.Optional(
      t.Array(
        t.Object({
          contexts: t.Optional(
            t.Array(
              t.Object({
                auctionType: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                  }),
                ),
                contextType: t.Optional(
                  t.String({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  }),
                ),
                geoCriteriaId: t.Optional(
                  t.Array(
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                    {
                      description:
                        'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                    },
                  ),
                ),
                platform: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                  }),
                ),
              }),
              { description: 'All known serving contexts containing serving status information.' },
            ),
          ),
          details: t.Optional(
            t.Array(t.String(), { description: 'Additional details about the correction.' }),
          ),
          reason: t.Optional(
            t.String({ description: 'The type of correction that was applied to the creative.' }),
          ),
        }),
        {
          description:
            'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
        },
      ),
    ),
    creativeStatusIdentityType: t.Optional(
      t.String({
        description:
          'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
      }),
    ),
    dealsStatus: t.Optional(
      t.String({
        description:
          'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
      }),
    ),
    detectedDomains: t.Optional(
      t.Array(t.String(), {
        description:
          'Detected domains for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    filteringReasons: t.Optional(
      t.Object(
        {
          date: t.Optional(
            t.String({
              description:
                'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
            }),
          ),
          reasons: t.Optional(
            t.Array(
              t.Object({
                filteringCount: t.Optional(
                  t.String({
                    description:
                      'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                  }),
                ),
                filteringStatus: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'The filtering status code as defined in  creative-status-codes.txt.',
                  }),
                ),
              }),
              { description: 'The filtering reasons.' },
            ),
          ),
        },
        {
          description:
            'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
        },
      ),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ad height.',
      }),
    ),
    impressionTrackingUrl: t.Optional(
      t.Array(t.String(), { description: 'The set of urls to be called to record an impression.' }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#creative' }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          'Detected languages for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    nativeAd: t.Optional(
      t.Object(
        {
          advertiser: t.Optional(t.String()),
          appIcon: t.Optional(
            t.Object(
              {
                height: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                url: t.Optional(t.String()),
                width: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
              },
              { description: 'The app icon, for app download ads.' },
            ),
          ),
          body: t.Optional(t.String({ description: 'A long description of the ad.' })),
          callToAction: t.Optional(
            t.String({ description: 'A label for the button that the user is supposed to click.' }),
          ),
          clickLinkUrl: t.Optional(
            t.String({
              description: 'The URL that the browser/SDK will load when the user clicks the ad.',
            }),
          ),
          clickTrackingUrl: t.Optional(
            t.String({ description: 'The URL to use for click tracking.' }),
          ),
          headline: t.Optional(t.String({ description: 'A short title for the ad.' })),
          image: t.Optional(
            t.Object(
              {
                height: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                url: t.Optional(t.String()),
                width: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
              },
              { description: 'A large image.' },
            ),
          ),
          impressionTrackingUrl: t.Optional(
            t.Array(t.String(), {
              description: 'The URLs are called when the impression is rendered.',
            }),
          ),
          logo: t.Optional(
            t.Object(
              {
                height: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                url: t.Optional(t.String()),
                width: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
              },
              { description: 'A smaller image, for the advertiser logo.' },
            ),
          ),
          price: t.Optional(
            t.String({ description: 'The price of the promoted app including the currency info.' }),
          ),
          starRating: t.Optional(
            t.Number({
              format: 'double',
              description: 'The app rating in the app store. Must be in the range [0-5].',
            }),
          ),
          videoURL: t.Optional(
            t.String({
              description:
                'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
            }),
          ),
        },
        {
          description:
            'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
        },
      ),
    ),
    openAuctionStatus: t.Optional(
      t.String({
        description:
          'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
      }),
    ),
    productCategories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
      }),
    ),
    restrictedCategories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
      }),
    ),
    sensitiveCategories: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
      }),
    ),
    servingRestrictions: t.Optional(
      t.Array(
        t.Object({
          contexts: t.Optional(
            t.Array(
              t.Object({
                auctionType: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                  }),
                ),
                contextType: t.Optional(
                  t.String({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  }),
                ),
                geoCriteriaId: t.Optional(
                  t.Array(
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                    {
                      description:
                        'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                    },
                  ),
                ),
                platform: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                  }),
                ),
              }),
              { description: 'All known contexts/restrictions.' },
            ),
          ),
          disapprovalReasons: t.Optional(
            t.Array(
              t.Object({
                details: t.Optional(
                  t.Array(t.String(), {
                    description: 'Additional details about the reason for disapproval.',
                  }),
                ),
                reason: t.Optional(
                  t.String({ description: 'The categorized reason for disapproval.' }),
                ),
              }),
              {
                description:
                  'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
              },
            ),
          ),
          reason: t.Optional(
            t.String({
              description:
                'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
            }),
          ),
        }),
        {
          description:
            'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
        },
      ),
    ),
    vendorType: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The version for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    videoURL: t.Optional(
      t.String({
        description:
          'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
      }),
    ),
    videoVastXML: t.Optional(
      t.String({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ad width.',
      }),
    ),
  },
  { description: 'A creative and its classification data.' },
)

export const CreativeDealIdsSchema = t.Object(
  {
    dealStatuses: t.Optional(
      t.Array(
        t.Object({
          arcStatus: t.Optional(t.String({ description: 'ARC approval status.' })),
          dealId: t.Optional(t.String({ description: 'External deal ID.' })),
          webPropertyId: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Publisher ID.',
            }),
          ),
        }),
        { description: 'A list of external deal ids and ARC approval status.' },
      ),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#creativeDealIds' }),
    ),
  },
  { description: 'The external deal ids associated with a creative.' },
)

export const CreativesListSchema = t.Object(
  {
    items: t.Optional(t.Array(CreativeSchema, { description: 'A list of creatives.' })),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#creativesList' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  {
    description:
      'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
  },
)

export const DeleteOrderDealsRequestSchema = t.Object({
  dealIds: t.Optional(
    t.Array(t.String(), { description: 'List of deals to delete for a given proposal' }),
  ),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The last known proposal revision number.' }),
  ),
  updateAction: t.Optional(
    t.String({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export const DeleteOrderDealsResponseSchema = t.Object({
  deals: t.Optional(
    t.Array(MarketplaceDealSchema, {
      description: 'List of deals deleted (in the same proposal as passed in the request)',
    }),
  ),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The updated revision number for the proposal.' }),
  ),
})

export const DimensionDimensionValueSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of the dimension.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
      }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
      }),
    ),
  },
  { description: 'Value of the dimension.' },
)

export const DimensionSchema = t.Object(
  {
    dimensionType: t.Optional(t.String()),
    dimensionValues: t.Optional(t.Array(DimensionDimensionValueSchema)),
  },
  {
    description:
      "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
  },
)

export const EditAllOrderDealsRequestSchema = t.Object({
  deals: t.Optional(
    t.Array(MarketplaceDealSchema, {
      description:
        'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
    }),
  ),
  proposal: t.Optional(ProposalSchema),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The last known revision number for the proposal.' }),
  ),
  updateAction: t.Optional(
    t.String({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export const EditAllOrderDealsResponseSchema = t.Object({
  deals: t.Optional(
    t.Array(MarketplaceDealSchema, {
      description: 'List of all deals in the proposal after edit.',
    }),
  ),
  orderRevisionNumber: t.Optional(
    t.String({ description: 'The latest revision number after the update has been applied.' }),
  ),
})

export const PublisherProvidedForecastSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(DimensionSchema, {
        description: 'Publisher provided dimensions. E.g. geo, sizes etc...',
      }),
    ),
    weeklyImpressions: t.Optional(
      t.String({ description: 'Publisher provided weekly impressions.' }),
    ),
    weeklyUniques: t.Optional(t.String({ description: 'Publisher provided weekly uniques.' })),
  },
  { description: 'This message carries publisher provided forecasting information.' },
)

export const ProductSchema = t.Object(
  {
    billedBuyer: t.Optional(BuyerSchema),
    buyer: t.Optional(BuyerSchema),
    creationTimeMs: t.Optional(
      t.String({ description: 'Creation time in ms. since epoch (readonly)' }),
    ),
    creatorContacts: t.Optional(
      t.Array(ContactInformationSchema, {
        description:
          'Optional contact information for the creator of this product. (buyer-readonly)',
      }),
    ),
    creatorRole: t.Optional(
      t.String({
        description: 'The role that created the offer. Set to BUYER for buyer initiated offers.',
      }),
    ),
    deliveryControl: t.Optional(DeliveryControlSchema),
    flightEndTimeMs: t.Optional(
      t.String({
        description: 'The proposed end time for the deal (ms since epoch) (buyer-readonly)',
      }),
    ),
    flightStartTimeMs: t.Optional(
      t.String({
        description:
          'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
      }),
    ),
    hasCreatorSignedOff: t.Optional(
      t.Boolean({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      }),
    ),
    inventorySource: t.Optional(
      t.String({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
        default: 'adexchangebuyer#product',
      }),
    ),
    labels: t.Optional(
      t.Array(MarketplaceLabelSchema, {
        description: 'Optional List of labels for the product (optional, buyer-readonly).',
      }),
    ),
    lastUpdateTimeMs: t.Optional(
      t.String({ description: 'Time of last update in ms. since epoch (readonly)' }),
    ),
    legacyOfferId: t.Optional(
      t.String({
        description: 'Optional legacy offer id if this offer is a preferred deal offer.',
      }),
    ),
    marketplacePublisherProfileId: t.Optional(
      t.String({
        description:
          'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name for this product as set by the seller. (buyer-readonly)' }),
    ),
    privateAuctionId: t.Optional(
      t.String({
        description: 'Optional private auction id if this offer is a private auction offer.',
      }),
    ),
    productId: t.Optional(t.String({ description: 'The unique id for the product (readonly)' })),
    publisherProfileId: t.Optional(
      t.String({
        description:
          'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
      }),
    ),
    publisherProvidedForecast: t.Optional(PublisherProvidedForecastSchema),
    revisionNumber: t.Optional(
      t.String({ description: 'The revision number of the product. (readonly)' }),
    ),
    seller: t.Optional(SellerSchema),
    sharedTargetings: t.Optional(
      t.Array(SharedTargetingSchema, {
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
      }),
    ),
    state: t.Optional(t.String({ description: 'The state of the product. (buyer-readonly)' })),
    syndicationProduct: t.Optional(
      t.String({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      }),
    ),
    terms: t.Optional(DealTermsSchema),
    webPropertyCode: t.Optional(
      t.String({
        description:
          'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
      }),
    ),
  },
  {
    description:
      'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  },
)

export const GetOffersResponseSchema = t.Object({
  products: t.Optional(t.Array(ProductSchema, { description: 'The returned list of products.' })),
})

export const GetOrderDealsResponseSchema = t.Object({
  deals: t.Optional(
    t.Array(MarketplaceDealSchema, { description: 'List of deals for the proposal' }),
  ),
})

export const GetOrderNotesResponseSchema = t.Object({
  notes: t.Optional(
    t.Array(MarketplaceNoteSchema, {
      description:
        'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
    }),
  ),
})

export const GetOrdersResponseSchema = t.Object({
  proposals: t.Optional(
    t.Array(ProposalSchema, { description: 'The list of matching proposals.' }),
  ),
})

export const MobileApplicationSchema = t.Object({
  appStore: t.Optional(t.String()),
  externalAppId: t.Optional(t.String()),
})

export const PublisherProfileApiProtoSchema = t.Object({
  audience: t.Optional(t.String({ description: 'Publisher provided info on its audience.' })),
  buyerPitchStatement: t.Optional(t.String({ description: 'A pitch statement for the buyer' })),
  directContact: t.Optional(t.String({ description: 'Direct contact for the publisher profile.' })),
  exchange: t.Optional(
    t.String({
      description: 'Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...',
    }),
  ),
  forecastInventory: t.Optional(t.String()),
  googlePlusLink: t.Optional(t.String({ description: "Link to publisher's Google+ page." })),
  isParent: t.Optional(
    t.Boolean({
      description:
        'True, if this is the parent profile, which represents all domains owned by the publisher.',
    }),
  ),
  isPublished: t.Optional(
    t.Boolean({ description: 'True, if this profile is published. Deprecated for state.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
      default: 'adexchangebuyer#publisherProfileApiProto',
    }),
  ),
  logoUrl: t.Optional(t.String({ description: 'The url to the logo for the publisher.' })),
  mediaKitLink: t.Optional(
    t.String({ description: 'The url for additional marketing and sales materials.' }),
  ),
  name: t.Optional(t.String()),
  overview: t.Optional(t.String({ description: 'Publisher provided overview.' })),
  profileId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
    }),
  ),
  programmaticContact: t.Optional(
    t.String({ description: 'Programmatic contact for the publisher profile.' }),
  ),
  publisherAppIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
    }),
  ),
  publisherApps: t.Optional(
    t.Array(MobileApplicationSchema, {
      description:
        'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    }),
  ),
  publisherDomains: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
    }),
  ),
  publisherProfileId: t.Optional(t.String({ description: 'Unique Id for publisher profile.' })),
  publisherProvidedForecast: t.Optional(PublisherProvidedForecastSchema),
  rateCardInfoLink: t.Optional(t.String({ description: 'Link to publisher rate card' })),
  samplePageLink: t.Optional(t.String({ description: 'Link for a sample content page.' })),
  seller: t.Optional(SellerSchema),
  state: t.Optional(t.String({ description: 'State of the publisher profile.' })),
  topHeadlines: t.Optional(
    t.Array(t.String(), { description: 'Publisher provided key metrics and rankings.' }),
  ),
})

export const GetPublisherProfilesByAccountIdResponseSchema = t.Object({
  profiles: t.Optional(
    t.Array(PublisherProfileApiProtoSchema, {
      description: 'Profiles for the requested publisher',
    }),
  ),
})

export const PerformanceReportSchema = t.Object(
  {
    bidRate: t.Optional(
      t.Number({ format: 'double', description: 'The number of bid responses with an ad.' }),
    ),
    bidRequestRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'The number of bid requests sent to your bidder.',
      }),
    ),
    calloutStatusRate: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
      }),
    ),
    cookieMatcherStatusRate: t.Optional(
      t.Array(t.Unknown(), { description: 'Average QPS for cookie matcher operations.' }),
    ),
    creativeStatusRate: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
      }),
    ),
    filteredBidRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of bid responses that were filtered due to a policy violation or other errors.',
      }),
    ),
    hostedMatchStatusRate: t.Optional(
      t.Array(t.Unknown(), { description: 'Average QPS for hosted match operations.' }),
    ),
    inventoryMatchRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'The number of potential queries based on your pretargeting settings.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#performanceReport' }),
    ),
    latency50thPercentile: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    latency85thPercentile: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    latency95thPercentile: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    noQuotaInRegion: t.Optional(
      t.Number({
        format: 'double',
        description: 'Rate of various quota account statuses per quota check.',
      }),
    ),
    outOfQuota: t.Optional(
      t.Number({
        format: 'double',
        description: 'Rate of various quota account statuses per quota check.',
      }),
    ),
    pixelMatchRequests: t.Optional(
      t.Number({
        format: 'double',
        description: 'Average QPS for pixel match requests from clients.',
      }),
    ),
    pixelMatchResponses: t.Optional(
      t.Number({
        format: 'double',
        description: 'Average QPS for pixel match responses from clients.',
      }),
    ),
    quotaConfiguredLimit: t.Optional(
      t.Number({ format: 'double', description: 'The configured quota limits for this account.' }),
    ),
    quotaThrottledLimit: t.Optional(
      t.Number({ format: 'double', description: 'The throttled quota limits for this account.' }),
    ),
    region: t.Optional(t.String({ description: 'The trading location of this data.' })),
    successfulRequestRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of properly formed bid responses received by our servers within the deadline.',
      }),
    ),
    timestamp: t.Optional(
      t.String({
        description: 'The unix timestamp of the starting time of this performance data.',
      }),
    ),
    unsuccessfulRequestRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
      }),
    ),
  },
  { description: 'The configuration data for an Ad Exchange performance report list.' },
)

export const PerformanceReportListSchema = t.Object(
  {
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'adexchangebuyer#performanceReportList' }),
    ),
    performanceReport: t.Optional(
      t.Array(PerformanceReportSchema, {
        description: 'A list of performance reports relevant for the account.',
      }),
    ),
  },
  { description: 'The configuration data for an Ad Exchange performance report list.' },
)

export const PretargetingConfigSchema = t.Object({
  billingId: t.Optional(
    t.String({
      description:
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
    }),
  ),
  configId: t.Optional(
    t.String({
      description:
        'The config id; generated automatically. Leave this field blank for insert requests.',
    }),
  ),
  configName: t.Optional(
    t.String({ description: 'The name of the config. Must be unique. Required for all requests.' }),
  ),
  creativeType: t.Optional(
    t.Array(t.String(), {
      description:
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
    }),
  ),
  dimensions: t.Optional(
    t.Array(
      t.Object({
        height: t.Optional(t.String({ description: 'Height in pixels.' })),
        width: t.Optional(t.String({ description: 'Width in pixels.' })),
      }),
      {
        description:
          'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
      },
    ),
  ),
  excludedContentLabels: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
    }),
  ),
  excludedGeoCriteriaIds: t.Optional(
    t.Array(t.String(), {
      description: 'Requests containing any of these geo criteria ids will not match.',
    }),
  ),
  excludedPlacements: t.Optional(
    t.Array(
      t.Object({
        token: t.Optional(
          t.String({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          }),
        ),
        type: t.Optional(t.String({ description: 'The type of the placement.' })),
      }),
      { description: 'Requests containing any of these placements will not match.' },
    ),
  ),
  excludedUserLists: t.Optional(
    t.Array(t.String(), {
      description: 'Requests containing any of these users list ids will not match.',
    }),
  ),
  excludedVerticals: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
    }),
  ),
  geoCriteriaIds: t.Optional(
    t.Array(t.String(), {
      description: 'Requests containing any of these geo criteria ids will match.',
    }),
  ),
  isActive: t.Optional(
    t.Boolean({ description: 'Whether this config is active. Required for all requests.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
      default: 'adexchangebuyer#pretargetingConfig',
    }),
  ),
  languages: t.Optional(
    t.Array(t.String(), {
      description: 'Request containing any of these language codes will match.',
    }),
  ),
  maximumQps: t.Optional(
    t.String({
      description:
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
    }),
  ),
  minimumViewabilityDecile: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
    }),
  ),
  mobileCarriers: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
    }),
  ),
  mobileDevices: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
    }),
  ),
  mobileOperatingSystemVersions: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
    }),
  ),
  placements: t.Optional(
    t.Array(
      t.Object({
        token: t.Optional(
          t.String({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          }),
        ),
        type: t.Optional(t.String({ description: 'The type of the placement.' })),
      }),
      { description: 'Requests containing any of these placements will match.' },
    ),
  ),
  platforms: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
    }),
  ),
  supportedCreativeAttributes: t.Optional(
    t.Array(t.String(), {
      description:
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
    }),
  ),
  userIdentifierDataRequired: t.Optional(
    t.Array(t.String(), {
      description:
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
    }),
  ),
  userLists: t.Optional(
    t.Array(t.String(), {
      description: 'Requests containing any of these user list ids will match.',
    }),
  ),
  vendorTypes: t.Optional(
    t.Array(t.String(), {
      description:
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
    }),
  ),
  verticals: t.Optional(
    t.Array(t.String(), {
      description: 'Requests containing any of these vertical ids will match.',
    }),
  ),
  videoPlayerSizes: t.Optional(
    t.Array(
      t.Object({
        aspectRatio: t.Optional(
          t.String({
            description:
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          }),
        ),
        minHeight: t.Optional(
          t.String({
            description:
              'The minimum player height in pixels. Leave this field blank to match any player height.',
          }),
        ),
        minWidth: t.Optional(
          t.String({
            description:
              'The minimum player width in pixels. Leave this field blank to match any player width.',
          }),
        ),
      }),
      { description: 'Video requests satisfying any of these player size constraints will match.' },
    ),
  ),
})

export const PretargetingConfigListSchema = t.Object({
  items: t.Optional(
    t.Array(PretargetingConfigSchema, { description: 'A list of pretargeting configs' }),
  ),
  kind: t.Optional(
    t.String({ description: 'Resource type.', default: 'adexchangebuyer#pretargetingConfigList' }),
  ),
})

export const UpdatePrivateAuctionProposalRequestSchema = t.Object({
  externalDealId: t.Optional(
    t.String({ description: 'The externalDealId of the deal to be updated.' }),
  ),
  note: t.Optional(MarketplaceNoteSchema),
  proposalRevisionNumber: t.Optional(
    t.String({ description: 'The current revision number of the proposal to be updated.' }),
  ),
  updateAction: t.Optional(
    t.String({ description: 'The proposed action on the private auction proposal.' }),
  ),
})
