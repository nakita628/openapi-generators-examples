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

export const AccountSchema = Type.Object(
  {
    applyPretargetingToNonGuaranteedDeals: Type.Optional(
      Type.Boolean({
        description:
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
      }),
    ),
    bidderLocation: Type.Optional(
      Type.Array(
        Type.Object({
          bidProtocol: Type.Optional(
            Type.String({
              description:
                'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            }),
          ),
          maximumQps: Type.Optional(
            Type.Integer({
              description: 'The maximum queries per second the Ad Exchange will send.',
            }),
          ),
          region: Type.Optional(
            Type.String({
              description:
                'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'The URL to which the Ad Exchange will send bid requests.',
            }),
          ),
        }),
        { description: 'Your bidder locations that have distinct URLs.' },
      ),
    ),
    cookieMatchingNid: Type.Optional(
      Type.String({
        description:
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
      }),
    ),
    cookieMatchingUrl: Type.Optional(
      Type.String({ description: 'The base URL used in cookie match requests.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Account id.' })),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#account' }),
    ),
    maximumActiveCreatives: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
      }),
    ),
    maximumTotalQps: Type.Optional(
      Type.Integer({
        description:
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
      }),
    ),
    numberActiveCreatives: Type.Optional(
      Type.Integer({
        description:
          'The number of creatives that this account inserted or bid with in the last 30 days.',
      }),
    ),
  },
  { ref: 'Account', description: 'Configuration data for an Ad Exchange buyer account.' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(AccountSchema, { description: 'A list of accounts.' })),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#accountsList' }),
    ),
  },
  {
    ref: 'AccountsList',
    description:
      'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
  },
)

export type AccountsList = Static<typeof AccountsListSchema>

export const PrivateDataSchema = Type.Object(
  { referenceId: Type.Optional(Type.String()), referencePayload: Type.Optional(Type.String()) },
  { ref: 'PrivateData' },
)

export type PrivateData = Static<typeof PrivateDataSchema>

export const DealServingMetadataDealPauseStatusSchema = Type.Object(
  {
    buyerPauseReason: Type.Optional(Type.String()),
    firstPausedBy: Type.Optional(
      Type.String({
        description: 'If the deal is paused, records which party paused the deal first.',
      }),
    ),
    hasBuyerPaused: Type.Optional(Type.Boolean()),
    hasSellerPaused: Type.Optional(Type.Boolean()),
    sellerPauseReason: Type.Optional(Type.String()),
  },
  {
    ref: 'DealServingMetadataDealPauseStatus',
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
  },
)

export type DealServingMetadataDealPauseStatus = Static<
  typeof DealServingMetadataDealPauseStatusSchema
>

export const DealServingMetadataSchema = Type.Object(
  {
    alcoholAdsAllowed: Type.Optional(
      Type.Boolean({
        description:
          'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
      }),
    ),
    dealPauseStatus: Type.Optional(DealServingMetadataDealPauseStatusSchema),
  },
  { ref: 'DealServingMetadata' },
)

export type DealServingMetadata = Static<typeof DealServingMetadataSchema>

export const DeliveryControlFrequencyCapSchema = Type.Object(
  {
    maxImpressions: Type.Optional(Type.Integer()),
    numTimeUnits: Type.Optional(Type.Integer()),
    timeUnitType: Type.Optional(Type.String()),
  },
  { ref: 'DeliveryControlFrequencyCap' },
)

export type DeliveryControlFrequencyCap = Static<typeof DeliveryControlFrequencyCapSchema>

export const DeliveryControlSchema = Type.Object(
  {
    creativeBlockingLevel: Type.Optional(Type.String()),
    deliveryRateType: Type.Optional(Type.String()),
    frequencyCaps: Type.Optional(Type.Array(DeliveryControlFrequencyCapSchema)),
  },
  { ref: 'DeliveryControl' },
)

export type DeliveryControl = Static<typeof DeliveryControlSchema>

export const ContactInformationSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Email address of the contact.' })),
    name: Type.Optional(Type.String({ description: 'The name of the contact.' })),
  },
  { ref: 'ContactInformation' },
)

export type ContactInformation = Static<typeof ContactInformationSchema>

export const TargetingValueSizeSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'The height of the creative.' })),
    width: Type.Optional(Type.Integer({ description: 'The width of the creative.' })),
  },
  { ref: 'TargetingValueSize' },
)

export type TargetingValueSize = Static<typeof TargetingValueSizeSchema>

export const TargetingValueCreativeSizeSchema = Type.Object(
  {
    allowedFormats: Type.Optional(
      Type.Array(Type.String(), { description: 'The formats allowed by the publisher.' }),
    ),
    companionSizes: Type.Optional(
      Type.Array(TargetingValueSizeSchema, {
        description: 'For video size type, the list of companion sizes.',
      }),
    ),
    creativeSizeType: Type.Optional(Type.String({ description: 'The Creative size type.' })),
    nativeTemplate: Type.Optional(
      Type.String({ description: 'The native template for native ad.' }),
    ),
    size: Type.Optional(TargetingValueSizeSchema),
    skippableAdType: Type.Optional(
      Type.String({ description: 'The skippable ad type for video size.' }),
    ),
  },
  { ref: 'TargetingValueCreativeSize', description: 'Next Id: 7' },
)

export type TargetingValueCreativeSize = Static<typeof TargetingValueCreativeSizeSchema>

export const TargetingValueDayPartTargetingDayPartSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(Type.String()),
    endHour: Type.Optional(Type.Integer()),
    endMinute: Type.Optional(Type.Integer()),
    startHour: Type.Optional(Type.Integer()),
    startMinute: Type.Optional(Type.Integer()),
  },
  { ref: 'TargetingValueDayPartTargetingDayPart' },
)

export type TargetingValueDayPartTargetingDayPart = Static<
  typeof TargetingValueDayPartTargetingDayPartSchema
>

export const TargetingValueDayPartTargetingSchema = Type.Object(
  {
    dayParts: Type.Optional(Type.Array(TargetingValueDayPartTargetingDayPartSchema)),
    timeZoneType: Type.Optional(Type.String()),
  },
  { ref: 'TargetingValueDayPartTargeting' },
)

export type TargetingValueDayPartTargeting = Static<typeof TargetingValueDayPartTargetingSchema>

export const TargetingValueDemogAgeCriteriaSchema = Type.Object(
  { demogAgeCriteriaIds: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TargetingValueDemogAgeCriteria' },
)

export type TargetingValueDemogAgeCriteria = Static<typeof TargetingValueDemogAgeCriteriaSchema>

export const TargetingValueDemogGenderCriteriaSchema = Type.Object(
  { demogGenderCriteriaIds: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TargetingValueDemogGenderCriteria' },
)

export type TargetingValueDemogGenderCriteria = Static<
  typeof TargetingValueDemogGenderCriteriaSchema
>

export const TargetingValueRequestPlatformTargetingSchema = Type.Object(
  { requestPlatforms: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TargetingValueRequestPlatformTargeting' },
)

export type TargetingValueRequestPlatformTargeting = Static<
  typeof TargetingValueRequestPlatformTargetingSchema
>

export const TargetingValueSchema = Type.Object(
  {
    creativeSizeValue: Type.Optional(TargetingValueCreativeSizeSchema),
    dayPartTargetingValue: Type.Optional(TargetingValueDayPartTargetingSchema),
    demogAgeCriteriaValue: Type.Optional(TargetingValueDemogAgeCriteriaSchema),
    demogGenderCriteriaValue: Type.Optional(TargetingValueDemogGenderCriteriaSchema),
    longValue: Type.Optional(Type.String({ description: 'The long value to exclude/include.' })),
    requestPlatformTargetingValue: Type.Optional(TargetingValueRequestPlatformTargetingSchema),
    stringValue: Type.Optional(
      Type.String({ description: 'The string value to exclude/include.' }),
    ),
  },
  { ref: 'TargetingValue' },
)

export type TargetingValue = Static<typeof TargetingValueSchema>

export const SharedTargetingSchema = Type.Object(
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
      Type.String({ description: 'The key representing the shared targeting criterion.' }),
    ),
  },
  { ref: 'SharedTargeting' },
)

export type SharedTargeting = Static<typeof SharedTargetingSchema>

export const PriceSchema = Type.Object(
  {
    amountMicros: Type.Optional(Type.Number({ description: 'The price value in micros.' })),
    currencyCode: Type.Optional(Type.String({ description: 'The currency code for the price.' })),
    expectedCpmMicros: Type.Optional(
      Type.Number({ description: 'In case of CPD deals, the expected CPM in micros.' }),
    ),
    pricingType: Type.Optional(
      Type.String({ description: 'The pricing type for the deal/product.' }),
    ),
  },
  { ref: 'Price' },
)

export type Price = Static<typeof PriceSchema>

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = Type.Object(
  {
    currencyConversionTimeMs: Type.Optional(
      Type.String({
        description:
          "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
      }),
    ),
    dfpLineItemId: Type.Optional(
      Type.String({
        description:
          'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
      }),
    ),
    originalContractedQuantity: Type.Optional(
      Type.String({
        description:
          'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
      }),
    ),
    price: Type.Optional(PriceSchema),
  },
  { ref: 'DealTermsGuaranteedFixedPriceTermsBillingInfo' },
)

export type DealTermsGuaranteedFixedPriceTermsBillingInfo = Static<
  typeof DealTermsGuaranteedFixedPriceTermsBillingInfoSchema
>

export const BuyerSchema = Type.Object(
  { accountId: Type.Optional(Type.String({ description: 'Adx account id of the buyer.' })) },
  { ref: 'Buyer' },
)

export type Buyer = Static<typeof BuyerSchema>

export const PricePerBuyerSchema = Type.Object(
  {
    auctionTier: Type.Optional(
      Type.String({ description: 'Optional access type for this buyer.' }),
    ),
    billedBuyer: Type.Optional(BuyerSchema),
    buyer: Type.Optional(BuyerSchema),
    price: Type.Optional(PriceSchema),
  },
  {
    ref: 'PricePerBuyer',
    description:
      'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
  },
)

export type PricePerBuyer = Static<typeof PricePerBuyerSchema>

export const DealTermsGuaranteedFixedPriceTermsSchema = Type.Object(
  {
    billingInfo: Type.Optional(DealTermsGuaranteedFixedPriceTermsBillingInfoSchema),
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
        description:
          'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
      }),
    ),
    minimumDailyLooks: Type.Optional(
      Type.String({
        description:
          'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
      }),
    ),
  },
  { ref: 'DealTermsGuaranteedFixedPriceTerms' },
)

export type DealTermsGuaranteedFixedPriceTerms = Static<
  typeof DealTermsGuaranteedFixedPriceTermsSchema
>

export const DealTermsNonGuaranteedAuctionTermsSchema = Type.Object(
  {
    autoOptimizePrivateAuction: Type.Optional(
      Type.Boolean({
        description:
          'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
      }),
    ),
    reservePricePerBuyers: Type.Optional(
      Type.Array(PricePerBuyerSchema, { description: 'Reserve price for the specified buyer.' }),
    ),
  },
  { ref: 'DealTermsNonGuaranteedAuctionTerms' },
)

export type DealTermsNonGuaranteedAuctionTerms = Static<
  typeof DealTermsNonGuaranteedAuctionTermsSchema
>

export const DealTermsNonGuaranteedFixedPriceTermsSchema = Type.Object(
  {
    fixedPrices: Type.Optional(
      Type.Array(PricePerBuyerSchema, { description: 'Fixed price for the specified buyer.' }),
    ),
  },
  { ref: 'DealTermsNonGuaranteedFixedPriceTerms' },
)

export type DealTermsNonGuaranteedFixedPriceTerms = Static<
  typeof DealTermsNonGuaranteedFixedPriceTermsSchema
>

export const DealTermsRubiconNonGuaranteedTermsSchema = Type.Object(
  { priorityPrice: Type.Optional(PriceSchema), standardPrice: Type.Optional(PriceSchema) },
  { ref: 'DealTermsRubiconNonGuaranteedTerms' },
)

export type DealTermsRubiconNonGuaranteedTerms = Static<
  typeof DealTermsRubiconNonGuaranteedTermsSchema
>

export const DealTermsSchema = Type.Object(
  {
    brandingType: Type.Optional(
      Type.String({ description: 'Visibility of the URL in bid requests.' }),
    ),
    crossListedExternalDealIdType: Type.Optional(
      Type.String({
        description:
          'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description for the proposed terms of the deal.' }),
    ),
    estimatedGrossSpend: Type.Optional(PriceSchema),
    estimatedImpressionsPerDay: Type.Optional(
      Type.String({
        description:
          'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
      }),
    ),
    guaranteedFixedPriceTerms: Type.Optional(DealTermsGuaranteedFixedPriceTermsSchema),
    nonGuaranteedAuctionTerms: Type.Optional(DealTermsNonGuaranteedAuctionTermsSchema),
    nonGuaranteedFixedPriceTerms: Type.Optional(DealTermsNonGuaranteedFixedPriceTermsSchema),
    rubiconNonGuaranteedTerms: Type.Optional(DealTermsRubiconNonGuaranteedTermsSchema),
    sellerTimeZone: Type.Optional(
      Type.String({
        description:
          'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
      }),
    ),
  },
  { ref: 'DealTerms' },
)

export type DealTerms = Static<typeof DealTermsSchema>

export const MarketplaceDealSchema = Type.Object(
  {
    buyerPrivateData: Type.Optional(PrivateDataSchema),
    creationTimeMs: Type.Optional(
      Type.String({ description: 'The time (ms since epoch) of the deal creation. (readonly)' }),
    ),
    creativePreApprovalPolicy: Type.Optional(
      Type.String({ description: 'Specifies the creative pre-approval policy (buyer-readonly)' }),
    ),
    creativeSafeFrameCompatibility: Type.Optional(
      Type.String({
        description: 'Specifies whether the creative is safeFrame compatible (buyer-readonly)',
      }),
    ),
    dealId: Type.Optional(
      Type.String({ description: 'A unique deal-id for the deal (readonly).' }),
    ),
    dealServingMetadata: Type.Optional(DealServingMetadataSchema),
    deliveryControl: Type.Optional(DeliveryControlSchema),
    externalDealId: Type.Optional(
      Type.String({
        description:
          'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
      }),
    ),
    flightEndTimeMs: Type.Optional(
      Type.String({
        description:
          'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      }),
    ),
    flightStartTimeMs: Type.Optional(
      Type.String({
        description:
          'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      }),
    ),
    inventoryDescription: Type.Optional(
      Type.String({ description: 'Description for the deal terms. (buyer-readonly)' }),
    ),
    isRfpTemplate: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
      }),
    ),
    isSetupComplete: Type.Optional(
      Type.Boolean({
        description:
          'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
        default: 'adexchangebuyer#marketplaceDeal',
      }),
    ),
    lastUpdateTimeMs: Type.Optional(
      Type.String({
        description: 'The time (ms since epoch) when the deal was last updated. (readonly)',
      }),
    ),
    makegoodRequestedReason: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'The name of the deal. (updatable)' })),
    productId: Type.Optional(
      Type.String({
        description:
          'The product-id from which this deal was created. (readonly, except on create)',
      }),
    ),
    productRevisionNumber: Type.Optional(
      Type.String({
        description:
          'The revision number of the product that the deal was created from (readonly, except on create)',
      }),
    ),
    programmaticCreativeSource: Type.Optional(
      Type.String({
        description:
          'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
      }),
    ),
    proposalId: Type.Optional(Type.String()),
    sellerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Optional Seller contact information for the deal (buyer-readonly)',
      }),
    ),
    sharedTargetings: Type.Optional(
      Type.Array(SharedTargetingSchema, {
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
      }),
    ),
    syndicationProduct: Type.Optional(
      Type.String({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      }),
    ),
    terms: Type.Optional(DealTermsSchema),
    webPropertyCode: Type.Optional(Type.String()),
  },
  {
    ref: 'MarketplaceDeal',
    description:
      'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  },
)

export type MarketplaceDeal = Static<typeof MarketplaceDealSchema>

export const AddOrderDealsRequestSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, { description: 'The list of deals to add' }),
    ),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The last known proposal revision number.' }),
    ),
    updateAction: Type.Optional(
      Type.String({ description: 'Indicates an optional action to take on the proposal' }),
    ),
  },
  { ref: 'AddOrderDealsRequest' },
)

export type AddOrderDealsRequest = Static<typeof AddOrderDealsRequestSchema>

export const AddOrderDealsResponseSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, {
        description: 'List of deals added (in the same proposal as passed in the request)',
      }),
    ),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The updated revision number for the proposal.' }),
    ),
  },
  { ref: 'AddOrderDealsResponse' },
)

export type AddOrderDealsResponse = Static<typeof AddOrderDealsResponseSchema>

export const MarketplaceNoteSchema = Type.Object(
  {
    creatorRole: Type.Optional(
      Type.String({
        description: 'The role of the person (buyer/seller) creating the note. (readonly)',
      }),
    ),
    dealId: Type.Optional(
      Type.String({
        description: 'Notes can optionally be associated with a deal. (readonly, except on create)',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
        default: 'adexchangebuyer#marketplaceNote',
      }),
    ),
    note: Type.Optional(
      Type.String({ description: 'The actual note to attach. (readonly, except on create)' }),
    ),
    noteId: Type.Optional(Type.String({ description: 'The unique id for the note. (readonly)' })),
    proposalId: Type.Optional(
      Type.String({ description: 'The proposalId that a note is attached to. (readonly)' }),
    ),
    proposalRevisionNumber: Type.Optional(
      Type.String({
        description:
          'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
      }),
    ),
    timestampMs: Type.Optional(
      Type.String({
        description: 'The timestamp (ms since epoch) that this note was created. (readonly)',
      }),
    ),
  },
  {
    ref: 'MarketplaceNote',
    description:
      'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
  },
)

export type MarketplaceNote = Static<typeof MarketplaceNoteSchema>

export const AddOrderNotesRequestSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.Array(MarketplaceNoteSchema, { description: 'The list of notes to add.' }),
    ),
  },
  { ref: 'AddOrderNotesRequest' },
)

export type AddOrderNotesRequest = Static<typeof AddOrderNotesRequestSchema>

export const AddOrderNotesResponseSchema = Type.Object(
  { notes: Type.Optional(Type.Array(MarketplaceNoteSchema)) },
  { ref: 'AddOrderNotesResponse' },
)

export type AddOrderNotesResponse = Static<typeof AddOrderNotesResponseSchema>

export const BillingInfoSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Integer({ description: 'Account id.' })),
    accountName: Type.Optional(Type.String({ description: 'Account name.' })),
    billingId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#billingInfo' }),
    ),
  },
  { ref: 'BillingInfo', description: 'The configuration data for an Ad Exchange billing info.' },
)

export type BillingInfo = Static<typeof BillingInfoSchema>

export const BillingInfoListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(BillingInfoSchema, {
        description: 'A list of billing info relevant for your account.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#billingInfoList' }),
    ),
  },
  {
    ref: 'BillingInfoList',
    description:
      'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
  },
)

export type BillingInfoList = Static<typeof BillingInfoListSchema>

export const BudgetSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'The id of the account. This is required for get and update requests.',
      }),
    ),
    billingId: Type.Optional(
      Type.String({
        description:
          'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
      }),
    ),
    budgetAmount: Type.Optional(
      Type.String({
        description:
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'The currency code for the buyer. This cannot be altered here.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique id that describes this item.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of the resource, i.e. "adexchangebuyer#budget".',
        default: 'adexchangebuyer#budget',
      }),
    ),
  },
  { ref: 'Budget', description: 'The configuration data for Ad Exchange RTB - Budget API.' },
)

export type Budget = Static<typeof BudgetSchema>

export const SellerSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
      }),
    ),
    subAccountId: Type.Optional(
      Type.String({ description: 'Optional sub-account id for the seller.' }),
    ),
  },
  { ref: 'Seller' },
)

export type Seller = Static<typeof SellerSchema>

export const MarketplaceDealPartySchema = Type.Object(
  { buyer: Type.Optional(BuyerSchema), seller: Type.Optional(SellerSchema) },
  { ref: 'MarketplaceDealParty' },
)

export type MarketplaceDealParty = Static<typeof MarketplaceDealPartySchema>

export const MarketplaceLabelSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The accountId of the party that created the label.' }),
    ),
    createTimeMs: Type.Optional(
      Type.String({ description: 'The creation time (in ms since epoch) for the label.' }),
    ),
    deprecatedMarketplaceDealParty: Type.Optional(MarketplaceDealPartySchema),
    label: Type.Optional(Type.String({ description: 'The label to use.' })),
  },
  { ref: 'MarketplaceLabel' },
)

export type MarketplaceLabel = Static<typeof MarketplaceLabelSchema>

export const ProposalSchema = Type.Object(
  {
    billedBuyer: Type.Optional(BuyerSchema),
    buyer: Type.Optional(BuyerSchema),
    buyerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Optional contact information of the buyer. (seller-readonly)',
      }),
    ),
    buyerPrivateData: Type.Optional(PrivateDataSchema),
    dbmAdvertiserIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of DBM advertisers permission to this proposal.',
      }),
    ),
    hasBuyerSignedOff: Type.Optional(
      Type.Boolean({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
      }),
    ),
    hasSellerSignedOff: Type.Optional(
      Type.Boolean({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
      }),
    ),
    inventorySource: Type.Optional(
      Type.String({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      }),
    ),
    isRenegotiating: Type.Optional(
      Type.Boolean({ description: 'True if the proposal is being renegotiated (readonly).' }),
    ),
    isSetupComplete: Type.Optional(
      Type.Boolean({
        description:
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        default: 'adexchangebuyer#proposal',
      }),
    ),
    labels: Type.Optional(
      Type.Array(MarketplaceLabelSchema, {
        description: 'List of labels associated with the proposal. (readonly)',
      }),
    ),
    lastUpdaterOrCommentorRole: Type.Optional(
      Type.String({
        description:
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name for the proposal (updatable)' })),
    negotiationId: Type.Optional(
      Type.String({
        description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
      }),
    ),
    originatorRole: Type.Optional(
      Type.String({
        description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
      }),
    ),
    privateAuctionId: Type.Optional(
      Type.String({
        description: 'Optional private auction id if this proposal is a private auction proposal.',
      }),
    ),
    proposalId: Type.Optional(
      Type.String({ description: 'The unique id of the proposal. (readonly).' }),
    ),
    proposalState: Type.Optional(
      Type.String({ description: 'The current state of the proposal. (readonly)' }),
    ),
    revisionNumber: Type.Optional(
      Type.String({ description: 'The revision number for the proposal (readonly).' }),
    ),
    revisionTimeMs: Type.Optional(
      Type.String({
        description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
      }),
    ),
    seller: Type.Optional(SellerSchema),
    sellerContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description: 'Optional contact information of the seller (buyer-readonly).',
      }),
    ),
  },
  {
    ref: 'Proposal',
    description:
      'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  },
)

export type Proposal = Static<typeof ProposalSchema>

export const CreateOrdersRequestSchema = Type.Object(
  {
    proposals: Type.Optional(
      Type.Array(ProposalSchema, { description: 'The list of proposals to create.' }),
    ),
    webPropertyCode: Type.Optional(
      Type.String({ description: 'Web property id of the seller creating these orders' }),
    ),
  },
  { ref: 'CreateOrdersRequest' },
)

export type CreateOrdersRequest = Static<typeof CreateOrdersRequestSchema>

export const CreateOrdersResponseSchema = Type.Object(
  {
    proposals: Type.Optional(
      Type.Array(ProposalSchema, { description: 'The list of proposals successfully created.' }),
    ),
  },
  { ref: 'CreateOrdersResponse' },
)

export type CreateOrdersResponse = Static<typeof CreateOrdersResponseSchema>

export const CreativeSchema = Type.Object(
  {
    HTMLSnippet: Type.Optional(
      Type.String({
        description:
          'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
      }),
    ),
    accountId: Type.Optional(Type.Integer({ description: 'Account id.' })),
    adChoicesDestinationUrl: Type.Optional(
      Type.String({
        description: 'The link to the Ad Preferences page. This is only supported for native ads.',
      }),
    ),
    adTechnologyProviders: Type.Optional(
      Type.Object({
        detectedProviderIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          }),
        ),
        hasUnidentifiedProvider: Type.Optional(
          Type.Boolean({
            description:
              'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          }),
        ),
      }),
    ),
    advertiserId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
      }),
    ),
    advertiserName: Type.Optional(
      Type.String({
        description:
          'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
      }),
    ),
    agencyId: Type.Optional(Type.String({ description: 'The agency id for this creative.' })),
    apiUploadTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
      }),
    ),
    attribute: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
      }),
    ),
    buyerCreativeId: Type.Optional(
      Type.String({ description: 'A buyer-specific id identifying the creative in this ad.' }),
    ),
    clickThroughUrl: Type.Optional(
      Type.Array(Type.String(), { description: 'The set of destination urls for the snippet.' }),
    ),
    corrections: Type.Optional(
      Type.Array(
        Type.Object({
          contexts: Type.Optional(
            Type.Array(
              Type.Object({
                auctionType: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                  }),
                ),
                contextType: Type.Optional(
                  Type.String({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  }),
                ),
                geoCriteriaId: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                  }),
                ),
                platform: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                  }),
                ),
              }),
              { description: 'All known serving contexts containing serving status information.' },
            ),
          ),
          details: Type.Optional(
            Type.Array(Type.String(), { description: 'Additional details about the correction.' }),
          ),
          reason: Type.Optional(
            Type.String({
              description: 'The type of correction that was applied to the creative.',
            }),
          ),
        }),
        {
          description:
            'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
        },
      ),
    ),
    creativeStatusIdentityType: Type.Optional(
      Type.String({
        description:
          'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
      }),
    ),
    dealsStatus: Type.Optional(
      Type.String({
        description:
          'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
      }),
    ),
    detectedDomains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Detected domains for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    filteringReasons: Type.Optional(
      Type.Object(
        {
          date: Type.Optional(
            Type.String({
              description:
                'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
            }),
          ),
          reasons: Type.Optional(
            Type.Array(
              Type.Object({
                filteringCount: Type.Optional(
                  Type.String({
                    description:
                      'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                  }),
                ),
                filteringStatus: Type.Optional(
                  Type.Integer({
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
    height: Type.Optional(Type.Integer({ description: 'Ad height.' })),
    impressionTrackingUrl: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The set of urls to be called to record an impression.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#creative' }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Detected languages for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    nativeAd: Type.Optional(
      Type.Object(
        {
          advertiser: Type.Optional(Type.String()),
          appIcon: Type.Optional(
            Type.Object(
              {
                height: Type.Optional(Type.Integer()),
                url: Type.Optional(Type.String()),
                width: Type.Optional(Type.Integer()),
              },
              { description: 'The app icon, for app download ads.' },
            ),
          ),
          body: Type.Optional(Type.String({ description: 'A long description of the ad.' })),
          callToAction: Type.Optional(
            Type.String({
              description: 'A label for the button that the user is supposed to click.',
            }),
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
          image: Type.Optional(
            Type.Object(
              {
                height: Type.Optional(Type.Integer()),
                url: Type.Optional(Type.String()),
                width: Type.Optional(Type.Integer()),
              },
              { description: 'A large image.' },
            ),
          ),
          impressionTrackingUrl: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The URLs are called when the impression is rendered.',
            }),
          ),
          logo: Type.Optional(
            Type.Object(
              {
                height: Type.Optional(Type.Integer()),
                url: Type.Optional(Type.String()),
                width: Type.Optional(Type.Integer()),
              },
              { description: 'A smaller image, for the advertiser logo.' },
            ),
          ),
          price: Type.Optional(
            Type.String({
              description: 'The price of the promoted app including the currency info.',
            }),
          ),
          starRating: Type.Optional(
            Type.Number({
              description: 'The app rating in the app store. Must be in the range [0-5].',
            }),
          ),
          videoURL: Type.Optional(
            Type.String({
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
    openAuctionStatus: Type.Optional(
      Type.String({
        description:
          'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
      }),
    ),
    productCategories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
      }),
    ),
    restrictedCategories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
      }),
    ),
    sensitiveCategories: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
      }),
    ),
    servingRestrictions: Type.Optional(
      Type.Array(
        Type.Object({
          contexts: Type.Optional(
            Type.Array(
              Type.Object({
                auctionType: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                  }),
                ),
                contextType: Type.Optional(
                  Type.String({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  }),
                ),
                geoCriteriaId: Type.Optional(
                  Type.Array(Type.Integer(), {
                    description:
                      'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                  }),
                ),
                platform: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                  }),
                ),
              }),
              { description: 'All known contexts/restrictions.' },
            ),
          ),
          disapprovalReasons: Type.Optional(
            Type.Array(
              Type.Object({
                details: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Additional details about the reason for disapproval.',
                  }),
                ),
                reason: Type.Optional(
                  Type.String({ description: 'The categorized reason for disapproval.' }),
                ),
              }),
              {
                description:
                  'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
              },
            ),
          ),
          reason: Type.Optional(
            Type.String({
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
    vendorType: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'The version for this creative. Read-only. This field should not be set in requests.',
      }),
    ),
    videoURL: Type.Optional(
      Type.String({
        description:
          'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
      }),
    ),
    videoVastXML: Type.Optional(
      Type.String({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Ad width.' })),
  },
  { ref: 'Creative', description: 'A creative and its classification data.' },
)

export type Creative = Static<typeof CreativeSchema>

export const CreativeDealIdsSchema = Type.Object(
  {
    dealStatuses: Type.Optional(
      Type.Array(
        Type.Object({
          arcStatus: Type.Optional(Type.String({ description: 'ARC approval status.' })),
          dealId: Type.Optional(Type.String({ description: 'External deal ID.' })),
          webPropertyId: Type.Optional(Type.Integer({ description: 'Publisher ID.' })),
        }),
        { description: 'A list of external deal ids and ARC approval status.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#creativeDealIds' }),
    ),
  },
  { ref: 'CreativeDealIds', description: 'The external deal ids associated with a creative.' },
)

export type CreativeDealIds = Static<typeof CreativeDealIdsSchema>

export const CreativesListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(CreativeSchema, { description: 'A list of creatives.' })),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#creativesList' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  {
    ref: 'CreativesList',
    description:
      'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
  },
)

export type CreativesList = Static<typeof CreativesListSchema>

export const DeleteOrderDealsRequestSchema = Type.Object(
  {
    dealIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of deals to delete for a given proposal' }),
    ),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The last known proposal revision number.' }),
    ),
    updateAction: Type.Optional(
      Type.String({ description: 'Indicates an optional action to take on the proposal' }),
    ),
  },
  { ref: 'DeleteOrderDealsRequest' },
)

export type DeleteOrderDealsRequest = Static<typeof DeleteOrderDealsRequestSchema>

export const DeleteOrderDealsResponseSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, {
        description: 'List of deals deleted (in the same proposal as passed in the request)',
      }),
    ),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The updated revision number for the proposal.' }),
    ),
  },
  { ref: 'DeleteOrderDealsResponse' },
)

export type DeleteOrderDealsResponse = Static<typeof DeleteOrderDealsResponseSchema>

export const DimensionDimensionValueSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the dimension.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
      }),
    ),
    percentage: Type.Optional(
      Type.Integer({
        description:
          "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
      }),
    ),
  },
  { ref: 'DimensionDimensionValue', description: 'Value of the dimension.' },
)

export type DimensionDimensionValue = Static<typeof DimensionDimensionValueSchema>

export const DimensionSchema = Type.Object(
  {
    dimensionType: Type.Optional(Type.String()),
    dimensionValues: Type.Optional(Type.Array(DimensionDimensionValueSchema)),
  },
  {
    ref: 'Dimension',
    description:
      "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const EditAllOrderDealsRequestSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, {
        description:
          'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
      }),
    ),
    proposal: Type.Optional(ProposalSchema),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The last known revision number for the proposal.' }),
    ),
    updateAction: Type.Optional(
      Type.String({ description: 'Indicates an optional action to take on the proposal' }),
    ),
  },
  { ref: 'EditAllOrderDealsRequest' },
)

export type EditAllOrderDealsRequest = Static<typeof EditAllOrderDealsRequestSchema>

export const EditAllOrderDealsResponseSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, {
        description: 'List of all deals in the proposal after edit.',
      }),
    ),
    orderRevisionNumber: Type.Optional(
      Type.String({ description: 'The latest revision number after the update has been applied.' }),
    ),
  },
  { ref: 'EditAllOrderDealsResponse' },
)

export type EditAllOrderDealsResponse = Static<typeof EditAllOrderDealsResponseSchema>

export const PublisherProvidedForecastSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(DimensionSchema, {
        description: 'Publisher provided dimensions. E.g. geo, sizes etc...',
      }),
    ),
    weeklyImpressions: Type.Optional(
      Type.String({ description: 'Publisher provided weekly impressions.' }),
    ),
    weeklyUniques: Type.Optional(
      Type.String({ description: 'Publisher provided weekly uniques.' }),
    ),
  },
  {
    ref: 'PublisherProvidedForecast',
    description: 'This message carries publisher provided forecasting information.',
  },
)

export type PublisherProvidedForecast = Static<typeof PublisherProvidedForecastSchema>

export const ProductSchema = Type.Object(
  {
    billedBuyer: Type.Optional(BuyerSchema),
    buyer: Type.Optional(BuyerSchema),
    creationTimeMs: Type.Optional(
      Type.String({ description: 'Creation time in ms. since epoch (readonly)' }),
    ),
    creatorContacts: Type.Optional(
      Type.Array(ContactInformationSchema, {
        description:
          'Optional contact information for the creator of this product. (buyer-readonly)',
      }),
    ),
    creatorRole: Type.Optional(
      Type.String({
        description: 'The role that created the offer. Set to BUYER for buyer initiated offers.',
      }),
    ),
    deliveryControl: Type.Optional(DeliveryControlSchema),
    flightEndTimeMs: Type.Optional(
      Type.String({
        description: 'The proposed end time for the deal (ms since epoch) (buyer-readonly)',
      }),
    ),
    flightStartTimeMs: Type.Optional(
      Type.String({
        description:
          'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
      }),
    ),
    hasCreatorSignedOff: Type.Optional(
      Type.Boolean({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      }),
    ),
    inventorySource: Type.Optional(
      Type.String({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
        default: 'adexchangebuyer#product',
      }),
    ),
    labels: Type.Optional(
      Type.Array(MarketplaceLabelSchema, {
        description: 'Optional List of labels for the product (optional, buyer-readonly).',
      }),
    ),
    lastUpdateTimeMs: Type.Optional(
      Type.String({ description: 'Time of last update in ms. since epoch (readonly)' }),
    ),
    legacyOfferId: Type.Optional(
      Type.String({
        description: 'Optional legacy offer id if this offer is a preferred deal offer.',
      }),
    ),
    marketplacePublisherProfileId: Type.Optional(
      Type.String({
        description:
          'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name for this product as set by the seller. (buyer-readonly)',
      }),
    ),
    privateAuctionId: Type.Optional(
      Type.String({
        description: 'Optional private auction id if this offer is a private auction offer.',
      }),
    ),
    productId: Type.Optional(
      Type.String({ description: 'The unique id for the product (readonly)' }),
    ),
    publisherProfileId: Type.Optional(
      Type.String({
        description:
          'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
      }),
    ),
    publisherProvidedForecast: Type.Optional(PublisherProvidedForecastSchema),
    revisionNumber: Type.Optional(
      Type.String({ description: 'The revision number of the product. (readonly)' }),
    ),
    seller: Type.Optional(SellerSchema),
    sharedTargetings: Type.Optional(
      Type.Array(SharedTargetingSchema, {
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
      }),
    ),
    state: Type.Optional(
      Type.String({ description: 'The state of the product. (buyer-readonly)' }),
    ),
    syndicationProduct: Type.Optional(
      Type.String({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      }),
    ),
    terms: Type.Optional(DealTermsSchema),
    webPropertyCode: Type.Optional(
      Type.String({
        description:
          'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
      }),
    ),
  },
  {
    ref: 'Product',
    description:
      'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  },
)

export type Product = Static<typeof ProductSchema>

export const GetOffersResponseSchema = Type.Object(
  {
    products: Type.Optional(
      Type.Array(ProductSchema, { description: 'The returned list of products.' }),
    ),
  },
  { ref: 'GetOffersResponse' },
)

export type GetOffersResponse = Static<typeof GetOffersResponseSchema>

export const GetOrderDealsResponseSchema = Type.Object(
  {
    deals: Type.Optional(
      Type.Array(MarketplaceDealSchema, { description: 'List of deals for the proposal' }),
    ),
  },
  { ref: 'GetOrderDealsResponse' },
)

export type GetOrderDealsResponse = Static<typeof GetOrderDealsResponseSchema>

export const GetOrderNotesResponseSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.Array(MarketplaceNoteSchema, {
        description:
          'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
      }),
    ),
  },
  { ref: 'GetOrderNotesResponse' },
)

export type GetOrderNotesResponse = Static<typeof GetOrderNotesResponseSchema>

export const GetOrdersResponseSchema = Type.Object(
  {
    proposals: Type.Optional(
      Type.Array(ProposalSchema, { description: 'The list of matching proposals.' }),
    ),
  },
  { ref: 'GetOrdersResponse' },
)

export type GetOrdersResponse = Static<typeof GetOrdersResponseSchema>

export const MobileApplicationSchema = Type.Object(
  { appStore: Type.Optional(Type.String()), externalAppId: Type.Optional(Type.String()) },
  { ref: 'MobileApplication' },
)

export type MobileApplication = Static<typeof MobileApplicationSchema>

export const PublisherProfileApiProtoSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({ description: 'Publisher provided info on its audience.' }),
    ),
    buyerPitchStatement: Type.Optional(
      Type.String({ description: 'A pitch statement for the buyer' }),
    ),
    directContact: Type.Optional(
      Type.String({ description: 'Direct contact for the publisher profile.' }),
    ),
    exchange: Type.Optional(
      Type.String({
        description: 'Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...',
      }),
    ),
    forecastInventory: Type.Optional(Type.String()),
    googlePlusLink: Type.Optional(
      Type.String({ description: "Link to publisher's Google+ page." }),
    ),
    isParent: Type.Optional(
      Type.Boolean({
        description:
          'True, if this is the parent profile, which represents all domains owned by the publisher.',
      }),
    ),
    isPublished: Type.Optional(
      Type.Boolean({ description: 'True, if this profile is published. Deprecated for state.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
        default: 'adexchangebuyer#publisherProfileApiProto',
      }),
    ),
    logoUrl: Type.Optional(Type.String({ description: 'The url to the logo for the publisher.' })),
    mediaKitLink: Type.Optional(
      Type.String({ description: 'The url for additional marketing and sales materials.' }),
    ),
    name: Type.Optional(Type.String()),
    overview: Type.Optional(Type.String({ description: 'Publisher provided overview.' })),
    profileId: Type.Optional(
      Type.Integer({
        description:
          'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
      }),
    ),
    programmaticContact: Type.Optional(
      Type.String({ description: 'Programmatic contact for the publisher profile.' }),
    ),
    publisherAppIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
      }),
    ),
    publisherApps: Type.Optional(
      Type.Array(MobileApplicationSchema, {
        description:
          'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
      }),
    ),
    publisherDomains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
      }),
    ),
    publisherProfileId: Type.Optional(
      Type.String({ description: 'Unique Id for publisher profile.' }),
    ),
    publisherProvidedForecast: Type.Optional(PublisherProvidedForecastSchema),
    rateCardInfoLink: Type.Optional(Type.String({ description: 'Link to publisher rate card' })),
    samplePageLink: Type.Optional(Type.String({ description: 'Link for a sample content page.' })),
    seller: Type.Optional(SellerSchema),
    state: Type.Optional(Type.String({ description: 'State of the publisher profile.' })),
    topHeadlines: Type.Optional(
      Type.Array(Type.String(), { description: 'Publisher provided key metrics and rankings.' }),
    ),
  },
  { ref: 'PublisherProfileApiProto' },
)

export type PublisherProfileApiProto = Static<typeof PublisherProfileApiProtoSchema>

export const GetPublisherProfilesByAccountIdResponseSchema = Type.Object(
  {
    profiles: Type.Optional(
      Type.Array(PublisherProfileApiProtoSchema, {
        description: 'Profiles for the requested publisher',
      }),
    ),
  },
  { ref: 'GetPublisherProfilesByAccountIdResponse' },
)

export type GetPublisherProfilesByAccountIdResponse = Static<
  typeof GetPublisherProfilesByAccountIdResponseSchema
>

export const PerformanceReportSchema = Type.Object(
  {
    bidRate: Type.Optional(Type.Number({ description: 'The number of bid responses with an ad.' })),
    bidRequestRate: Type.Optional(
      Type.Number({ description: 'The number of bid requests sent to your bidder.' }),
    ),
    calloutStatusRate: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
      }),
    ),
    cookieMatcherStatusRate: Type.Optional(
      Type.Array(Type.Any(), { description: 'Average QPS for cookie matcher operations.' }),
    ),
    creativeStatusRate: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
      }),
    ),
    filteredBidRate: Type.Optional(
      Type.Number({
        description:
          'The number of bid responses that were filtered due to a policy violation or other errors.',
      }),
    ),
    hostedMatchStatusRate: Type.Optional(
      Type.Array(Type.Any(), { description: 'Average QPS for hosted match operations.' }),
    ),
    inventoryMatchRate: Type.Optional(
      Type.Number({
        description: 'The number of potential queries based on your pretargeting settings.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'adexchangebuyer#performanceReport' }),
    ),
    latency50thPercentile: Type.Optional(
      Type.Number({
        description:
          'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    latency85thPercentile: Type.Optional(
      Type.Number({
        description:
          'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    latency95thPercentile: Type.Optional(
      Type.Number({
        description:
          'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      }),
    ),
    noQuotaInRegion: Type.Optional(
      Type.Number({ description: 'Rate of various quota account statuses per quota check.' }),
    ),
    outOfQuota: Type.Optional(
      Type.Number({ description: 'Rate of various quota account statuses per quota check.' }),
    ),
    pixelMatchRequests: Type.Optional(
      Type.Number({ description: 'Average QPS for pixel match requests from clients.' }),
    ),
    pixelMatchResponses: Type.Optional(
      Type.Number({ description: 'Average QPS for pixel match responses from clients.' }),
    ),
    quotaConfiguredLimit: Type.Optional(
      Type.Number({ description: 'The configured quota limits for this account.' }),
    ),
    quotaThrottledLimit: Type.Optional(
      Type.Number({ description: 'The throttled quota limits for this account.' }),
    ),
    region: Type.Optional(Type.String({ description: 'The trading location of this data.' })),
    successfulRequestRate: Type.Optional(
      Type.Number({
        description:
          'The number of properly formed bid responses received by our servers within the deadline.',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description: 'The unix timestamp of the starting time of this performance data.',
      }),
    ),
    unsuccessfulRequestRate: Type.Optional(
      Type.Number({
        description:
          'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
      }),
    ),
  },
  {
    ref: 'PerformanceReport',
    description: 'The configuration data for an Ad Exchange performance report list.',
  },
)

export type PerformanceReport = Static<typeof PerformanceReportSchema>

export const PerformanceReportListSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'Resource type.',
        default: 'adexchangebuyer#performanceReportList',
      }),
    ),
    performanceReport: Type.Optional(
      Type.Array(PerformanceReportSchema, {
        description: 'A list of performance reports relevant for the account.',
      }),
    ),
  },
  {
    ref: 'PerformanceReportList',
    description: 'The configuration data for an Ad Exchange performance report list.',
  },
)

export type PerformanceReportList = Static<typeof PerformanceReportListSchema>

export const PretargetingConfigSchema = Type.Object(
  {
    billingId: Type.Optional(
      Type.String({
        description:
          'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
      }),
    ),
    configId: Type.Optional(
      Type.String({
        description:
          'The config id; generated automatically. Leave this field blank for insert requests.',
      }),
    ),
    configName: Type.Optional(
      Type.String({
        description: 'The name of the config. Must be unique. Required for all requests.',
      }),
    ),
    creativeType: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(
        Type.Object({
          height: Type.Optional(Type.String({ description: 'Height in pixels.' })),
          width: Type.Optional(Type.String({ description: 'Width in pixels.' })),
        }),
        {
          description:
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
        },
      ),
    ),
    excludedContentLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
      }),
    ),
    excludedGeoCriteriaIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requests containing any of these geo criteria ids will not match.',
      }),
    ),
    excludedPlacements: Type.Optional(
      Type.Array(
        Type.Object({
          token: Type.Optional(
            Type.String({
              description:
                'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            }),
          ),
          type: Type.Optional(Type.String({ description: 'The type of the placement.' })),
        }),
        { description: 'Requests containing any of these placements will not match.' },
      ),
    ),
    excludedUserLists: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requests containing any of these users list ids will not match.',
      }),
    ),
    excludedVerticals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
      }),
    ),
    geoCriteriaIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requests containing any of these geo criteria ids will match.',
      }),
    ),
    isActive: Type.Optional(
      Type.Boolean({ description: 'Whether this config is active. Required for all requests.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
        default: 'adexchangebuyer#pretargetingConfig',
      }),
    ),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Request containing any of these language codes will match.',
      }),
    ),
    maximumQps: Type.Optional(
      Type.String({
        description:
          'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
      }),
    ),
    minimumViewabilityDecile: Type.Optional(
      Type.Integer({
        description:
          'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
      }),
    ),
    mobileCarriers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
      }),
    ),
    mobileDevices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
      }),
    ),
    mobileOperatingSystemVersions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
      }),
    ),
    placements: Type.Optional(
      Type.Array(
        Type.Object({
          token: Type.Optional(
            Type.String({
              description:
                'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            }),
          ),
          type: Type.Optional(Type.String({ description: 'The type of the placement.' })),
        }),
        { description: 'Requests containing any of these placements will match.' },
      ),
    ),
    platforms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
      }),
    ),
    supportedCreativeAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
      }),
    ),
    userIdentifierDataRequired: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
      }),
    ),
    userLists: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requests containing any of these user list ids will match.',
      }),
    ),
    vendorTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
      }),
    ),
    verticals: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requests containing any of these vertical ids will match.',
      }),
    ),
    videoPlayerSizes: Type.Optional(
      Type.Array(
        Type.Object({
          aspectRatio: Type.Optional(
            Type.String({
              description:
                'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
            }),
          ),
          minHeight: Type.Optional(
            Type.String({
              description:
                'The minimum player height in pixels. Leave this field blank to match any player height.',
            }),
          ),
          minWidth: Type.Optional(
            Type.String({
              description:
                'The minimum player width in pixels. Leave this field blank to match any player width.',
            }),
          ),
        }),
        {
          description: 'Video requests satisfying any of these player size constraints will match.',
        },
      ),
    ),
  },
  { ref: 'PretargetingConfig' },
)

export type PretargetingConfig = Static<typeof PretargetingConfigSchema>

export const PretargetingConfigListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(PretargetingConfigSchema, { description: 'A list of pretargeting configs' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type.',
        default: 'adexchangebuyer#pretargetingConfigList',
      }),
    ),
  },
  { ref: 'PretargetingConfigList' },
)

export type PretargetingConfigList = Static<typeof PretargetingConfigListSchema>

export const UpdatePrivateAuctionProposalRequestSchema = Type.Object(
  {
    externalDealId: Type.Optional(
      Type.String({ description: 'The externalDealId of the deal to be updated.' }),
    ),
    note: Type.Optional(MarketplaceNoteSchema),
    proposalRevisionNumber: Type.Optional(
      Type.String({ description: 'The current revision number of the proposal to be updated.' }),
    ),
    updateAction: Type.Optional(
      Type.String({ description: 'The proposed action on the private auction proposal.' }),
    ),
  },
  { ref: 'UpdatePrivateAuctionProposalRequest' },
)

export type UpdatePrivateAuctionProposalRequest = Static<
  typeof UpdatePrivateAuctionProposalRequestSchema
>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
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
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
