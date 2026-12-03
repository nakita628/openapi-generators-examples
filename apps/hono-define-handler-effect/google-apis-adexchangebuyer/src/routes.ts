import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  applyPretargetingToNonGuaranteedDeals: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
    }),
  ),
  bidderLocation: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        bidProtocol: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
          }),
        ),
        maximumQps: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The maximum queries per second the Ad Exchange will send.',
          }),
        ),
        region: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to which the Ad Exchange will send bid requests.',
          }),
        ),
      }),
    ).annotate({ description: 'Your bidder locations that have distinct URLs.' }),
  ),
  cookieMatchingNid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
    }),
  ),
  cookieMatchingUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The base URL used in cookie match requests.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Account id.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#account')),
  ).annotate({ description: 'Resource type.' }),
  maximumActiveCreatives: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
    }),
  ),
  maximumTotalQps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
    }),
  ),
  numberActiveCreatives: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of creatives that this account inserted or bid with in the last 30 days.',
    }),
  ),
}).annotate({ description: 'Configuration data for an Ad Exchange buyer account.' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({ description: 'A list of accounts.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#accountsList')),
  ).annotate({ description: 'Resource type.' }),
}).annotate({
  description:
    'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
})

export type AccountsList = Schema.Schema.Type<typeof AccountsListSchema>

export const PrivateDataSchema = Schema.Struct({
  referenceId: Schema.optionalKey(Schema.String),
  referencePayload: Schema.optionalKey(Schema.String),
})

export type PrivateData = Schema.Schema.Type<typeof PrivateDataSchema>

export const DealServingMetadataDealPauseStatusSchema = Schema.Struct({
  buyerPauseReason: Schema.optionalKey(Schema.String),
  firstPausedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the deal is paused, records which party paused the deal first.',
    }),
  ),
  hasBuyerPaused: Schema.optionalKey(Schema.Boolean),
  hasSellerPaused: Schema.optionalKey(Schema.Boolean),
  sellerPauseReason: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
})

export type DealServingMetadataDealPauseStatus = Schema.Schema.Type<
  typeof DealServingMetadataDealPauseStatusSchema
>

export const DealServingMetadataSchema = Schema.Struct({
  alcoholAdsAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
    }),
  ),
  dealPauseStatus: Schema.optionalKey(
    DealServingMetadataDealPauseStatusSchema.annotate({
      description:
        'Tracks which parties (if any) have paused a deal. (readonly, except via PauseResumeOrderDeals action)',
    }),
  ),
})

export type DealServingMetadata = Schema.Schema.Type<typeof DealServingMetadataSchema>

export const DeliveryControlFrequencyCapSchema = Schema.Struct({
  maxImpressions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numTimeUnits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timeUnitType: Schema.optionalKey(Schema.String),
})

export type DeliveryControlFrequencyCap = Schema.Schema.Type<
  typeof DeliveryControlFrequencyCapSchema
>

export const DeliveryControlSchema = Schema.Struct({
  creativeBlockingLevel: Schema.optionalKey(Schema.String),
  deliveryRateType: Schema.optionalKey(Schema.String),
  frequencyCaps: Schema.optionalKey(Schema.Array(DeliveryControlFrequencyCapSchema)),
})

export type DeliveryControl = Schema.Schema.Type<typeof DeliveryControlSchema>

export const ContactInformationSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the contact.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the contact.' })),
})

export type ContactInformation = Schema.Schema.Type<typeof ContactInformationSchema>

export const TargetingValueSizeSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The height of the creative.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The width of the creative.' }),
  ),
})

export type TargetingValueSize = Schema.Schema.Type<typeof TargetingValueSizeSchema>

export const TargetingValueCreativeSizeSchema = Schema.Struct({
  allowedFormats: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The formats allowed by the publisher.' }),
  ),
  companionSizes: Schema.optionalKey(
    Schema.Array(TargetingValueSizeSchema).annotate({
      description: 'For video size type, the list of companion sizes.',
    }),
  ),
  creativeSizeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Creative size type.' }),
  ),
  nativeTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The native template for native ad.' }),
  ),
  size: Schema.optionalKey(
    TargetingValueSizeSchema.annotate({
      description: 'For regular or video creative size type, specifies the size of the creative.',
    }),
  ),
  skippableAdType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The skippable ad type for video size.' }),
  ),
}).annotate({ description: 'Next Id: 7' })

export type TargetingValueCreativeSize = Schema.Schema.Type<typeof TargetingValueCreativeSizeSchema>

export const TargetingValueDayPartTargetingDayPartSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(Schema.String),
  endHour: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  endMinute: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startHour: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  startMinute: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TargetingValueDayPartTargetingDayPart = Schema.Schema.Type<
  typeof TargetingValueDayPartTargetingDayPartSchema
>

export const TargetingValueDayPartTargetingSchema = Schema.Struct({
  dayParts: Schema.optionalKey(Schema.Array(TargetingValueDayPartTargetingDayPartSchema)),
  timeZoneType: Schema.optionalKey(Schema.String),
})

export type TargetingValueDayPartTargeting = Schema.Schema.Type<
  typeof TargetingValueDayPartTargetingSchema
>

export const TargetingValueDemogAgeCriteriaSchema = Schema.Struct({
  demogAgeCriteriaIds: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TargetingValueDemogAgeCriteria = Schema.Schema.Type<
  typeof TargetingValueDemogAgeCriteriaSchema
>

export const TargetingValueDemogGenderCriteriaSchema = Schema.Struct({
  demogGenderCriteriaIds: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TargetingValueDemogGenderCriteria = Schema.Schema.Type<
  typeof TargetingValueDemogGenderCriteriaSchema
>

export const TargetingValueRequestPlatformTargetingSchema = Schema.Struct({
  requestPlatforms: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TargetingValueRequestPlatformTargeting = Schema.Schema.Type<
  typeof TargetingValueRequestPlatformTargetingSchema
>

export const TargetingValueSchema = Schema.Struct({
  creativeSizeValue: Schema.optionalKey(
    TargetingValueCreativeSizeSchema.annotate({
      description: 'The creative size value to exclude/include.',
    }),
  ),
  dayPartTargetingValue: Schema.optionalKey(
    TargetingValueDayPartTargetingSchema.annotate({
      description:
        'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING.',
    }),
  ),
  demogAgeCriteriaValue: Schema.optionalKey(TargetingValueDemogAgeCriteriaSchema),
  demogGenderCriteriaValue: Schema.optionalKey(TargetingValueDemogGenderCriteriaSchema),
  longValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The long value to exclude/include.' }),
  ),
  requestPlatformTargetingValue: Schema.optionalKey(TargetingValueRequestPlatformTargetingSchema),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string value to exclude/include.' }),
  ),
})

export type TargetingValue = Schema.Schema.Type<typeof TargetingValueSchema>

export const SharedTargetingSchema = Schema.Struct({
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
    Schema.String.annotate({ description: 'The key representing the shared targeting criterion.' }),
  ),
})

export type SharedTargeting = Schema.Schema.Type<typeof SharedTargetingSchema>

export const PriceSchema = Schema.Struct({
  amountMicros: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The price value in micros.' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code for the price.' }),
  ),
  expectedCpmMicros: Schema.optionalKey(
    Schema.Number.annotate({ description: 'In case of CPD deals, the expected CPM in micros.' }),
  ),
  pricingType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pricing type for the deal/product.' }),
  ),
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = Schema.Struct({
  currencyConversionTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
    }),
  ),
  dfpLineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
    }),
  ),
  originalContractedQuantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The original reservation price for the deal, if the currency code is different from the one used in negotiation.',
    }),
  ),
})

export type DealTermsGuaranteedFixedPriceTermsBillingInfo = Schema.Schema.Type<
  typeof DealTermsGuaranteedFixedPriceTermsBillingInfoSchema
>

export const BuyerSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Adx account id of the buyer.' }),
  ),
})

export type Buyer = Schema.Schema.Type<typeof BuyerSchema>

export const PricePerBuyerSchema = Schema.Struct({
  auctionTier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional access type for this buyer.' }),
  ),
  billedBuyer: Schema.optionalKey(
    BuyerSchema.annotate({ description: 'Reference to the buyer that will get billed.' }),
  ),
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
    }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'The specified price' })),
}).annotate({
  description:
    'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
})

export type PricePerBuyer = Schema.Schema.Type<typeof PricePerBuyerSchema>

export const DealTermsGuaranteedFixedPriceTermsSchema = Schema.Struct({
  billingInfo: Schema.optionalKey(
    DealTermsGuaranteedFixedPriceTermsBillingInfoSchema.annotate({
      description:
        'External billing info for this Deal. This field is relevant when external billing info such as price has a different currency code than DFP/AdX.',
    }),
  ),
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
      description:
        'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
    }),
  ),
  minimumDailyLooks: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
    }),
  ),
})

export type DealTermsGuaranteedFixedPriceTerms = Schema.Schema.Type<
  typeof DealTermsGuaranteedFixedPriceTermsSchema
>

export const DealTermsNonGuaranteedAuctionTermsSchema = Schema.Struct({
  autoOptimizePrivateAuction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
    }),
  ),
  reservePricePerBuyers: Schema.optionalKey(
    Schema.Array(PricePerBuyerSchema).annotate({
      description: 'Reserve price for the specified buyer.',
    }),
  ),
})

export type DealTermsNonGuaranteedAuctionTerms = Schema.Schema.Type<
  typeof DealTermsNonGuaranteedAuctionTermsSchema
>

export const DealTermsNonGuaranteedFixedPriceTermsSchema = Schema.Struct({
  fixedPrices: Schema.optionalKey(
    Schema.Array(PricePerBuyerSchema).annotate({
      description: 'Fixed price for the specified buyer.',
    }),
  ),
})

export type DealTermsNonGuaranteedFixedPriceTerms = Schema.Schema.Type<
  typeof DealTermsNonGuaranteedFixedPriceTermsSchema
>

export const DealTermsRubiconNonGuaranteedTermsSchema = Schema.Struct({
  priorityPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Optional price for Rubicon priority access in the auction.',
    }),
  ),
  standardPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Optional price for Rubicon standard access in the auction.',
    }),
  ),
})

export type DealTermsRubiconNonGuaranteedTerms = Schema.Schema.Type<
  typeof DealTermsRubiconNonGuaranteedTermsSchema
>

export const DealTermsSchema = Schema.Struct({
  brandingType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Visibility of the URL in bid requests.' }),
  ),
  crossListedExternalDealIdType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the proposed terms of the deal.' }),
  ),
  estimatedGrossSpend: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Non-binding estimate of the estimated gross spend for this deal Can be set by buyer or seller.',
    }),
  ),
  estimatedImpressionsPerDay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
    }),
  ),
  guaranteedFixedPriceTerms: Schema.optionalKey(
    DealTermsGuaranteedFixedPriceTermsSchema.annotate({
      description: 'The terms for guaranteed fixed price deals.',
    }),
  ),
  nonGuaranteedAuctionTerms: Schema.optionalKey(
    DealTermsNonGuaranteedAuctionTermsSchema.annotate({
      description: 'The terms for non-guaranteed auction deals.',
    }),
  ),
  nonGuaranteedFixedPriceTerms: Schema.optionalKey(
    DealTermsNonGuaranteedFixedPriceTermsSchema.annotate({
      description: 'The terms for non-guaranteed fixed price deals.',
    }),
  ),
  rubiconNonGuaranteedTerms: Schema.optionalKey(
    DealTermsRubiconNonGuaranteedTermsSchema.annotate({
      description: 'The terms for rubicon non-guaranteed deals.',
    }),
  ),
  sellerTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
    }),
  ),
})

export type DealTerms = Schema.Schema.Type<typeof DealTermsSchema>

export const MarketplaceDealSchema = Schema.Struct({
  buyerPrivateData: Schema.optionalKey(
    PrivateDataSchema.annotate({ description: 'Buyer private data (hidden from seller).' }),
  ),
  creationTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (ms since epoch) of the deal creation. (readonly)',
    }),
  ),
  creativePreApprovalPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the creative pre-approval policy (buyer-readonly)',
    }),
  ),
  creativeSafeFrameCompatibility: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies whether the creative is safeFrame compatible (buyer-readonly)',
    }),
  ),
  dealId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique deal-id for the deal (readonly).' }),
  ),
  dealServingMetadata: Schema.optionalKey(
    DealServingMetadataSchema.annotate({
      description:
        'Metadata about the serving status of this deal (readonly, writes via custom actions)',
    }),
  ),
  deliveryControl: Schema.optionalKey(
    DeliveryControlSchema.annotate({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
    }),
  ),
  externalDealId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
    }),
  ),
  flightEndTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
    }),
  ),
  flightStartTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
    }),
  ),
  inventoryDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the deal terms. (buyer-readonly)' }),
  ),
  isRfpTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
    }),
  ),
  isSetupComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#marketplaceDeal')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
  }),
  lastUpdateTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (ms since epoch) when the deal was last updated. (readonly)',
    }),
  ),
  makegoodRequestedReason: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the deal. (updatable)' }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product-id from which this deal was created. (readonly, except on create)',
    }),
  ),
  productRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revision number of the product that the deal was created from (readonly, except on create)',
    }),
  ),
  programmaticCreativeSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
    }),
  ),
  proposalId: Schema.optionalKey(Schema.String),
  sellerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Optional Seller contact information for the deal (buyer-readonly)',
    }),
  ),
  sharedTargetings: Schema.optionalKey(
    Schema.Array(SharedTargetingSchema).annotate({
      description:
        "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
    }),
  ),
  syndicationProduct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The syndication product associated with the deal. (readonly, except on create)',
    }),
  ),
  terms: Schema.optionalKey(
    DealTermsSchema.annotate({ description: 'The negotiable terms of the deal. (updatable)' }),
  ),
  webPropertyCode: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
})

export type MarketplaceDeal = Schema.Schema.Type<typeof MarketplaceDealSchema>

export const AddOrderDealsRequestSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({ description: 'The list of deals to add' }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last known proposal revision number.' }),
  ),
  updateAction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export type AddOrderDealsRequest = Schema.Schema.Type<typeof AddOrderDealsRequestSchema>

export const AddOrderDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({
      description: 'List of deals added (in the same proposal as passed in the request)',
    }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The updated revision number for the proposal.' }),
  ),
})

export type AddOrderDealsResponse = Schema.Schema.Type<typeof AddOrderDealsResponseSchema>

export const MarketplaceNoteSchema = Schema.Struct({
  creatorRole: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The role of the person (buyer/seller) creating the note. (readonly)',
    }),
  ),
  dealId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes can optionally be associated with a deal. (readonly, except on create)',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#marketplaceNote')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
  }),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The actual note to attach. (readonly, except on create)',
    }),
  ),
  noteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique id for the note. (readonly)' }),
  ),
  proposalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The proposalId that a note is attached to. (readonly)',
    }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
    }),
  ),
  timestampMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp (ms since epoch) that this note was created. (readonly)',
    }),
  ),
}).annotate({
  description:
    'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
})

export type MarketplaceNote = Schema.Schema.Type<typeof MarketplaceNoteSchema>

export const AddOrderNotesRequestSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.Array(MarketplaceNoteSchema).annotate({ description: 'The list of notes to add.' }),
  ),
})

export type AddOrderNotesRequest = Schema.Schema.Type<typeof AddOrderNotesRequestSchema>

export const AddOrderNotesResponseSchema = Schema.Struct({
  notes: Schema.optionalKey(Schema.Array(MarketplaceNoteSchema)),
})

export type AddOrderNotesResponse = Schema.Schema.Type<typeof AddOrderNotesResponseSchema>

export const BillingInfoSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Account id.' }),
  ),
  accountName: Schema.optionalKey(Schema.String.annotate({ description: 'Account name.' })),
  billingId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#billingInfo')),
  ).annotate({ description: 'Resource type.' }),
}).annotate({ description: 'The configuration data for an Ad Exchange billing info.' })

export type BillingInfo = Schema.Schema.Type<typeof BillingInfoSchema>

export const BillingInfoListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(BillingInfoSchema).annotate({
      description: 'A list of billing info relevant for your account.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#billingInfoList')),
  ).annotate({ description: 'Resource type.' }),
}).annotate({
  description:
    'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
})

export type BillingInfoList = Schema.Schema.Type<typeof BillingInfoListSchema>

export const BudgetSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the account. This is required for get and update requests.',
    }),
  ),
  billingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
    }),
  ),
  budgetAmount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code for the buyer. This cannot be altered here.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique id that describes this item.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#budget')),
  ).annotate({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' }),
}).annotate({ description: 'The configuration data for Ad Exchange RTB - Budget API.' })

export type Budget = Schema.Schema.Type<typeof BudgetSchema>

export const SellerSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
    }),
  ),
  subAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional sub-account id for the seller.' }),
  ),
})

export type Seller = Schema.Schema.Type<typeof SellerSchema>

export const MarketplaceDealPartySchema = Schema.Struct({
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal-party.',
    }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({
      description:
        'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal party.',
    }),
  ),
})

export type MarketplaceDealParty = Schema.Schema.Type<typeof MarketplaceDealPartySchema>

export const MarketplaceLabelSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The accountId of the party that created the label.' }),
  ),
  createTimeMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time (in ms since epoch) for the label.' }),
  ),
  deprecatedMarketplaceDealParty: Schema.optionalKey(
    MarketplaceDealPartySchema.annotate({
      description: 'Information about the party that created the label.',
    }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'The label to use.' })),
})

export type MarketplaceLabel = Schema.Schema.Type<typeof MarketplaceLabelSchema>

export const ProposalSchema = Schema.Struct({
  billedBuyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description: 'Reference to the buyer that will get billed for this proposal. (readonly)',
    }),
  ),
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description: 'Reference to the buyer on the proposal. (readonly, except on create)',
    }),
  ),
  buyerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Optional contact information of the buyer. (seller-readonly)',
    }),
  ),
  buyerPrivateData: Schema.optionalKey(
    PrivateDataSchema.annotate({ description: 'Private data for buyer. (hidden from seller).' }),
  ),
  dbmAdvertiserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of DBM advertisers permission to this proposal.',
    }),
  ),
  hasBuyerSignedOff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
    }),
  ),
  hasSellerSignedOff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
    }),
  ),
  inventorySource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What exchange will provide this inventory (readonly, except on create).',
    }),
  ),
  isRenegotiating: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the proposal is being renegotiated (readonly).',
    }),
  ),
  isSetupComplete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#proposal')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
  }),
  labels: Schema.optionalKey(
    Schema.Array(MarketplaceLabelSchema).annotate({
      description: 'List of labels associated with the proposal. (readonly)',
    }),
  ),
  lastUpdaterOrCommentorRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role of the last user that either updated the proposal or left a comment. (readonly)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name for the proposal (updatable)' }),
  ),
  negotiationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
    }),
  ),
  originatorRole: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
    }),
  ),
  privateAuctionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional private auction id if this proposal is a private auction proposal.',
    }),
  ),
  proposalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique id of the proposal. (readonly).' }),
  ),
  proposalState: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current state of the proposal. (readonly)' }),
  ),
  revisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revision number for the proposal (readonly).' }),
  ),
  revisionTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
    }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({
      description: 'Reference to the seller on the proposal. (readonly, except on create)',
    }),
  ),
  sellerContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Optional contact information of the seller (buyer-readonly).',
    }),
  ),
}).annotate({
  description:
    'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
})

export type Proposal = Schema.Schema.Type<typeof ProposalSchema>

export const CreateOrdersRequestSchema = Schema.Struct({
  proposals: Schema.optionalKey(
    Schema.Array(ProposalSchema).annotate({ description: 'The list of proposals to create.' }),
  ),
  webPropertyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web property id of the seller creating these orders' }),
  ),
})

export type CreateOrdersRequest = Schema.Schema.Type<typeof CreateOrdersRequestSchema>

export const CreateOrdersResponseSchema = Schema.Struct({
  proposals: Schema.optionalKey(
    Schema.Array(ProposalSchema).annotate({
      description: 'The list of proposals successfully created.',
    }),
  ),
})

export type CreateOrdersResponse = Schema.Schema.Type<typeof CreateOrdersResponseSchema>

export const CreativeSchema = Schema.Struct({
  HTMLSnippet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Account id.' }),
  ),
  adChoicesDestinationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link to the Ad Preferences page. This is only supported for native ads.',
    }),
  ),
  adTechnologyProviders: Schema.optionalKey(
    Schema.Struct({
      detectedProviderIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
        }),
      ),
      hasUnidentifiedProvider: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
        }),
      ),
    }),
  ),
  advertiserId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
    }),
  ),
  advertiserName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
    }),
  ),
  agencyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The agency id for this creative.' }),
  ),
  apiUploadTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
    }),
  ),
  attribute: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
    }),
  ),
  buyerCreativeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A buyer-specific id identifying the creative in this ad.',
    }),
  ),
  clickThroughUrl: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of destination urls for the snippet.',
    }),
  ),
  corrections: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contexts: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              auctionType: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                }),
              ),
              contextType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The type of context (e.g., location, platform, auction type, SSL-ness).',
                }),
              ),
              geoCriteriaId: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
                  description:
                    'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                }),
              ),
              platform: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                }),
              ),
            }),
          ).annotate({
            description: 'All known serving contexts containing serving status information.',
          }),
        ),
        details: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Additional details about the correction.',
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The type of correction that was applied to the creative.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
    }),
  ),
  creativeStatusIdentityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
    }),
  ),
  dealsStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
    }),
  ),
  detectedDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Detected domains for this creative. Read-only. This field should not be set in requests.',
    }),
  ),
  filteringReasons: Schema.optionalKey(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
        }),
      ),
      reasons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            filteringCount: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
              }),
            ),
            filteringStatus: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'The filtering status code as defined in  creative-status-codes.txt.',
              }),
            ),
          }),
        ).annotate({ description: 'The filtering reasons.' }),
      ),
    }).annotate({
      description:
        'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Ad height.' }),
  ),
  impressionTrackingUrl: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The set of urls to be called to record an impression.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#creative')),
  ).annotate({ description: 'Resource type.' }),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Detected languages for this creative. Read-only. This field should not be set in requests.',
    }),
  ),
  nativeAd: Schema.optionalKey(
    Schema.Struct({
      advertiser: Schema.optionalKey(Schema.String),
      appIcon: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          url: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }).annotate({ description: 'The app icon, for app download ads.' }),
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
      image: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          url: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }).annotate({ description: 'A large image.' }),
      ),
      impressionTrackingUrl: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The URLs are called when the impression is rendered.',
        }),
      ),
      logo: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          url: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }).annotate({ description: 'A smaller image, for the advertiser logo.' }),
      ),
      price: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The price of the promoted app including the currency info.',
        }),
      ),
      starRating: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The app rating in the app store. Must be in the range [0-5].',
        }),
      ),
      videoURL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
        }),
      ),
    }).annotate({
      description:
        'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
    }),
  ),
  openAuctionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
    }),
  ),
  productCategories: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
    }),
  ),
  restrictedCategories: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
    }),
  ),
  sensitiveCategories: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
    }),
  ),
  servingRestrictions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        contexts: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              auctionType: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                }),
              ),
              contextType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The type of context (e.g., location, platform, auction type, SSL-ness).',
                }),
              ),
              geoCriteriaId: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
                  description:
                    'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                }),
              ),
              platform: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                }),
              ),
            }),
          ).annotate({ description: 'All known contexts/restrictions.' }),
        ),
        disapprovalReasons: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              details: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Additional details about the reason for disapproval.',
                }),
              ),
              reason: Schema.optionalKey(
                Schema.String.annotate({ description: 'The categorized reason for disapproval.' }),
              ),
            }),
          ).annotate({
            description:
              'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
          }),
        ),
      }),
    ).annotate({
      description:
        'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
    }),
  ),
  vendorType: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The version for this creative. Read-only. This field should not be set in requests.',
    }),
  ),
  videoURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
    }),
  ),
  videoVastXML: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Ad width.' }),
  ),
}).annotate({ description: 'A creative and its classification data.' })

export type Creative = Schema.Schema.Type<typeof CreativeSchema>

export const CreativeDealIdsSchema = Schema.Struct({
  dealStatuses: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        arcStatus: Schema.optionalKey(
          Schema.String.annotate({ description: 'ARC approval status.' }),
        ),
        dealId: Schema.optionalKey(Schema.String.annotate({ description: 'External deal ID.' })),
        webPropertyId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({ description: 'Publisher ID.' }),
        ),
      }),
    ).annotate({ description: 'A list of external deal ids and ARC approval status.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#creativeDealIds')),
  ).annotate({ description: 'Resource type.' }),
}).annotate({ description: 'The external deal ids associated with a creative.' })

export type CreativeDealIds = Schema.Schema.Type<typeof CreativeDealIdsSchema>

export const CreativesListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CreativeSchema).annotate({ description: 'A list of creatives.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#creativesList')),
  ).annotate({ description: 'Resource type.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
}).annotate({
  description:
    'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
})

export type CreativesList = Schema.Schema.Type<typeof CreativesListSchema>

export const DeleteOrderDealsRequestSchema = Schema.Struct({
  dealIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of deals to delete for a given proposal',
    }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last known proposal revision number.' }),
  ),
  updateAction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export type DeleteOrderDealsRequest = Schema.Schema.Type<typeof DeleteOrderDealsRequestSchema>

export const DeleteOrderDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({
      description: 'List of deals deleted (in the same proposal as passed in the request)',
    }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The updated revision number for the proposal.' }),
  ),
})

export type DeleteOrderDealsResponse = Schema.Schema.Type<typeof DeleteOrderDealsResponseSchema>

export const DimensionDimensionValueSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the dimension.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
    }),
  ),
}).annotate({ description: 'Value of the dimension.' })

export type DimensionDimensionValue = Schema.Schema.Type<typeof DimensionDimensionValueSchema>

export const DimensionSchema = Schema.Struct({
  dimensionType: Schema.optionalKey(Schema.String),
  dimensionValues: Schema.optionalKey(Schema.Array(DimensionDimensionValueSchema)),
}).annotate({
  description:
    "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
})

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const EditAllOrderDealsRequestSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({
      description:
        'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
    }),
  ),
  proposal: Schema.optionalKey(
    ProposalSchema.annotate({
      description:
        'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
    }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last known revision number for the proposal.' }),
  ),
  updateAction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates an optional action to take on the proposal' }),
  ),
})

export type EditAllOrderDealsRequest = Schema.Schema.Type<typeof EditAllOrderDealsRequestSchema>

export const EditAllOrderDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({
      description: 'List of all deals in the proposal after edit.',
    }),
  ),
  orderRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The latest revision number after the update has been applied.',
    }),
  ),
})

export type EditAllOrderDealsResponse = Schema.Schema.Type<typeof EditAllOrderDealsResponseSchema>

export const PublisherProvidedForecastSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(DimensionSchema).annotate({
      description: 'Publisher provided dimensions. E.g. geo, sizes etc...',
    }),
  ),
  weeklyImpressions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher provided weekly impressions.' }),
  ),
  weeklyUniques: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher provided weekly uniques.' }),
  ),
}).annotate({ description: 'This message carries publisher provided forecasting information.' })

export type PublisherProvidedForecast = Schema.Schema.Type<typeof PublisherProvidedForecastSchema>

export const ProductSchema = Schema.Struct({
  billedBuyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        'The billed buyer corresponding to the buyer that created the offer. (readonly, except on create)',
    }),
  ),
  buyer: Schema.optionalKey(
    BuyerSchema.annotate({
      description:
        'The buyer that created the offer if this is a buyer initiated offer (readonly, except on create)',
    }),
  ),
  creationTimeMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time in ms. since epoch (readonly)' }),
  ),
  creatorContacts: Schema.optionalKey(
    Schema.Array(ContactInformationSchema).annotate({
      description: 'Optional contact information for the creator of this product. (buyer-readonly)',
    }),
  ),
  creatorRole: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The role that created the offer. Set to BUYER for buyer initiated offers.',
    }),
  ),
  deliveryControl: Schema.optionalKey(
    DeliveryControlSchema.annotate({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
    }),
  ),
  flightEndTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The proposed end time for the deal (ms since epoch) (buyer-readonly)',
    }),
  ),
  flightStartTimeMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
    }),
  ),
  hasCreatorSignedOff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
    }),
  ),
  inventorySource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What exchange will provide this inventory (readonly, except on create).',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#product')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
  }),
  labels: Schema.optionalKey(
    Schema.Array(MarketplaceLabelSchema).annotate({
      description: 'Optional List of labels for the product (optional, buyer-readonly).',
    }),
  ),
  lastUpdateTimeMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of last update in ms. since epoch (readonly)' }),
  ),
  legacyOfferId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional legacy offer id if this offer is a preferred deal offer.',
    }),
  ),
  marketplacePublisherProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name for this product as set by the seller. (buyer-readonly)',
    }),
  ),
  privateAuctionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional private auction id if this offer is a private auction offer.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique id for the product (readonly)' }),
  ),
  publisherProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
    }),
  ),
  publisherProvidedForecast: Schema.optionalKey(
    PublisherProvidedForecastSchema.annotate({
      description: 'Publisher self-provided forecast information.',
    }),
  ),
  revisionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revision number of the product. (readonly)' }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({
      description:
        'Information about the seller that created this product (readonly, except on create)',
    }),
  ),
  sharedTargetings: Schema.optionalKey(
    Schema.Array(SharedTargetingSchema).annotate({
      description:
        'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the product. (buyer-readonly)' }),
  ),
  syndicationProduct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The syndication product associated with the deal. (readonly, except on create)',
    }),
  ),
  terms: Schema.optionalKey(
    DealTermsSchema.annotate({ description: 'The negotiable terms of the deal (buyer-readonly)' }),
  ),
  webPropertyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
    }),
  ),
}).annotate({
  description:
    'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const GetOffersResponseSchema = Schema.Struct({
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({ description: 'The returned list of products.' }),
  ),
})

export type GetOffersResponse = Schema.Schema.Type<typeof GetOffersResponseSchema>

export const GetOrderDealsResponseSchema = Schema.Struct({
  deals: Schema.optionalKey(
    Schema.Array(MarketplaceDealSchema).annotate({ description: 'List of deals for the proposal' }),
  ),
})

export type GetOrderDealsResponse = Schema.Schema.Type<typeof GetOrderDealsResponseSchema>

export const GetOrderNotesResponseSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.Array(MarketplaceNoteSchema).annotate({
      description:
        'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
    }),
  ),
})

export type GetOrderNotesResponse = Schema.Schema.Type<typeof GetOrderNotesResponseSchema>

export const GetOrdersResponseSchema = Schema.Struct({
  proposals: Schema.optionalKey(
    Schema.Array(ProposalSchema).annotate({ description: 'The list of matching proposals.' }),
  ),
})

export type GetOrdersResponse = Schema.Schema.Type<typeof GetOrdersResponseSchema>

export const MobileApplicationSchema = Schema.Struct({
  appStore: Schema.optionalKey(Schema.String),
  externalAppId: Schema.optionalKey(Schema.String),
})

export type MobileApplication = Schema.Schema.Type<typeof MobileApplicationSchema>

export const PublisherProfileApiProtoSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher provided info on its audience.' }),
  ),
  buyerPitchStatement: Schema.optionalKey(
    Schema.String.annotate({ description: 'A pitch statement for the buyer' }),
  ),
  directContact: Schema.optionalKey(
    Schema.String.annotate({ description: 'Direct contact for the publisher profile.' }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...',
    }),
  ),
  forecastInventory: Schema.optionalKey(Schema.String),
  googlePlusLink: Schema.optionalKey(
    Schema.String.annotate({ description: "Link to publisher's Google+ page." }),
  ),
  isParent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True, if this is the parent profile, which represents all domains owned by the publisher.',
    }),
  ),
  isPublished: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True, if this profile is published. Deprecated for state.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#publisherProfileApiProto')),
  ).annotate({
    description:
      'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
  }),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to the logo for the publisher.' }),
  ),
  mediaKitLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url for additional marketing and sales materials.',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  overview: Schema.optionalKey(
    Schema.String.annotate({ description: 'Publisher provided overview.' }),
  ),
  profileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
    }),
  ),
  programmaticContact: Schema.optionalKey(
    Schema.String.annotate({ description: 'Programmatic contact for the publisher profile.' }),
  ),
  publisherAppIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
    }),
  ),
  publisherApps: Schema.optionalKey(
    Schema.Array(MobileApplicationSchema).annotate({
      description:
        'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    }),
  ),
  publisherDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
    }),
  ),
  publisherProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique Id for publisher profile.' }),
  ),
  publisherProvidedForecast: Schema.optionalKey(
    PublisherProvidedForecastSchema.annotate({
      description: 'Publisher provided forecasting information.',
    }),
  ),
  rateCardInfoLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to publisher rate card' }),
  ),
  samplePageLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for a sample content page.' }),
  ),
  seller: Schema.optionalKey(
    SellerSchema.annotate({ description: 'Seller of the publisher profile.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of the publisher profile.' }),
  ),
  topHeadlines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Publisher provided key metrics and rankings.',
    }),
  ),
})

export type PublisherProfileApiProto = Schema.Schema.Type<typeof PublisherProfileApiProtoSchema>

export const GetPublisherProfilesByAccountIdResponseSchema = Schema.Struct({
  profiles: Schema.optionalKey(
    Schema.Array(PublisherProfileApiProtoSchema).annotate({
      description: 'Profiles for the requested publisher',
    }),
  ),
})

export type GetPublisherProfilesByAccountIdResponse = Schema.Schema.Type<
  typeof GetPublisherProfilesByAccountIdResponseSchema
>

export const PerformanceReportSchema = Schema.Struct({
  bidRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of bid responses with an ad.' }),
  ),
  bidRequestRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of bid requests sent to your bidder.' }),
  ),
  calloutStatusRate: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
    }),
  ),
  cookieMatcherStatusRate: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Average QPS for cookie matcher operations.',
    }),
  ),
  creativeStatusRate: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
    }),
  ),
  filteredBidRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of bid responses that were filtered due to a policy violation or other errors.',
    }),
  ),
  hostedMatchStatusRate: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Average QPS for hosted match operations.',
    }),
  ),
  inventoryMatchRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of potential queries based on your pretargeting settings.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#performanceReport')),
  ).annotate({ description: 'Resource type.' }),
  latency50thPercentile: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
    }),
  ),
  latency85thPercentile: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
    }),
  ),
  latency95thPercentile: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
    }),
  ),
  noQuotaInRegion: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate of various quota account statuses per quota check.',
    }),
  ),
  outOfQuota: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate of various quota account statuses per quota check.',
    }),
  ),
  pixelMatchRequests: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average QPS for pixel match requests from clients.' }),
  ),
  pixelMatchResponses: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average QPS for pixel match responses from clients.' }),
  ),
  quotaConfiguredLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The configured quota limits for this account.' }),
  ),
  quotaThrottledLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The throttled quota limits for this account.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The trading location of this data.' }),
  ),
  successfulRequestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of properly formed bid responses received by our servers within the deadline.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unix timestamp of the starting time of this performance data.',
    }),
  ),
  unsuccessfulRequestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
    }),
  ),
}).annotate({ description: 'The configuration data for an Ad Exchange performance report list.' })

export type PerformanceReport = Schema.Schema.Type<typeof PerformanceReportSchema>

export const PerformanceReportListSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#performanceReportList')),
  ).annotate({ description: 'Resource type.' }),
  performanceReport: Schema.optionalKey(
    Schema.Array(PerformanceReportSchema).annotate({
      description: 'A list of performance reports relevant for the account.',
    }),
  ),
}).annotate({ description: 'The configuration data for an Ad Exchange performance report list.' })

export type PerformanceReportList = Schema.Schema.Type<typeof PerformanceReportListSchema>

export const PretargetingConfigSchema = Schema.Struct({
  billingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
    }),
  ),
  configId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The config id; generated automatically. Leave this field blank for insert requests.',
    }),
  ),
  configName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the config. Must be unique. Required for all requests.',
    }),
  ),
  creativeType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        height: Schema.optionalKey(Schema.String.annotate({ description: 'Height in pixels.' })),
        width: Schema.optionalKey(Schema.String.annotate({ description: 'Width in pixels.' })),
      }),
    ).annotate({
      description:
        'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
    }),
  ),
  excludedContentLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
    }),
  ),
  excludedGeoCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requests containing any of these geo criteria ids will not match.',
    }),
  ),
  excludedPlacements: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        token: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The type of the placement.' }),
        ),
      }),
    ).annotate({ description: 'Requests containing any of these placements will not match.' }),
  ),
  excludedUserLists: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requests containing any of these users list ids will not match.',
    }),
  ),
  excludedVerticals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
    }),
  ),
  geoCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requests containing any of these geo criteria ids will match.',
    }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this config is active. Required for all requests.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#pretargetingConfig')),
  ).annotate({
    description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
  }),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Request containing any of these language codes will match.',
    }),
  ),
  maximumQps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
    }),
  ),
  minimumViewabilityDecile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
    }),
  ),
  mobileCarriers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
    }),
  ),
  mobileDevices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
    }),
  ),
  mobileOperatingSystemVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
    }),
  ),
  placements: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        token: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The type of the placement.' }),
        ),
      }),
    ).annotate({ description: 'Requests containing any of these placements will match.' }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
    }),
  ),
  supportedCreativeAttributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
    }),
  ),
  userIdentifierDataRequired: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
    }),
  ),
  userLists: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requests containing any of these user list ids will match.',
    }),
  ),
  vendorTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
    }),
  ),
  verticals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requests containing any of these vertical ids will match.',
    }),
  ),
  videoPlayerSizes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        aspectRatio: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          }),
        ),
        minHeight: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The minimum player height in pixels. Leave this field blank to match any player height.',
          }),
        ),
        minWidth: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The minimum player width in pixels. Leave this field blank to match any player width.',
          }),
        ),
      }),
    ).annotate({
      description: 'Video requests satisfying any of these player size constraints will match.',
    }),
  ),
})

export type PretargetingConfig = Schema.Schema.Type<typeof PretargetingConfigSchema>

export const PretargetingConfigListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PretargetingConfigSchema).annotate({
      description: 'A list of pretargeting configs',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#pretargetingConfigList')),
  ).annotate({ description: 'Resource type.' }),
})

export type PretargetingConfigList = Schema.Schema.Type<typeof PretargetingConfigListSchema>

export const UpdatePrivateAuctionProposalRequestSchema = Schema.Struct({
  externalDealId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The externalDealId of the deal to be updated.' }),
  ),
  note: Schema.optionalKey(
    MarketplaceNoteSchema.annotate({ description: 'Optional note to be added.' }),
  ),
  proposalRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current revision number of the proposal to be updated.',
    }),
  ),
  updateAction: Schema.optionalKey(
    Schema.String.annotate({ description: 'The proposed action on the private auction proposal.' }),
  ),
})

export type UpdatePrivateAuctionProposalRequest = Schema.Schema.Type<
  typeof UpdatePrivateAuctionProposalRequestSchema
>

export const AltParamsSchema = Schema.Literal('json')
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
export const UserIpParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsListSchema),
})

export const getAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const putAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      confirmUnsafeAccountChange: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const patchAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      confirmUnsafeAccountChange: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getBillinginfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingInfoListSchema),
})

export const getBillinginfoAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BillingInfoSchema),
})

export const getBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, billingId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BudgetSchema),
})

export const putBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, billingId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BudgetSchema),
  response: Schema.toStandardSchemaV1(BudgetSchema),
})

export const patchBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, billingId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BudgetSchema),
  response: Schema.toStandardSchemaV1(BudgetSchema),
})

export const getCreativesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      buyerCreativeId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dealsStatusFilter: Schema.optionalKey(
        Schema.Literals(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
      ),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      openAuctionStatusFilter: Schema.optionalKey(
        Schema.Literals(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativesListSchema),
})

export const postCreativesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreativeSchema),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const getCreativesAccountIdBuyerCreativeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      buyerCreativeId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeSchema),
})

export const postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      buyerCreativeId: Schema.String,
      dealId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCreativesAccountIdBuyerCreativeIdListDealsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      buyerCreativeId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeDealIdsSchema),
})

export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      buyerCreativeId: Schema.String,
      dealId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPerformancereportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      accountId: Schema.String,
      endDateTime: Schema.String,
      startDateTime: Schema.String,
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PerformanceReportListSchema),
})

export const getPretargetingconfigsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PretargetingConfigListSchema),
})

export const postPretargetingconfigsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PretargetingConfigSchema),
  response: Schema.toStandardSchemaV1(PretargetingConfigSchema),
})

export const getPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, configId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PretargetingConfigSchema),
})

export const putPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, configId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PretargetingConfigSchema),
  response: Schema.toStandardSchemaV1(PretargetingConfigSchema),
})

export const deletePretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, configId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, configId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PretargetingConfigSchema),
  response: Schema.toStandardSchemaV1(PretargetingConfigSchema),
})

export const postPrivateauctionPrivateAuctionIdUpdateproposalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ privateAuctionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePrivateAuctionProposalRequestSchema),
})

export const getProductsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      pqlQuery: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOffersResponseSchema),
})

export const getProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ productId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const postProposalsInsertHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrdersRequestSchema),
  response: Schema.toStandardSchemaV1(CreateOrdersResponseSchema),
})

export const getProposalsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      pqlQuery: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOrdersResponseSchema),
})

export const getProposalsProposalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getProposalsProposalIdDealsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      pqlQuery: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOrderDealsResponseSchema),
})

export const postProposalsProposalIdDealsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteOrderDealsRequestSchema),
  response: Schema.toStandardSchemaV1(DeleteOrderDealsResponseSchema),
})

export const postProposalsProposalIdDealsInsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddOrderDealsRequestSchema),
  response: Schema.toStandardSchemaV1(AddOrderDealsResponseSchema),
})

export const postProposalsProposalIdDealsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditAllOrderDealsRequestSchema),
  response: Schema.toStandardSchemaV1(EditAllOrderDealsResponseSchema),
})

export const getProposalsProposalIdNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
      pqlQuery: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOrderNotesResponseSchema),
})

export const postProposalsProposalIdNotesInsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddOrderNotesRequestSchema),
  response: Schema.toStandardSchemaV1(AddOrderNotesResponseSchema),
})

export const postProposalsProposalIdSetupcompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ proposalId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      proposalId: Schema.String,
      revisionNumber: Schema.String,
      updateAction: Schema.Literals([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProposalSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const patchProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      proposalId: Schema.String,
      revisionNumber: Schema.String,
      updateAction: Schema.Literals([
        'accept',
        'cancel',
        'propose',
        'proposeAndAccept',
        'unknownAction',
        'updateNonTerms',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProposalSchema),
  response: Schema.toStandardSchemaV1(ProposalSchema),
})

export const getPublisherAccountIdProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      alt: Schema.optionalKey(Schema.Literal('json')),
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
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPublisherProfilesByAccountIdResponseSchema),
})
