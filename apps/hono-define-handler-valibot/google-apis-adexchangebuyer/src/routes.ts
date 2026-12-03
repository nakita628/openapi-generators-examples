import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    applyPretargetingToNonGuaranteedDeals: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
        ),
      ),
    ),
    bidderLocation: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              bidProtocol: v.pipe(
                v.string(),
                v.description(
                  'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                ),
              ),
              maximumQps: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('The maximum queries per second the Ad Exchange will send.'),
              ),
              region: v.pipe(
                v.string(),
                v.description(
                  'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('The URL to which the Ad Exchange will send bid requests.'),
              ),
            }),
          ),
        ),
        v.description('Your bidder locations that have distinct URLs.'),
      ),
    ),
    cookieMatchingNid: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
        ),
      ),
    ),
    cookieMatchingUrl: v.optional(
      v.pipe(v.string(), v.description('The base URL used in cookie match requests.')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Account id.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#account'),
      v.description('Resource type.'),
    ),
    maximumActiveCreatives: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
        ),
      ),
    ),
    maximumTotalQps: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
        ),
      ),
    ),
    numberActiveCreatives: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of creatives that this account inserted or bid with in the last 30 days.',
        ),
      ),
    ),
  }),
  v.description('Configuration data for an Ad Exchange buyer account.'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsListSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(AccountSchema), v.description('A list of accounts.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#accountsList'),
      v.description('Resource type.'),
    ),
  }),
  v.description(
    'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
  ),
)

export type AccountsList = v.InferOutput<typeof AccountsListSchema>

export const PrivateDataSchema = v.partial(
  v.object({ referenceId: v.string(), referencePayload: v.string() }),
)

export type PrivateData = v.InferOutput<typeof PrivateDataSchema>

export const DealServingMetadataDealPauseStatusSchema = v.pipe(
  v.partial(
    v.object({
      buyerPauseReason: v.string(),
      firstPausedBy: v.pipe(
        v.string(),
        v.description('If the deal is paused, records which party paused the deal first.'),
      ),
      hasBuyerPaused: v.boolean(),
      hasSellerPaused: v.boolean(),
      sellerPauseReason: v.string(),
    }),
  ),
  v.description(
    'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
  ),
)

export type DealServingMetadataDealPauseStatus = v.InferOutput<
  typeof DealServingMetadataDealPauseStatusSchema
>

export const DealServingMetadataSchema = v.partial(
  v.object({
    alcoholAdsAllowed: v.pipe(
      v.boolean(),
      v.description(
        'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
      ),
    ),
    dealPauseStatus: v.pipe(
      DealServingMetadataDealPauseStatusSchema,
      v.description(
        'Tracks which parties (if any) have paused a deal. (readonly, except via PauseResumeOrderDeals action)',
      ),
    ),
  }),
)

export type DealServingMetadata = v.InferOutput<typeof DealServingMetadataSchema>

export const DeliveryControlFrequencyCapSchema = v.partial(
  v.object({
    maxImpressions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    numTimeUnits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timeUnitType: v.string(),
  }),
)

export type DeliveryControlFrequencyCap = v.InferOutput<typeof DeliveryControlFrequencyCapSchema>

export const DeliveryControlSchema = v.partial(
  v.object({
    creativeBlockingLevel: v.string(),
    deliveryRateType: v.string(),
    frequencyCaps: v.array(DeliveryControlFrequencyCapSchema),
  }),
)

export type DeliveryControl = v.InferOutput<typeof DeliveryControlSchema>

export const ContactInformationSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('Email address of the contact.')),
    name: v.pipe(v.string(), v.description('The name of the contact.')),
  }),
)

export type ContactInformation = v.InferOutput<typeof ContactInformationSchema>

export const TargetingValueSizeSchema = v.partial(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the creative.'),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the creative.'),
    ),
  }),
)

export type TargetingValueSize = v.InferOutput<typeof TargetingValueSizeSchema>

export const TargetingValueCreativeSizeSchema = v.pipe(
  v.partial(
    v.object({
      allowedFormats: v.pipe(
        v.array(v.string()),
        v.description('The formats allowed by the publisher.'),
      ),
      companionSizes: v.pipe(
        v.array(TargetingValueSizeSchema),
        v.description('For video size type, the list of companion sizes.'),
      ),
      creativeSizeType: v.pipe(v.string(), v.description('The Creative size type.')),
      nativeTemplate: v.pipe(v.string(), v.description('The native template for native ad.')),
      size: v.pipe(
        TargetingValueSizeSchema,
        v.description(
          'For regular or video creative size type, specifies the size of the creative.',
        ),
      ),
      skippableAdType: v.pipe(v.string(), v.description('The skippable ad type for video size.')),
    }),
  ),
  v.description('Next Id: 7'),
)

export type TargetingValueCreativeSize = v.InferOutput<typeof TargetingValueCreativeSizeSchema>

export const TargetingValueDayPartTargetingDayPartSchema = v.partial(
  v.object({
    dayOfWeek: v.string(),
    endHour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endMinute: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startHour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startMinute: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TargetingValueDayPartTargetingDayPart = v.InferOutput<
  typeof TargetingValueDayPartTargetingDayPartSchema
>

export const TargetingValueDayPartTargetingSchema = v.partial(
  v.object({
    dayParts: v.array(TargetingValueDayPartTargetingDayPartSchema),
    timeZoneType: v.string(),
  }),
)

export type TargetingValueDayPartTargeting = v.InferOutput<
  typeof TargetingValueDayPartTargetingSchema
>

export const TargetingValueDemogAgeCriteriaSchema = v.partial(
  v.object({ demogAgeCriteriaIds: v.array(v.string()) }),
)

export type TargetingValueDemogAgeCriteria = v.InferOutput<
  typeof TargetingValueDemogAgeCriteriaSchema
>

export const TargetingValueDemogGenderCriteriaSchema = v.partial(
  v.object({ demogGenderCriteriaIds: v.array(v.string()) }),
)

export type TargetingValueDemogGenderCriteria = v.InferOutput<
  typeof TargetingValueDemogGenderCriteriaSchema
>

export const TargetingValueRequestPlatformTargetingSchema = v.partial(
  v.object({ requestPlatforms: v.array(v.string()) }),
)

export type TargetingValueRequestPlatformTargeting = v.InferOutput<
  typeof TargetingValueRequestPlatformTargetingSchema
>

export const TargetingValueSchema = v.partial(
  v.object({
    creativeSizeValue: v.pipe(
      TargetingValueCreativeSizeSchema,
      v.description('The creative size value to exclude/include.'),
    ),
    dayPartTargetingValue: v.pipe(
      TargetingValueDayPartTargetingSchema,
      v.description(
        'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING.',
      ),
    ),
    demogAgeCriteriaValue: TargetingValueDemogAgeCriteriaSchema,
    demogGenderCriteriaValue: TargetingValueDemogGenderCriteriaSchema,
    longValue: v.pipe(v.string(), v.description('The long value to exclude/include.')),
    requestPlatformTargetingValue: TargetingValueRequestPlatformTargetingSchema,
    stringValue: v.pipe(v.string(), v.description('The string value to exclude/include.')),
  }),
)

export type TargetingValue = v.InferOutput<typeof TargetingValueSchema>

export const SharedTargetingSchema = v.partial(
  v.object({
    exclusions: v.pipe(
      v.array(TargetingValueSchema),
      v.description("The list of values to exclude from targeting. Each value is AND'd together."),
    ),
    inclusions: v.pipe(
      v.array(TargetingValueSchema),
      v.description(
        "The list of value to include as part of the targeting. Each value is OR'd together.",
      ),
    ),
    key: v.pipe(v.string(), v.description('The key representing the shared targeting criterion.')),
  }),
)

export type SharedTargeting = v.InferOutput<typeof SharedTargetingSchema>

export const PriceSchema = v.partial(
  v.object({
    amountMicros: v.pipe(v.number(), v.description('The price value in micros.')),
    currencyCode: v.pipe(v.string(), v.description('The currency code for the price.')),
    expectedCpmMicros: v.pipe(
      v.number(),
      v.description('In case of CPD deals, the expected CPM in micros.'),
    ),
    pricingType: v.pipe(v.string(), v.description('The pricing type for the deal/product.')),
  }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = v.partial(
  v.object({
    currencyConversionTimeMs: v.pipe(
      v.string(),
      v.description(
        "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
      ),
    ),
    dfpLineItemId: v.pipe(
      v.string(),
      v.description(
        'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
      ),
    ),
    originalContractedQuantity: v.pipe(
      v.string(),
      v.description(
        'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
      ),
    ),
    price: v.pipe(
      PriceSchema,
      v.description(
        'The original reservation price for the deal, if the currency code is different from the one used in negotiation.',
      ),
    ),
  }),
)

export type DealTermsGuaranteedFixedPriceTermsBillingInfo = v.InferOutput<
  typeof DealTermsGuaranteedFixedPriceTermsBillingInfoSchema
>

export const BuyerSchema = v.partial(
  v.object({ accountId: v.pipe(v.string(), v.description('Adx account id of the buyer.')) }),
)

export type Buyer = v.InferOutput<typeof BuyerSchema>

export const PricePerBuyerSchema = v.pipe(
  v.partial(
    v.object({
      auctionTier: v.pipe(v.string(), v.description('Optional access type for this buyer.')),
      billedBuyer: v.pipe(
        BuyerSchema,
        v.description('Reference to the buyer that will get billed.'),
      ),
      buyer: v.pipe(
        BuyerSchema,
        v.description(
          "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
        ),
      ),
      price: v.pipe(PriceSchema, v.description('The specified price')),
    }),
  ),
  v.description(
    'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
  ),
)

export type PricePerBuyer = v.InferOutput<typeof PricePerBuyerSchema>

export const DealTermsGuaranteedFixedPriceTermsSchema = v.partial(
  v.object({
    billingInfo: v.pipe(
      DealTermsGuaranteedFixedPriceTermsBillingInfoSchema,
      v.description(
        'External billing info for this Deal. This field is relevant when external billing info such as price has a different currency code than DFP/AdX.',
      ),
    ),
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
      v.description(
        'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
      ),
    ),
    minimumDailyLooks: v.pipe(
      v.string(),
      v.description(
        'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
      ),
    ),
  }),
)

export type DealTermsGuaranteedFixedPriceTerms = v.InferOutput<
  typeof DealTermsGuaranteedFixedPriceTermsSchema
>

export const DealTermsNonGuaranteedAuctionTermsSchema = v.partial(
  v.object({
    autoOptimizePrivateAuction: v.pipe(
      v.boolean(),
      v.description(
        'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
      ),
    ),
    reservePricePerBuyers: v.pipe(
      v.array(PricePerBuyerSchema),
      v.description('Reserve price for the specified buyer.'),
    ),
  }),
)

export type DealTermsNonGuaranteedAuctionTerms = v.InferOutput<
  typeof DealTermsNonGuaranteedAuctionTermsSchema
>

export const DealTermsNonGuaranteedFixedPriceTermsSchema = v.partial(
  v.object({
    fixedPrices: v.pipe(
      v.array(PricePerBuyerSchema),
      v.description('Fixed price for the specified buyer.'),
    ),
  }),
)

export type DealTermsNonGuaranteedFixedPriceTerms = v.InferOutput<
  typeof DealTermsNonGuaranteedFixedPriceTermsSchema
>

export const DealTermsRubiconNonGuaranteedTermsSchema = v.partial(
  v.object({
    priorityPrice: v.pipe(
      PriceSchema,
      v.description('Optional price for Rubicon priority access in the auction.'),
    ),
    standardPrice: v.pipe(
      PriceSchema,
      v.description('Optional price for Rubicon standard access in the auction.'),
    ),
  }),
)

export type DealTermsRubiconNonGuaranteedTerms = v.InferOutput<
  typeof DealTermsRubiconNonGuaranteedTermsSchema
>

export const DealTermsSchema = v.partial(
  v.object({
    brandingType: v.pipe(v.string(), v.description('Visibility of the URL in bid requests.')),
    crossListedExternalDealIdType: v.pipe(
      v.string(),
      v.description(
        'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description for the proposed terms of the deal.'),
    ),
    estimatedGrossSpend: v.pipe(
      PriceSchema,
      v.description(
        'Non-binding estimate of the estimated gross spend for this deal Can be set by buyer or seller.',
      ),
    ),
    estimatedImpressionsPerDay: v.pipe(
      v.string(),
      v.description(
        'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
      ),
    ),
    guaranteedFixedPriceTerms: v.pipe(
      DealTermsGuaranteedFixedPriceTermsSchema,
      v.description('The terms for guaranteed fixed price deals.'),
    ),
    nonGuaranteedAuctionTerms: v.pipe(
      DealTermsNonGuaranteedAuctionTermsSchema,
      v.description('The terms for non-guaranteed auction deals.'),
    ),
    nonGuaranteedFixedPriceTerms: v.pipe(
      DealTermsNonGuaranteedFixedPriceTermsSchema,
      v.description('The terms for non-guaranteed fixed price deals.'),
    ),
    rubiconNonGuaranteedTerms: v.pipe(
      DealTermsRubiconNonGuaranteedTermsSchema,
      v.description('The terms for rubicon non-guaranteed deals.'),
    ),
    sellerTimeZone: v.pipe(
      v.string(),
      v.description(
        'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
      ),
    ),
  }),
)

export type DealTerms = v.InferOutput<typeof DealTermsSchema>

export const MarketplaceDealSchema = v.pipe(
  v.object({
    buyerPrivateData: v.optional(
      v.pipe(PrivateDataSchema, v.description('Buyer private data (hidden from seller).')),
    ),
    creationTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description('The time (ms since epoch) of the deal creation. (readonly)'),
      ),
    ),
    creativePreApprovalPolicy: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the creative pre-approval policy (buyer-readonly)'),
      ),
    ),
    creativeSafeFrameCompatibility: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies whether the creative is safeFrame compatible (buyer-readonly)'),
      ),
    ),
    dealId: v.optional(
      v.pipe(v.string(), v.description('A unique deal-id for the deal (readonly).')),
    ),
    dealServingMetadata: v.optional(
      v.pipe(
        DealServingMetadataSchema,
        v.description(
          'Metadata about the serving status of this deal (readonly, writes via custom actions)',
        ),
      ),
    ),
    deliveryControl: v.optional(
      v.pipe(
        DeliveryControlSchema,
        v.description(
          'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
        ),
      ),
    ),
    externalDealId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
        ),
      ),
    ),
    flightEndTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
        ),
      ),
    ),
    flightStartTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
        ),
      ),
    ),
    inventoryDescription: v.optional(
      v.pipe(v.string(), v.description('Description for the deal terms. (buyer-readonly)')),
    ),
    isRfpTemplate: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
        ),
      ),
    ),
    isSetupComplete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#marketplaceDeal'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
      ),
    ),
    lastUpdateTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description('The time (ms since epoch) when the deal was last updated. (readonly)'),
      ),
    ),
    makegoodRequestedReason: v.optional(v.string()),
    name: v.optional(v.pipe(v.string(), v.description('The name of the deal. (updatable)'))),
    productId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The product-id from which this deal was created. (readonly, except on create)',
        ),
      ),
    ),
    productRevisionNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The revision number of the product that the deal was created from (readonly, except on create)',
        ),
      ),
    ),
    programmaticCreativeSource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
        ),
      ),
    ),
    proposalId: v.optional(v.string()),
    sellerContacts: v.optional(
      v.pipe(
        v.array(ContactInformationSchema),
        v.description('Optional Seller contact information for the deal (buyer-readonly)'),
      ),
    ),
    sharedTargetings: v.optional(
      v.pipe(
        v.array(SharedTargetingSchema),
        v.description(
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
        ),
      ),
    ),
    syndicationProduct: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The syndication product associated with the deal. (readonly, except on create)',
        ),
      ),
    ),
    terms: v.optional(
      v.pipe(DealTermsSchema, v.description('The negotiable terms of the deal. (updatable)')),
    ),
    webPropertyCode: v.optional(v.string()),
  }),
  v.description(
    'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  ),
)

export type MarketplaceDeal = v.InferOutput<typeof MarketplaceDealSchema>

export const AddOrderDealsRequestSchema = v.partial(
  v.object({
    deals: v.pipe(v.array(MarketplaceDealSchema), v.description('The list of deals to add')),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The last known proposal revision number.'),
    ),
    updateAction: v.pipe(
      v.string(),
      v.description('Indicates an optional action to take on the proposal'),
    ),
  }),
)

export type AddOrderDealsRequest = v.InferOutput<typeof AddOrderDealsRequestSchema>

export const AddOrderDealsResponseSchema = v.partial(
  v.object({
    deals: v.pipe(
      v.array(MarketplaceDealSchema),
      v.description('List of deals added (in the same proposal as passed in the request)'),
    ),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The updated revision number for the proposal.'),
    ),
  }),
)

export type AddOrderDealsResponse = v.InferOutput<typeof AddOrderDealsResponseSchema>

export const MarketplaceNoteSchema = v.pipe(
  v.object({
    creatorRole: v.optional(
      v.pipe(
        v.string(),
        v.description('The role of the person (buyer/seller) creating the note. (readonly)'),
      ),
    ),
    dealId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Notes can optionally be associated with a deal. (readonly, except on create)',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#marketplaceNote'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
      ),
    ),
    note: v.optional(
      v.pipe(v.string(), v.description('The actual note to attach. (readonly, except on create)')),
    ),
    noteId: v.optional(v.pipe(v.string(), v.description('The unique id for the note. (readonly)'))),
    proposalId: v.optional(
      v.pipe(v.string(), v.description('The proposalId that a note is attached to. (readonly)')),
    ),
    proposalRevisionNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
        ),
      ),
    ),
    timestampMs: v.optional(
      v.pipe(
        v.string(),
        v.description('The timestamp (ms since epoch) that this note was created. (readonly)'),
      ),
    ),
  }),
  v.description(
    'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
  ),
)

export type MarketplaceNote = v.InferOutput<typeof MarketplaceNoteSchema>

export const AddOrderNotesRequestSchema = v.partial(
  v.object({
    notes: v.pipe(v.array(MarketplaceNoteSchema), v.description('The list of notes to add.')),
  }),
)

export type AddOrderNotesRequest = v.InferOutput<typeof AddOrderNotesRequestSchema>

export const AddOrderNotesResponseSchema = v.partial(
  v.object({ notes: v.array(MarketplaceNoteSchema) }),
)

export type AddOrderNotesResponse = v.InferOutput<typeof AddOrderNotesResponseSchema>

export const BillingInfoSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Account id.'),
      ),
    ),
    accountName: v.optional(v.pipe(v.string(), v.description('Account name.'))),
    billingId: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#billingInfo'),
      v.description('Resource type.'),
    ),
  }),
  v.description('The configuration data for an Ad Exchange billing info.'),
)

export type BillingInfo = v.InferOutput<typeof BillingInfoSchema>

export const BillingInfoListSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(
        v.array(BillingInfoSchema),
        v.description('A list of billing info relevant for your account.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#billingInfoList'),
      v.description('Resource type.'),
    ),
  }),
  v.description(
    'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
  ),
)

export type BillingInfoList = v.InferOutput<typeof BillingInfoListSchema>

export const BudgetSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.string(),
        v.description('The id of the account. This is required for get and update requests.'),
      ),
    ),
    billingId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
        ),
      ),
    ),
    budgetAmount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        ),
      ),
    ),
    currencyCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The currency code for the buyer. This cannot be altered here.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The unique id that describes this item.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#budget'),
      v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
    ),
  }),
  v.description('The configuration data for Ad Exchange RTB - Budget API.'),
)

export type Budget = v.InferOutput<typeof BudgetSchema>

export const SellerSchema = v.partial(
  v.object({
    accountId: v.pipe(
      v.string(),
      v.description(
        'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
      ),
    ),
    subAccountId: v.pipe(v.string(), v.description('Optional sub-account id for the seller.')),
  }),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const MarketplaceDealPartySchema = v.partial(
  v.object({
    buyer: v.pipe(
      BuyerSchema,
      v.description(
        'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal-party.',
      ),
    ),
    seller: v.pipe(
      SellerSchema,
      v.description(
        'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal party.',
      ),
    ),
  }),
)

export type MarketplaceDealParty = v.InferOutput<typeof MarketplaceDealPartySchema>

export const MarketplaceLabelSchema = v.partial(
  v.object({
    accountId: v.pipe(
      v.string(),
      v.description('The accountId of the party that created the label.'),
    ),
    createTimeMs: v.pipe(
      v.string(),
      v.description('The creation time (in ms since epoch) for the label.'),
    ),
    deprecatedMarketplaceDealParty: v.pipe(
      MarketplaceDealPartySchema,
      v.description('Information about the party that created the label.'),
    ),
    label: v.pipe(v.string(), v.description('The label to use.')),
  }),
)

export type MarketplaceLabel = v.InferOutput<typeof MarketplaceLabelSchema>

export const ProposalSchema = v.pipe(
  v.object({
    billedBuyer: v.optional(
      v.pipe(
        BuyerSchema,
        v.description('Reference to the buyer that will get billed for this proposal. (readonly)'),
      ),
    ),
    buyer: v.optional(
      v.pipe(
        BuyerSchema,
        v.description('Reference to the buyer on the proposal. (readonly, except on create)'),
      ),
    ),
    buyerContacts: v.optional(
      v.pipe(
        v.array(ContactInformationSchema),
        v.description('Optional contact information of the buyer. (seller-readonly)'),
      ),
    ),
    buyerPrivateData: v.optional(
      v.pipe(PrivateDataSchema, v.description('Private data for buyer. (hidden from seller).')),
    ),
    dbmAdvertiserIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('IDs of DBM advertisers permission to this proposal.'),
      ),
    ),
    hasBuyerSignedOff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        ),
      ),
    ),
    hasSellerSignedOff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        ),
      ),
    ),
    inventorySource: v.optional(
      v.pipe(
        v.string(),
        v.description('What exchange will provide this inventory (readonly, except on create).'),
      ),
    ),
    isRenegotiating: v.optional(
      v.pipe(v.boolean(), v.description('True if the proposal is being renegotiated (readonly).')),
    ),
    isSetupComplete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#proposal'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(MarketplaceLabelSchema),
        v.description('List of labels associated with the proposal. (readonly)'),
      ),
    ),
    lastUpdaterOrCommentorRole: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
        ),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name for the proposal (updatable)'))),
    negotiationId: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
      ),
    ),
    originatorRole: v.optional(
      v.pipe(
        v.string(),
        v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
      ),
    ),
    privateAuctionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional private auction id if this proposal is a private auction proposal.',
        ),
      ),
    ),
    proposalId: v.optional(
      v.pipe(v.string(), v.description('The unique id of the proposal. (readonly).')),
    ),
    proposalState: v.optional(
      v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
    ),
    revisionNumber: v.optional(
      v.pipe(v.string(), v.description('The revision number for the proposal (readonly).')),
    ),
    revisionTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description('The time (ms since epoch) when the proposal was last revised (readonly).'),
      ),
    ),
    seller: v.optional(
      v.pipe(
        SellerSchema,
        v.description('Reference to the seller on the proposal. (readonly, except on create)'),
      ),
    ),
    sellerContacts: v.optional(
      v.pipe(
        v.array(ContactInformationSchema),
        v.description('Optional contact information of the seller (buyer-readonly).'),
      ),
    ),
  }),
  v.description(
    'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  ),
)

export type Proposal = v.InferOutput<typeof ProposalSchema>

export const CreateOrdersRequestSchema = v.partial(
  v.object({
    proposals: v.pipe(v.array(ProposalSchema), v.description('The list of proposals to create.')),
    webPropertyCode: v.pipe(
      v.string(),
      v.description('Web property id of the seller creating these orders'),
    ),
  }),
)

export type CreateOrdersRequest = v.InferOutput<typeof CreateOrdersRequestSchema>

export const CreateOrdersResponseSchema = v.partial(
  v.object({
    proposals: v.pipe(
      v.array(ProposalSchema),
      v.description('The list of proposals successfully created.'),
    ),
  }),
)

export type CreateOrdersResponse = v.InferOutput<typeof CreateOrdersResponseSchema>

export const CreativeSchema = v.pipe(
  v.object({
    HTMLSnippet: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
        ),
      ),
    ),
    accountId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Account id.'),
      ),
    ),
    adChoicesDestinationUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The link to the Ad Preferences page. This is only supported for native ads.',
        ),
      ),
    ),
    adTechnologyProviders: v.optional(
      v.partial(
        v.object({
          detectedProviderIds: v.pipe(
            v.array(v.string()),
            v.description(
              'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
            ),
          ),
          hasUnidentifiedProvider: v.pipe(
            v.boolean(),
            v.description(
              'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
            ),
          ),
        }),
      ),
    ),
    advertiserId: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    advertiserName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
        ),
      ),
    ),
    agencyId: v.optional(v.pipe(v.string(), v.description('The agency id for this creative.'))),
    apiUploadTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
        ),
      ),
    ),
    attribute: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
        ),
      ),
    ),
    buyerCreativeId: v.optional(
      v.pipe(v.string(), v.description('A buyer-specific id identifying the creative in this ad.')),
    ),
    clickThroughUrl: v.optional(
      v.pipe(v.array(v.string()), v.description('The set of destination urls for the snippet.')),
    ),
    corrections: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              contexts: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      auctionType: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                        ),
                      ),
                      contextType: v.pipe(
                        v.string(),
                        v.description(
                          'The type of context (e.g., location, platform, auction type, SSL-ness).',
                        ),
                      ),
                      geoCriteriaId: v.pipe(
                        v.array(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                        v.description(
                          'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                        ),
                      ),
                      platform: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('All known serving contexts containing serving status information.'),
              ),
              details: v.pipe(
                v.array(v.string()),
                v.description('Additional details about the correction.'),
              ),
              reason: v.pipe(
                v.string(),
                v.description('The type of correction that was applied to the creative.'),
              ),
            }),
          ),
        ),
        v.description(
          'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    creativeStatusIdentityType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
        ),
      ),
    ),
    dealsStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
        ),
      ),
    ),
    detectedDomains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Detected domains for this creative. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    filteringReasons: v.optional(
      v.pipe(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description(
                'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
              ),
            ),
            reasons: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    filteringCount: v.pipe(
                      v.string(),
                      v.description(
                        'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                      ),
                    ),
                    filteringStatus: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        'The filtering status code as defined in  creative-status-codes.txt.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('The filtering reasons.'),
            ),
          }),
        ),
        v.description(
          'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Ad height.'),
      ),
    ),
    impressionTrackingUrl: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The set of urls to be called to record an impression.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#creative'),
      v.description('Resource type.'),
    ),
    languages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Detected languages for this creative. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    nativeAd: v.optional(
      v.pipe(
        v.partial(
          v.object({
            advertiser: v.string(),
            appIcon: v.pipe(
              v.partial(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  url: v.string(),
                  width: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              v.description('The app icon, for app download ads.'),
            ),
            body: v.pipe(v.string(), v.description('A long description of the ad.')),
            callToAction: v.pipe(
              v.string(),
              v.description('A label for the button that the user is supposed to click.'),
            ),
            clickLinkUrl: v.pipe(
              v.string(),
              v.description('The URL that the browser/SDK will load when the user clicks the ad.'),
            ),
            clickTrackingUrl: v.pipe(
              v.string(),
              v.description('The URL to use for click tracking.'),
            ),
            headline: v.pipe(v.string(), v.description('A short title for the ad.')),
            image: v.pipe(
              v.partial(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  url: v.string(),
                  width: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              v.description('A large image.'),
            ),
            impressionTrackingUrl: v.pipe(
              v.array(v.string()),
              v.description('The URLs are called when the impression is rendered.'),
            ),
            logo: v.pipe(
              v.partial(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  url: v.string(),
                  width: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              v.description('A smaller image, for the advertiser logo.'),
            ),
            price: v.pipe(
              v.string(),
              v.description('The price of the promoted app including the currency info.'),
            ),
            starRating: v.pipe(
              v.number(),
              v.description('The app rating in the app store. Must be in the range [0-5].'),
            ),
            videoURL: v.pipe(
              v.string(),
              v.description(
                'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
              ),
            ),
          }),
        ),
        v.description(
          'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
        ),
      ),
    ),
    openAuctionStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
        ),
      ),
    ),
    productCategories: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    restrictedCategories: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
        ),
      ),
    ),
    sensitiveCategories: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    servingRestrictions: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              contexts: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      auctionType: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                        ),
                      ),
                      contextType: v.pipe(
                        v.string(),
                        v.description(
                          'The type of context (e.g., location, platform, auction type, SSL-ness).',
                        ),
                      ),
                      geoCriteriaId: v.pipe(
                        v.array(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        ),
                        v.description(
                          'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                        ),
                      ),
                      platform: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('All known contexts/restrictions.'),
              ),
              disapprovalReasons: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      details: v.pipe(
                        v.array(v.string()),
                        v.description('Additional details about the reason for disapproval.'),
                      ),
                      reason: v.pipe(
                        v.string(),
                        v.description('The categorized reason for disapproval.'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
                ),
              ),
              reason: v.pipe(
                v.string(),
                v.description(
                  'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
        ),
      ),
    ),
    vendorType: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
        ),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The version for this creative. Read-only. This field should not be set in requests.',
        ),
      ),
    ),
    videoURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
        ),
      ),
    ),
    videoVastXML: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
        ),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Ad width.'),
      ),
    ),
  }),
  v.description('A creative and its classification data.'),
)

export type Creative = v.InferOutput<typeof CreativeSchema>

export const CreativeDealIdsSchema = v.pipe(
  v.object({
    dealStatuses: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              arcStatus: v.pipe(v.string(), v.description('ARC approval status.')),
              dealId: v.pipe(v.string(), v.description('External deal ID.')),
              webPropertyId: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Publisher ID.'),
              ),
            }),
          ),
        ),
        v.description('A list of external deal ids and ARC approval status.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#creativeDealIds'),
      v.description('Resource type.'),
    ),
  }),
  v.description('The external deal ids associated with a creative.'),
)

export type CreativeDealIds = v.InferOutput<typeof CreativeDealIdsSchema>

export const CreativesListSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(CreativeSchema), v.description('A list of creatives.'))),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#creativesList'),
      v.description('Resource type.'),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
        ),
      ),
    ),
  }),
  v.description(
    'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
  ),
)

export type CreativesList = v.InferOutput<typeof CreativesListSchema>

export const DeleteOrderDealsRequestSchema = v.partial(
  v.object({
    dealIds: v.pipe(
      v.array(v.string()),
      v.description('List of deals to delete for a given proposal'),
    ),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The last known proposal revision number.'),
    ),
    updateAction: v.pipe(
      v.string(),
      v.description('Indicates an optional action to take on the proposal'),
    ),
  }),
)

export type DeleteOrderDealsRequest = v.InferOutput<typeof DeleteOrderDealsRequestSchema>

export const DeleteOrderDealsResponseSchema = v.partial(
  v.object({
    deals: v.pipe(
      v.array(MarketplaceDealSchema),
      v.description('List of deals deleted (in the same proposal as passed in the request)'),
    ),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The updated revision number for the proposal.'),
    ),
  }),
)

export type DeleteOrderDealsResponse = v.InferOutput<typeof DeleteOrderDealsResponseSchema>

export const DimensionDimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the dimension.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
        ),
      ),
    }),
  ),
  v.description('Value of the dimension.'),
)

export type DimensionDimensionValue = v.InferOutput<typeof DimensionDimensionValueSchema>

export const DimensionSchema = v.pipe(
  v.partial(
    v.object({
      dimensionType: v.string(),
      dimensionValues: v.array(DimensionDimensionValueSchema),
    }),
  ),
  v.description(
    "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const EditAllOrderDealsRequestSchema = v.partial(
  v.object({
    deals: v.pipe(
      v.array(MarketplaceDealSchema),
      v.description(
        'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
      ),
    ),
    proposal: v.pipe(
      ProposalSchema,
      v.description(
        'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
      ),
    ),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The last known revision number for the proposal.'),
    ),
    updateAction: v.pipe(
      v.string(),
      v.description('Indicates an optional action to take on the proposal'),
    ),
  }),
)

export type EditAllOrderDealsRequest = v.InferOutput<typeof EditAllOrderDealsRequestSchema>

export const EditAllOrderDealsResponseSchema = v.partial(
  v.object({
    deals: v.pipe(
      v.array(MarketplaceDealSchema),
      v.description('List of all deals in the proposal after edit.'),
    ),
    orderRevisionNumber: v.pipe(
      v.string(),
      v.description('The latest revision number after the update has been applied.'),
    ),
  }),
)

export type EditAllOrderDealsResponse = v.InferOutput<typeof EditAllOrderDealsResponseSchema>

export const PublisherProvidedForecastSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(DimensionSchema),
        v.description('Publisher provided dimensions. E.g. geo, sizes etc...'),
      ),
      weeklyImpressions: v.pipe(
        v.string(),
        v.description('Publisher provided weekly impressions.'),
      ),
      weeklyUniques: v.pipe(v.string(), v.description('Publisher provided weekly uniques.')),
    }),
  ),
  v.description('This message carries publisher provided forecasting information.'),
)

export type PublisherProvidedForecast = v.InferOutput<typeof PublisherProvidedForecastSchema>

export const ProductSchema = v.pipe(
  v.object({
    billedBuyer: v.optional(
      v.pipe(
        BuyerSchema,
        v.description(
          'The billed buyer corresponding to the buyer that created the offer. (readonly, except on create)',
        ),
      ),
    ),
    buyer: v.optional(
      v.pipe(
        BuyerSchema,
        v.description(
          'The buyer that created the offer if this is a buyer initiated offer (readonly, except on create)',
        ),
      ),
    ),
    creationTimeMs: v.optional(
      v.pipe(v.string(), v.description('Creation time in ms. since epoch (readonly)')),
    ),
    creatorContacts: v.optional(
      v.pipe(
        v.array(ContactInformationSchema),
        v.description(
          'Optional contact information for the creator of this product. (buyer-readonly)',
        ),
      ),
    ),
    creatorRole: v.optional(
      v.pipe(
        v.string(),
        v.description('The role that created the offer. Set to BUYER for buyer initiated offers.'),
      ),
    ),
    deliveryControl: v.optional(
      v.pipe(
        DeliveryControlSchema,
        v.description(
          'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
        ),
      ),
    ),
    flightEndTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description('The proposed end time for the deal (ms since epoch) (buyer-readonly)'),
      ),
    ),
    flightStartTimeMs: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
        ),
      ),
    ),
    hasCreatorSignedOff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
        ),
      ),
    ),
    inventorySource: v.optional(
      v.pipe(
        v.string(),
        v.description('What exchange will provide this inventory (readonly, except on create).'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#product'),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(MarketplaceLabelSchema),
        v.description('Optional List of labels for the product (optional, buyer-readonly).'),
      ),
    ),
    lastUpdateTimeMs: v.optional(
      v.pipe(v.string(), v.description('Time of last update in ms. since epoch (readonly)')),
    ),
    legacyOfferId: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional legacy offer id if this offer is a preferred deal offer.'),
      ),
    ),
    marketplacePublisherProfileId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name for this product as set by the seller. (buyer-readonly)'),
      ),
    ),
    privateAuctionId: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional private auction id if this offer is a private auction offer.'),
      ),
    ),
    productId: v.optional(
      v.pipe(v.string(), v.description('The unique id for the product (readonly)')),
    ),
    publisherProfileId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
        ),
      ),
    ),
    publisherProvidedForecast: v.optional(
      v.pipe(
        PublisherProvidedForecastSchema,
        v.description('Publisher self-provided forecast information.'),
      ),
    ),
    revisionNumber: v.optional(
      v.pipe(v.string(), v.description('The revision number of the product. (readonly)')),
    ),
    seller: v.optional(
      v.pipe(
        SellerSchema,
        v.description(
          'Information about the seller that created this product (readonly, except on create)',
        ),
      ),
    ),
    sharedTargetings: v.optional(
      v.pipe(
        v.array(SharedTargetingSchema),
        v.description(
          'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
        ),
      ),
    ),
    state: v.optional(
      v.pipe(v.string(), v.description('The state of the product. (buyer-readonly)')),
    ),
    syndicationProduct: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The syndication product associated with the deal. (readonly, except on create)',
        ),
      ),
    ),
    terms: v.optional(
      v.pipe(DealTermsSchema, v.description('The negotiable terms of the deal (buyer-readonly)')),
    ),
    webPropertyCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
        ),
      ),
    ),
  }),
  v.description(
    'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  ),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const GetOffersResponseSchema = v.partial(
  v.object({
    products: v.pipe(v.array(ProductSchema), v.description('The returned list of products.')),
  }),
)

export type GetOffersResponse = v.InferOutput<typeof GetOffersResponseSchema>

export const GetOrderDealsResponseSchema = v.partial(
  v.object({
    deals: v.pipe(v.array(MarketplaceDealSchema), v.description('List of deals for the proposal')),
  }),
)

export type GetOrderDealsResponse = v.InferOutput<typeof GetOrderDealsResponseSchema>

export const GetOrderNotesResponseSchema = v.partial(
  v.object({
    notes: v.pipe(
      v.array(MarketplaceNoteSchema),
      v.description(
        'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
      ),
    ),
  }),
)

export type GetOrderNotesResponse = v.InferOutput<typeof GetOrderNotesResponseSchema>

export const GetOrdersResponseSchema = v.partial(
  v.object({
    proposals: v.pipe(v.array(ProposalSchema), v.description('The list of matching proposals.')),
  }),
)

export type GetOrdersResponse = v.InferOutput<typeof GetOrdersResponseSchema>

export const MobileApplicationSchema = v.partial(
  v.object({ appStore: v.string(), externalAppId: v.string() }),
)

export type MobileApplication = v.InferOutput<typeof MobileApplicationSchema>

export const PublisherProfileApiProtoSchema = v.object({
  audience: v.optional(
    v.pipe(v.string(), v.description('Publisher provided info on its audience.')),
  ),
  buyerPitchStatement: v.optional(
    v.pipe(v.string(), v.description('A pitch statement for the buyer')),
  ),
  directContact: v.optional(
    v.pipe(v.string(), v.description('Direct contact for the publisher profile.')),
  ),
  exchange: v.optional(
    v.pipe(
      v.string(),
      v.description('Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...'),
    ),
  ),
  forecastInventory: v.optional(v.string()),
  googlePlusLink: v.optional(
    v.pipe(v.string(), v.description("Link to publisher's Google+ page.")),
  ),
  isParent: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True, if this is the parent profile, which represents all domains owned by the publisher.',
      ),
    ),
  ),
  isPublished: v.optional(
    v.pipe(v.boolean(), v.description('True, if this profile is published. Deprecated for state.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adexchangebuyer#publisherProfileApiProto'),
    v.description(
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
    ),
  ),
  logoUrl: v.optional(v.pipe(v.string(), v.description('The url to the logo for the publisher.'))),
  mediaKitLink: v.optional(
    v.pipe(v.string(), v.description('The url for additional marketing and sales materials.')),
  ),
  name: v.optional(v.string()),
  overview: v.optional(v.pipe(v.string(), v.description('Publisher provided overview.'))),
  profileId: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
      ),
    ),
  ),
  programmaticContact: v.optional(
    v.pipe(v.string(), v.description('Programmatic contact for the publisher profile.')),
  ),
  publisherAppIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
      ),
    ),
  ),
  publisherApps: v.optional(
    v.pipe(
      v.array(MobileApplicationSchema),
      v.description(
        'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
      ),
    ),
  ),
  publisherDomains: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
      ),
    ),
  ),
  publisherProfileId: v.optional(
    v.pipe(v.string(), v.description('Unique Id for publisher profile.')),
  ),
  publisherProvidedForecast: v.optional(
    v.pipe(
      PublisherProvidedForecastSchema,
      v.description('Publisher provided forecasting information.'),
    ),
  ),
  rateCardInfoLink: v.optional(v.pipe(v.string(), v.description('Link to publisher rate card'))),
  samplePageLink: v.optional(v.pipe(v.string(), v.description('Link for a sample content page.'))),
  seller: v.optional(v.pipe(SellerSchema, v.description('Seller of the publisher profile.'))),
  state: v.optional(v.pipe(v.string(), v.description('State of the publisher profile.'))),
  topHeadlines: v.optional(
    v.pipe(v.array(v.string()), v.description('Publisher provided key metrics and rankings.')),
  ),
})

export type PublisherProfileApiProto = v.InferOutput<typeof PublisherProfileApiProtoSchema>

export const GetPublisherProfilesByAccountIdResponseSchema = v.partial(
  v.object({
    profiles: v.pipe(
      v.array(PublisherProfileApiProtoSchema),
      v.description('Profiles for the requested publisher'),
    ),
  }),
)

export type GetPublisherProfilesByAccountIdResponse = v.InferOutput<
  typeof GetPublisherProfilesByAccountIdResponseSchema
>

export const PerformanceReportSchema = v.pipe(
  v.object({
    bidRate: v.optional(
      v.pipe(v.number(), v.description('The number of bid responses with an ad.')),
    ),
    bidRequestRate: v.optional(
      v.pipe(v.number(), v.description('The number of bid requests sent to your bidder.')),
    ),
    calloutStatusRate: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
        ),
      ),
    ),
    cookieMatcherStatusRate: v.optional(
      v.pipe(v.array(v.any()), v.description('Average QPS for cookie matcher operations.')),
    ),
    creativeStatusRate: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
        ),
      ),
    ),
    filteredBidRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of bid responses that were filtered due to a policy violation or other errors.',
        ),
      ),
    ),
    hostedMatchStatusRate: v.optional(
      v.pipe(v.array(v.any()), v.description('Average QPS for hosted match operations.')),
    ),
    inventoryMatchRate: v.optional(
      v.pipe(
        v.number(),
        v.description('The number of potential queries based on your pretargeting settings.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#performanceReport'),
      v.description('Resource type.'),
    ),
    latency50thPercentile: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
        ),
      ),
    ),
    latency85thPercentile: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
        ),
      ),
    ),
    latency95thPercentile: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
        ),
      ),
    ),
    noQuotaInRegion: v.optional(
      v.pipe(v.number(), v.description('Rate of various quota account statuses per quota check.')),
    ),
    outOfQuota: v.optional(
      v.pipe(v.number(), v.description('Rate of various quota account statuses per quota check.')),
    ),
    pixelMatchRequests: v.optional(
      v.pipe(v.number(), v.description('Average QPS for pixel match requests from clients.')),
    ),
    pixelMatchResponses: v.optional(
      v.pipe(v.number(), v.description('Average QPS for pixel match responses from clients.')),
    ),
    quotaConfiguredLimit: v.optional(
      v.pipe(v.number(), v.description('The configured quota limits for this account.')),
    ),
    quotaThrottledLimit: v.optional(
      v.pipe(v.number(), v.description('The throttled quota limits for this account.')),
    ),
    region: v.optional(v.pipe(v.string(), v.description('The trading location of this data.'))),
    successfulRequestRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of properly formed bid responses received by our servers within the deadline.',
        ),
      ),
    ),
    timestamp: v.optional(
      v.pipe(
        v.string(),
        v.description('The unix timestamp of the starting time of this performance data.'),
      ),
    ),
    unsuccessfulRequestRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
        ),
      ),
    ),
  }),
  v.description('The configuration data for an Ad Exchange performance report list.'),
)

export type PerformanceReport = v.InferOutput<typeof PerformanceReportSchema>

export const PerformanceReportListSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'adexchangebuyer#performanceReportList'),
      v.description('Resource type.'),
    ),
    performanceReport: v.optional(
      v.pipe(
        v.array(PerformanceReportSchema),
        v.description('A list of performance reports relevant for the account.'),
      ),
    ),
  }),
  v.description('The configuration data for an Ad Exchange performance report list.'),
)

export type PerformanceReportList = v.InferOutput<typeof PerformanceReportListSchema>

export const PretargetingConfigSchema = v.object({
  billingId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
      ),
    ),
  ),
  configId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The config id; generated automatically. Leave this field blank for insert requests.',
      ),
    ),
  ),
  configName: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the config. Must be unique. Required for all requests.'),
    ),
  ),
  creativeType: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
      ),
    ),
  ),
  dimensions: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            height: v.pipe(v.string(), v.description('Height in pixels.')),
            width: v.pipe(v.string(), v.description('Width in pixels.')),
          }),
        ),
      ),
      v.description(
        'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
      ),
    ),
  ),
  excludedContentLabels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
      ),
    ),
  ),
  excludedGeoCriteriaIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Requests containing any of these geo criteria ids will not match.'),
    ),
  ),
  excludedPlacements: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            token: v.pipe(
              v.string(),
              v.description(
                'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
              ),
            ),
            type: v.pipe(v.string(), v.description('The type of the placement.')),
          }),
        ),
      ),
      v.description('Requests containing any of these placements will not match.'),
    ),
  ),
  excludedUserLists: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Requests containing any of these users list ids will not match.'),
    ),
  ),
  excludedVerticals: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
      ),
    ),
  ),
  geoCriteriaIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Requests containing any of these geo criteria ids will match.'),
    ),
  ),
  isActive: v.optional(
    v.pipe(v.boolean(), v.description('Whether this config is active. Required for all requests.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
    v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
  ),
  languages: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Request containing any of these language codes will match.'),
    ),
  ),
  maximumQps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
      ),
    ),
  ),
  minimumViewabilityDecile: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
      ),
    ),
  ),
  mobileCarriers: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
      ),
    ),
  ),
  mobileDevices: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
      ),
    ),
  ),
  mobileOperatingSystemVersions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
      ),
    ),
  ),
  placements: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            token: v.pipe(
              v.string(),
              v.description(
                'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
              ),
            ),
            type: v.pipe(v.string(), v.description('The type of the placement.')),
          }),
        ),
      ),
      v.description('Requests containing any of these placements will match.'),
    ),
  ),
  platforms: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
      ),
    ),
  ),
  supportedCreativeAttributes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
      ),
    ),
  ),
  userIdentifierDataRequired: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
      ),
    ),
  ),
  userLists: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Requests containing any of these user list ids will match.'),
    ),
  ),
  vendorTypes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
      ),
    ),
  ),
  verticals: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Requests containing any of these vertical ids will match.'),
    ),
  ),
  videoPlayerSizes: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            aspectRatio: v.pipe(
              v.string(),
              v.description(
                'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
              ),
            ),
            minHeight: v.pipe(
              v.string(),
              v.description(
                'The minimum player height in pixels. Leave this field blank to match any player height.',
              ),
            ),
            minWidth: v.pipe(
              v.string(),
              v.description(
                'The minimum player width in pixels. Leave this field blank to match any player width.',
              ),
            ),
          }),
        ),
      ),
      v.description('Video requests satisfying any of these player size constraints will match.'),
    ),
  ),
})

export type PretargetingConfig = v.InferOutput<typeof PretargetingConfigSchema>

export const PretargetingConfigListSchema = v.object({
  items: v.optional(
    v.pipe(v.array(PretargetingConfigSchema), v.description('A list of pretargeting configs')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adexchangebuyer#pretargetingConfigList'),
    v.description('Resource type.'),
  ),
})

export type PretargetingConfigList = v.InferOutput<typeof PretargetingConfigListSchema>

export const UpdatePrivateAuctionProposalRequestSchema = v.partial(
  v.object({
    externalDealId: v.pipe(
      v.string(),
      v.description('The externalDealId of the deal to be updated.'),
    ),
    note: v.pipe(MarketplaceNoteSchema, v.description('Optional note to be added.')),
    proposalRevisionNumber: v.pipe(
      v.string(),
      v.description('The current revision number of the proposal to be updated.'),
    ),
    updateAction: v.pipe(
      v.string(),
      v.description('The proposed action on the private auction proposal.'),
    ),
  }),
)

export type UpdatePrivateAuctionProposalRequest = v.InferOutput<
  typeof UpdatePrivateAuctionProposalRequestSchema
>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AccountsListSchema,
})

export const getAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AccountSchema,
})

export const putAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      confirmUnsafeAccountChange: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const patchAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      confirmUnsafeAccountChange: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const getBillinginfoHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: BillingInfoListSchema,
})

export const getBillinginfoAccountIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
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
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: BillingInfoSchema,
})

export const getBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), billingId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: BudgetSchema,
})

export const putBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), billingId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: BudgetSchema,
  response: BudgetSchema,
})

export const patchBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), billingId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: BudgetSchema,
  response: BudgetSchema,
})

export const getCreativesHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      accountId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      buyerCreativeId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      dealsStatusFilter: v.picklist([
        'approved',
        'conditionally_approved',
        'disapproved',
        'not_checked',
      ]),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      openAuctionStatusFilter: v.picklist([
        'approved',
        'conditionally_approved',
        'disapproved',
        'not_checked',
      ]),
      pageToken: v.string(),
    }),
  ),
  response: CreativesListSchema,
})

export const postCreativesHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getCreativesAccountIdBuyerCreativeIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    buyerCreativeId: v.string(),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: CreativeSchema,
})

export const postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    buyerCreativeId: v.string(),
    dealId: v.string(),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const getCreativesAccountIdBuyerCreativeIdListDealsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    buyerCreativeId: v.string(),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: CreativeDealIdsSchema,
})

export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    buyerCreativeId: v.string(),
    dealId: v.string(),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const getPerformancereportHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    accountId: v.string(),
    endDateTime: v.string(),
    startDateTime: v.string(),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: PerformanceReportListSchema,
})

export const getPretargetingconfigsAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: PretargetingConfigListSchema,
})

export const postPretargetingconfigsAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const getPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), configId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: PretargetingConfigSchema,
})

export const putPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), configId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const deletePretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), configId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const patchPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), configId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const postPrivateauctionPrivateAuctionIdUpdateproposalHandler = defineHandler({
  param: v.object({ privateAuctionId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: UpdatePrivateAuctionProposalRequestSchema,
})

export const getProductsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      pqlQuery: v.string(),
    }),
  ),
  response: GetOffersResponseSchema,
})

export const getProductsProductIdHandler = defineHandler({
  param: v.object({ productId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: ProductSchema,
})

export const postProposalsInsertHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: CreateOrdersRequestSchema,
  response: CreateOrdersResponseSchema,
})

export const getProposalsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      pqlQuery: v.string(),
    }),
  ),
  response: GetOrdersResponseSchema,
})

export const getProposalsProposalIdHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: ProposalSchema,
})

export const getProposalsProposalIdDealsHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      pqlQuery: v.string(),
    }),
  ),
  response: GetOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsDeleteHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: DeleteOrderDealsRequestSchema,
  response: DeleteOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsInsertHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AddOrderDealsRequestSchema,
  response: AddOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsUpdateHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: EditAllOrderDealsRequestSchema,
  response: EditAllOrderDealsResponseSchema,
})

export const getProposalsProposalIdNotesHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      pqlQuery: v.string(),
    }),
  ),
  response: GetOrderNotesResponseSchema,
})

export const postProposalsProposalIdNotesInsertHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AddOrderNotesRequestSchema,
  response: AddOrderNotesResponseSchema,
})

export const postProposalsProposalIdSetupcompleteHandler = defineHandler({
  param: v.object({ proposalId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const putProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: v.object({
    proposalId: v.string(),
    revisionNumber: v.string(),
    updateAction: v.picklist([
      'accept',
      'cancel',
      'propose',
      'proposeAndAccept',
      'unknownAction',
      'updateNonTerms',
    ]),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: ProposalSchema,
  response: ProposalSchema,
})

export const patchProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: v.object({
    proposalId: v.string(),
    revisionNumber: v.string(),
    updateAction: v.picklist([
      'accept',
      'cancel',
      'propose',
      'proposeAndAccept',
      'unknownAction',
      'updateNonTerms',
    ]),
  }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: ProposalSchema,
  response: ProposalSchema,
})

export const getPublisherAccountIdProfilesHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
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
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: GetPublisherProfilesByAccountIdResponseSchema,
})
