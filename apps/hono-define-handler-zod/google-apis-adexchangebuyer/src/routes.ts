import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    applyPretargetingToNonGuaranteedDeals: z
      .boolean()
      .meta({
        description:
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
      })
      .exactOptional(),
    bidderLocation: z
      .array(
        z.object({
          bidProtocol: z
            .string()
            .meta({
              description:
                'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            })
            .exactOptional(),
          maximumQps: z
            .int32()
            .meta({ description: 'The maximum queries per second the Ad Exchange will send.' })
            .exactOptional(),
          region: z
            .string()
            .meta({
              description:
                'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'The URL to which the Ad Exchange will send bid requests.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Your bidder locations that have distinct URLs.' })
      .exactOptional(),
    cookieMatchingNid: z
      .string()
      .meta({
        description:
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
      })
      .exactOptional(),
    cookieMatchingUrl: z
      .string()
      .meta({ description: 'The base URL used in cookie match requests.' })
      .exactOptional(),
    id: z.int32().meta({ description: 'Account id.' }).exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#account')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    maximumActiveCreatives: z
      .int32()
      .meta({
        description:
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
      })
      .exactOptional(),
    maximumTotalQps: z
      .int32()
      .meta({
        description:
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
      })
      .exactOptional(),
    numberActiveCreatives: z
      .int32()
      .meta({
        description:
          'The number of creatives that this account inserted or bid with in the last 30 days.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration data for an Ad Exchange buyer account.' })

export type Account = z.infer<typeof AccountSchema>

export const AccountsListSchema = z
  .object({
    items: z.array(AccountSchema).meta({ description: 'A list of accounts.' }).exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#accountsList')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An account feed lists Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single buyer account.',
  })

export type AccountsList = z.infer<typeof AccountsListSchema>

export const PrivateDataSchema = z.object({
  referenceId: z.string().exactOptional(),
  referencePayload: z.string().exactOptional(),
})

export type PrivateData = z.infer<typeof PrivateDataSchema>

export const DealServingMetadataDealPauseStatusSchema = z
  .object({
    buyerPauseReason: z.string().exactOptional(),
    firstPausedBy: z
      .string()
      .meta({ description: 'If the deal is paused, records which party paused the deal first.' })
      .exactOptional(),
    hasBuyerPaused: z.boolean().exactOptional(),
    hasSellerPaused: z.boolean().exactOptional(),
    sellerPauseReason: z.string().exactOptional(),
  })
  .meta({
    description:
      'Tracks which parties (if any) have paused a deal. The deal is considered paused if has_buyer_paused || has_seller_paused. Each of the has_buyer_paused or the has_seller_paused bits can be set independently.',
  })

export type DealServingMetadataDealPauseStatus = z.infer<
  typeof DealServingMetadataDealPauseStatusSchema
>

export const DealServingMetadataSchema = z.object({
  alcoholAdsAllowed: z
    .boolean()
    .meta({
      description:
        'True if alcohol ads are allowed for this deal (read-only). This field is only populated when querying for finalized orders using the method GetFinalizedOrderDeals',
    })
    .exactOptional(),
  dealPauseStatus: DealServingMetadataDealPauseStatusSchema.meta({
    description:
      'Tracks which parties (if any) have paused a deal. (readonly, except via PauseResumeOrderDeals action)',
  }).exactOptional(),
})

export type DealServingMetadata = z.infer<typeof DealServingMetadataSchema>

export const DeliveryControlFrequencyCapSchema = z.object({
  maxImpressions: z.int32().exactOptional(),
  numTimeUnits: z.int32().exactOptional(),
  timeUnitType: z.string().exactOptional(),
})

export type DeliveryControlFrequencyCap = z.infer<typeof DeliveryControlFrequencyCapSchema>

export const DeliveryControlSchema = z.object({
  creativeBlockingLevel: z.string().exactOptional(),
  deliveryRateType: z.string().exactOptional(),
  frequencyCaps: z.array(DeliveryControlFrequencyCapSchema).exactOptional(),
})

export type DeliveryControl = z.infer<typeof DeliveryControlSchema>

export const ContactInformationSchema = z.object({
  email: z.string().meta({ description: 'Email address of the contact.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the contact.' }).exactOptional(),
})

export type ContactInformation = z.infer<typeof ContactInformationSchema>

export const TargetingValueSizeSchema = z.object({
  height: z.int32().meta({ description: 'The height of the creative.' }).exactOptional(),
  width: z.int32().meta({ description: 'The width of the creative.' }).exactOptional(),
})

export type TargetingValueSize = z.infer<typeof TargetingValueSizeSchema>

export const TargetingValueCreativeSizeSchema = z
  .object({
    allowedFormats: z
      .array(z.string())
      .meta({ description: 'The formats allowed by the publisher.' })
      .exactOptional(),
    companionSizes: z
      .array(TargetingValueSizeSchema)
      .meta({ description: 'For video size type, the list of companion sizes.' })
      .exactOptional(),
    creativeSizeType: z.string().meta({ description: 'The Creative size type.' }).exactOptional(),
    nativeTemplate: z
      .string()
      .meta({ description: 'The native template for native ad.' })
      .exactOptional(),
    size: TargetingValueSizeSchema.meta({
      description: 'For regular or video creative size type, specifies the size of the creative.',
    }).exactOptional(),
    skippableAdType: z
      .string()
      .meta({ description: 'The skippable ad type for video size.' })
      .exactOptional(),
  })
  .meta({ description: 'Next Id: 7' })

export type TargetingValueCreativeSize = z.infer<typeof TargetingValueCreativeSizeSchema>

export const TargetingValueDayPartTargetingDayPartSchema = z.object({
  dayOfWeek: z.string().exactOptional(),
  endHour: z.int32().exactOptional(),
  endMinute: z.int32().exactOptional(),
  startHour: z.int32().exactOptional(),
  startMinute: z.int32().exactOptional(),
})

export type TargetingValueDayPartTargetingDayPart = z.infer<
  typeof TargetingValueDayPartTargetingDayPartSchema
>

export const TargetingValueDayPartTargetingSchema = z.object({
  dayParts: z.array(TargetingValueDayPartTargetingDayPartSchema).exactOptional(),
  timeZoneType: z.string().exactOptional(),
})

export type TargetingValueDayPartTargeting = z.infer<typeof TargetingValueDayPartTargetingSchema>

export const TargetingValueDemogAgeCriteriaSchema = z.object({
  demogAgeCriteriaIds: z.array(z.string()).exactOptional(),
})

export type TargetingValueDemogAgeCriteria = z.infer<typeof TargetingValueDemogAgeCriteriaSchema>

export const TargetingValueDemogGenderCriteriaSchema = z.object({
  demogGenderCriteriaIds: z.array(z.string()).exactOptional(),
})

export type TargetingValueDemogGenderCriteria = z.infer<
  typeof TargetingValueDemogGenderCriteriaSchema
>

export const TargetingValueRequestPlatformTargetingSchema = z.object({
  requestPlatforms: z.array(z.string()).exactOptional(),
})

export type TargetingValueRequestPlatformTargeting = z.infer<
  typeof TargetingValueRequestPlatformTargetingSchema
>

export const TargetingValueSchema = z.object({
  creativeSizeValue: TargetingValueCreativeSizeSchema.meta({
    description: 'The creative size value to exclude/include.',
  }).exactOptional(),
  dayPartTargetingValue: TargetingValueDayPartTargetingSchema.meta({
    description:
      'The daypart targeting to include / exclude. Filled in when the key is GOOG_DAYPART_TARGETING.',
  }).exactOptional(),
  demogAgeCriteriaValue: TargetingValueDemogAgeCriteriaSchema.exactOptional(),
  demogGenderCriteriaValue: TargetingValueDemogGenderCriteriaSchema.exactOptional(),
  longValue: z.string().meta({ description: 'The long value to exclude/include.' }).exactOptional(),
  requestPlatformTargetingValue: TargetingValueRequestPlatformTargetingSchema.exactOptional(),
  stringValue: z
    .string()
    .meta({ description: 'The string value to exclude/include.' })
    .exactOptional(),
})

export type TargetingValue = z.infer<typeof TargetingValueSchema>

export const SharedTargetingSchema = z.object({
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
    .meta({ description: 'The key representing the shared targeting criterion.' })
    .exactOptional(),
})

export type SharedTargeting = z.infer<typeof SharedTargetingSchema>

export const PriceSchema = z.object({
  amountMicros: z.number().meta({ description: 'The price value in micros.' }).exactOptional(),
  currencyCode: z
    .string()
    .meta({ description: 'The currency code for the price.' })
    .exactOptional(),
  expectedCpmMicros: z
    .number()
    .meta({ description: 'In case of CPD deals, the expected CPM in micros.' })
    .exactOptional(),
  pricingType: z
    .string()
    .meta({ description: 'The pricing type for the deal/product.' })
    .exactOptional(),
})

export type Price = z.infer<typeof PriceSchema>

export const DealTermsGuaranteedFixedPriceTermsBillingInfoSchema = z.object({
  currencyConversionTimeMs: z
    .string()
    .meta({
      description:
        "The timestamp (in ms since epoch) when the original reservation price for the deal was first converted to DFP currency. This is used to convert the contracted price into buyer's currency without discrepancy.",
    })
    .exactOptional(),
  dfpLineItemId: z
    .string()
    .meta({
      description:
        'The DFP line item id associated with this deal. For features like CPD, buyers can retrieve the DFP line item for billing reconciliation.',
    })
    .exactOptional(),
  originalContractedQuantity: z
    .string()
    .meta({
      description:
        'The original contracted quantity (# impressions) for this deal. To ensure delivery, sometimes the publisher will book the deal with a impression buffer, such that guaranteed_looks is greater than the contracted quantity. However clients are billed using the original contracted quantity.',
    })
    .exactOptional(),
  price: PriceSchema.meta({
    description:
      'The original reservation price for the deal, if the currency code is different from the one used in negotiation.',
  }).exactOptional(),
})

export type DealTermsGuaranteedFixedPriceTermsBillingInfo = z.infer<
  typeof DealTermsGuaranteedFixedPriceTermsBillingInfoSchema
>

export const BuyerSchema = z.object({
  accountId: z.string().meta({ description: 'Adx account id of the buyer.' }).exactOptional(),
})

export type Buyer = z.infer<typeof BuyerSchema>

export const PricePerBuyerSchema = z
  .object({
    auctionTier: z
      .string()
      .meta({ description: 'Optional access type for this buyer.' })
      .exactOptional(),
    billedBuyer: BuyerSchema.meta({
      description: 'Reference to the buyer that will get billed.',
    }).exactOptional(),
    buyer: BuyerSchema.meta({
      description:
        "The buyer who will pay this price. If unset, all buyers can pay this price (if the advertisers match, and there's no more specific rule matching the buyer).",
    }).exactOptional(),
    price: PriceSchema.meta({ description: 'The specified price' }).exactOptional(),
  })
  .meta({
    description:
      'Used to specify pricing rules for buyers. Each PricePerBuyer in a product can become [0,1] deals. To check if there is a PricePerBuyer for a particular buyer we look for the most specific matching rule - we first look for a rule matching the buyer and otherwise look for a matching rule where no buyer is set.',
  })

export type PricePerBuyer = z.infer<typeof PricePerBuyerSchema>

export const DealTermsGuaranteedFixedPriceTermsSchema = z.object({
  billingInfo: DealTermsGuaranteedFixedPriceTermsBillingInfoSchema.meta({
    description:
      'External billing info for this Deal. This field is relevant when external billing info such as price has a different currency code than DFP/AdX.',
  }).exactOptional(),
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
    .meta({
      description:
        'Count of guaranteed looks. Required for deal, optional for product. For CPD deals, buyer changes to guaranteed_looks will be ignored.',
    })
    .exactOptional(),
  minimumDailyLooks: z
    .string()
    .meta({
      description:
        'Count of minimum daily looks for a CPD deal. For CPD deals, buyer should negotiate on this field instead of guaranteed_looks.',
    })
    .exactOptional(),
})

export type DealTermsGuaranteedFixedPriceTerms = z.infer<
  typeof DealTermsGuaranteedFixedPriceTermsSchema
>

export const DealTermsNonGuaranteedAuctionTermsSchema = z.object({
  autoOptimizePrivateAuction: z
    .boolean()
    .meta({
      description:
        'True if open auction buyers are allowed to compete with invited buyers in this private auction (buyer-readonly).',
    })
    .exactOptional(),
  reservePricePerBuyers: z
    .array(PricePerBuyerSchema)
    .meta({ description: 'Reserve price for the specified buyer.' })
    .exactOptional(),
})

export type DealTermsNonGuaranteedAuctionTerms = z.infer<
  typeof DealTermsNonGuaranteedAuctionTermsSchema
>

export const DealTermsNonGuaranteedFixedPriceTermsSchema = z.object({
  fixedPrices: z
    .array(PricePerBuyerSchema)
    .meta({ description: 'Fixed price for the specified buyer.' })
    .exactOptional(),
})

export type DealTermsNonGuaranteedFixedPriceTerms = z.infer<
  typeof DealTermsNonGuaranteedFixedPriceTermsSchema
>

export const DealTermsRubiconNonGuaranteedTermsSchema = z.object({
  priorityPrice: PriceSchema.meta({
    description: 'Optional price for Rubicon priority access in the auction.',
  }).exactOptional(),
  standardPrice: PriceSchema.meta({
    description: 'Optional price for Rubicon standard access in the auction.',
  }).exactOptional(),
})

export type DealTermsRubiconNonGuaranteedTerms = z.infer<
  typeof DealTermsRubiconNonGuaranteedTermsSchema
>

export const DealTermsSchema = z.object({
  brandingType: z
    .string()
    .meta({ description: 'Visibility of the URL in bid requests.' })
    .exactOptional(),
  crossListedExternalDealIdType: z
    .string()
    .meta({
      description:
        'Indicates that this ExternalDealId exists under at least two different AdxInventoryDeals. Currently, the only case that the same ExternalDealId will exist is programmatic cross sell case.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description for the proposed terms of the deal.' })
    .exactOptional(),
  estimatedGrossSpend: PriceSchema.meta({
    description:
      'Non-binding estimate of the estimated gross spend for this deal Can be set by buyer or seller.',
  }).exactOptional(),
  estimatedImpressionsPerDay: z
    .string()
    .meta({
      description:
        'Non-binding estimate of the impressions served per day Can be set by buyer or seller.',
    })
    .exactOptional(),
  guaranteedFixedPriceTerms: DealTermsGuaranteedFixedPriceTermsSchema.meta({
    description: 'The terms for guaranteed fixed price deals.',
  }).exactOptional(),
  nonGuaranteedAuctionTerms: DealTermsNonGuaranteedAuctionTermsSchema.meta({
    description: 'The terms for non-guaranteed auction deals.',
  }).exactOptional(),
  nonGuaranteedFixedPriceTerms: DealTermsNonGuaranteedFixedPriceTermsSchema.meta({
    description: 'The terms for non-guaranteed fixed price deals.',
  }).exactOptional(),
  rubiconNonGuaranteedTerms: DealTermsRubiconNonGuaranteedTermsSchema.meta({
    description: 'The terms for rubicon non-guaranteed deals.',
  }).exactOptional(),
  sellerTimeZone: z
    .string()
    .meta({
      description:
        'For deals with Cost Per Day billing, defines the timezone used to mark the boundaries of a day (buyer-readonly)',
    })
    .exactOptional(),
})

export type DealTerms = z.infer<typeof DealTermsSchema>

export const MarketplaceDealSchema = z
  .object({
    buyerPrivateData: PrivateDataSchema.meta({
      description: 'Buyer private data (hidden from seller).',
    }).exactOptional(),
    creationTimeMs: z
      .string()
      .meta({ description: 'The time (ms since epoch) of the deal creation. (readonly)' })
      .exactOptional(),
    creativePreApprovalPolicy: z
      .string()
      .meta({ description: 'Specifies the creative pre-approval policy (buyer-readonly)' })
      .exactOptional(),
    creativeSafeFrameCompatibility: z
      .string()
      .meta({
        description: 'Specifies whether the creative is safeFrame compatible (buyer-readonly)',
      })
      .exactOptional(),
    dealId: z
      .string()
      .meta({ description: 'A unique deal-id for the deal (readonly).' })
      .exactOptional(),
    dealServingMetadata: DealServingMetadataSchema.meta({
      description:
        'Metadata about the serving status of this deal (readonly, writes via custom actions)',
    }).exactOptional(),
    deliveryControl: DeliveryControlSchema.meta({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
    }).exactOptional(),
    externalDealId: z
      .string()
      .meta({
        description:
          'The external deal id assigned to this deal once the deal is finalized. This is the deal-id that shows up in serving/reporting etc. (readonly)',
      })
      .exactOptional(),
    flightEndTimeMs: z
      .string()
      .meta({
        description:
          'Proposed flight end time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      })
      .exactOptional(),
    flightStartTimeMs: z
      .string()
      .meta({
        description:
          'Proposed flight start time of the deal (ms since epoch) This will generally be stored in a granularity of a second. (updatable)',
      })
      .exactOptional(),
    inventoryDescription: z
      .string()
      .meta({ description: 'Description for the deal terms. (buyer-readonly)' })
      .exactOptional(),
    isRfpTemplate: z
      .boolean()
      .meta({
        description:
          'Indicates whether the current deal is a RFP template. RFP template is created by buyer and not based on seller created products.',
      })
      .exactOptional(),
    isSetupComplete: z
      .boolean()
      .meta({
        description:
          'True, if the buyside inventory setup is complete for this deal. (readonly, except via OrderSetupCompleted action)',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#marketplaceDeal')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceDeal".',
      })
      .exactOptional(),
    lastUpdateTimeMs: z
      .string()
      .meta({ description: 'The time (ms since epoch) when the deal was last updated. (readonly)' })
      .exactOptional(),
    makegoodRequestedReason: z.string().exactOptional(),
    name: z.string().meta({ description: 'The name of the deal. (updatable)' }).exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The product-id from which this deal was created. (readonly, except on create)',
      })
      .exactOptional(),
    productRevisionNumber: z
      .string()
      .meta({
        description:
          'The revision number of the product that the deal was created from (readonly, except on create)',
      })
      .exactOptional(),
    programmaticCreativeSource: z
      .string()
      .meta({
        description:
          'Specifies the creative source for programmatic deals, PUBLISHER means creative is provided by seller and ADVERTISR means creative is provided by buyer. (buyer-readonly)',
      })
      .exactOptional(),
    proposalId: z.string().exactOptional(),
    sellerContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Optional Seller contact information for the deal (buyer-readonly)' })
      .exactOptional(),
    sharedTargetings: z
      .array(SharedTargetingSchema)
      .meta({
        description:
          "The shared targeting visible to buyers and sellers. Each shared targeting entity is AND'd together. (updatable)",
      })
      .exactOptional(),
    syndicationProduct: z
      .string()
      .meta({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      })
      .exactOptional(),
    terms: DealTermsSchema.meta({
      description: 'The negotiable terms of the deal. (updatable)',
    }).exactOptional(),
    webPropertyCode: z.string().exactOptional(),
  })
  .meta({
    description:
      'A proposal can contain multiple deals. A deal contains the terms and targeting information that is used for serving.',
  })

export type MarketplaceDeal = z.infer<typeof MarketplaceDealSchema>

export const AddOrderDealsRequestSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({ description: 'The list of deals to add' })
    .exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The last known proposal revision number.' })
    .exactOptional(),
  updateAction: z
    .string()
    .meta({ description: 'Indicates an optional action to take on the proposal' })
    .exactOptional(),
})

export type AddOrderDealsRequest = z.infer<typeof AddOrderDealsRequestSchema>

export const AddOrderDealsResponseSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({ description: 'List of deals added (in the same proposal as passed in the request)' })
    .exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The updated revision number for the proposal.' })
    .exactOptional(),
})

export type AddOrderDealsResponse = z.infer<typeof AddOrderDealsResponseSchema>

export const MarketplaceNoteSchema = z
  .object({
    creatorRole: z
      .string()
      .meta({ description: 'The role of the person (buyer/seller) creating the note. (readonly)' })
      .exactOptional(),
    dealId: z
      .string()
      .meta({
        description: 'Notes can optionally be associated with a deal. (readonly, except on create)',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#marketplaceNote')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#marketplaceNote".',
      })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'The actual note to attach. (readonly, except on create)' })
      .exactOptional(),
    noteId: z
      .string()
      .meta({ description: 'The unique id for the note. (readonly)' })
      .exactOptional(),
    proposalId: z
      .string()
      .meta({ description: 'The proposalId that a note is attached to. (readonly)' })
      .exactOptional(),
    proposalRevisionNumber: z
      .string()
      .meta({
        description:
          'If the note is associated with a proposal revision number, then store that here. (readonly, except on create)',
      })
      .exactOptional(),
    timestampMs: z
      .string()
      .meta({
        description: 'The timestamp (ms since epoch) that this note was created. (readonly)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A proposal is associated with a bunch of notes which may optionally be associated with a deal and/or revision number.',
  })

export type MarketplaceNote = z.infer<typeof MarketplaceNoteSchema>

export const AddOrderNotesRequestSchema = z.object({
  notes: z
    .array(MarketplaceNoteSchema)
    .meta({ description: 'The list of notes to add.' })
    .exactOptional(),
})

export type AddOrderNotesRequest = z.infer<typeof AddOrderNotesRequestSchema>

export const AddOrderNotesResponseSchema = z.object({
  notes: z.array(MarketplaceNoteSchema).exactOptional(),
})

export type AddOrderNotesResponse = z.infer<typeof AddOrderNotesResponseSchema>

export const BillingInfoSchema = z
  .object({
    accountId: z.int32().meta({ description: 'Account id.' }).exactOptional(),
    accountName: z.string().meta({ description: 'Account name.' }).exactOptional(),
    billingId: z
      .array(z.string())
      .meta({
        description:
          'A list of adgroup IDs associated with this particular account. These IDs may show up as part of a realtime bidding BidRequest, which indicates a bid request for this account.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#billingInfo')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration data for an Ad Exchange billing info.' })

export type BillingInfo = z.infer<typeof BillingInfoSchema>

export const BillingInfoListSchema = z
  .object({
    items: z
      .array(BillingInfoSchema)
      .meta({ description: 'A list of billing info relevant for your account.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#billingInfoList')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A billing info feed lists Billing Info the Ad Exchange buyer account has access to. Each entry in the feed corresponds to a single billing info.',
  })

export type BillingInfoList = z.infer<typeof BillingInfoListSchema>

export const BudgetSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The id of the account. This is required for get and update requests.' })
      .exactOptional(),
    billingId: z
      .string()
      .meta({
        description:
          'The billing id to determine which adgroup to provide budget information for. This is required for get and update requests.',
      })
      .exactOptional(),
    budgetAmount: z
      .string()
      .meta({
        description:
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique id that describes this item.' }).exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#budget')
      .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration data for Ad Exchange RTB - Budget API.' })

export type Budget = z.infer<typeof BudgetSchema>

export const SellerSchema = z.object({
  accountId: z
    .string()
    .meta({
      description:
        'The unique id for the seller. The seller fills in this field. The seller account id is then available to buyer in the product.',
    })
    .exactOptional(),
  subAccountId: z
    .string()
    .meta({ description: 'Optional sub-account id for the seller.' })
    .exactOptional(),
})

export type Seller = z.infer<typeof SellerSchema>

export const MarketplaceDealPartySchema = z.object({
  buyer: BuyerSchema.meta({
    description:
      'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal-party.',
  }).exactOptional(),
  seller: SellerSchema.meta({
    description:
      'The buyer/seller associated with the deal. One of buyer/seller is specified for a deal party.',
  }).exactOptional(),
})

export type MarketplaceDealParty = z.infer<typeof MarketplaceDealPartySchema>

export const MarketplaceLabelSchema = z.object({
  accountId: z
    .string()
    .meta({ description: 'The accountId of the party that created the label.' })
    .exactOptional(),
  createTimeMs: z
    .string()
    .meta({ description: 'The creation time (in ms since epoch) for the label.' })
    .exactOptional(),
  deprecatedMarketplaceDealParty: MarketplaceDealPartySchema.meta({
    description: 'Information about the party that created the label.',
  }).exactOptional(),
  label: z.string().meta({ description: 'The label to use.' }).exactOptional(),
})

export type MarketplaceLabel = z.infer<typeof MarketplaceLabelSchema>

export const ProposalSchema = z
  .object({
    billedBuyer: BuyerSchema.meta({
      description: 'Reference to the buyer that will get billed for this proposal. (readonly)',
    }).exactOptional(),
    buyer: BuyerSchema.meta({
      description: 'Reference to the buyer on the proposal. (readonly, except on create)',
    }).exactOptional(),
    buyerContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
      .exactOptional(),
    buyerPrivateData: PrivateDataSchema.meta({
      description: 'Private data for buyer. (hidden from seller).',
    }).exactOptional(),
    dbmAdvertiserIds: z
      .array(z.string())
      .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
      .exactOptional(),
    hasBuyerSignedOff: z
      .boolean()
      .meta({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
      })
      .exactOptional(),
    hasSellerSignedOff: z
      .boolean()
      .meta({
        description:
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
      })
      .exactOptional(),
    inventorySource: z
      .string()
      .meta({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      })
      .exactOptional(),
    isRenegotiating: z
      .boolean()
      .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
      .exactOptional(),
    isSetupComplete: z
      .boolean()
      .meta({
        description:
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#proposal')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
      })
      .exactOptional(),
    labels: z
      .array(MarketplaceLabelSchema)
      .meta({ description: 'List of labels associated with the proposal. (readonly)' })
      .exactOptional(),
    lastUpdaterOrCommentorRole: z
      .string()
      .meta({
        description:
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name for the proposal (updatable)' }).exactOptional(),
    negotiationId: z
      .string()
      .meta({
        description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
      })
      .exactOptional(),
    originatorRole: z
      .string()
      .meta({ description: 'Indicates whether the buyer/seller created the proposal.(readonly)' })
      .exactOptional(),
    privateAuctionId: z
      .string()
      .meta({
        description: 'Optional private auction id if this proposal is a private auction proposal.',
      })
      .exactOptional(),
    proposalId: z
      .string()
      .meta({ description: 'The unique id of the proposal. (readonly).' })
      .exactOptional(),
    proposalState: z
      .string()
      .meta({ description: 'The current state of the proposal. (readonly)' })
      .exactOptional(),
    revisionNumber: z
      .string()
      .meta({ description: 'The revision number for the proposal (readonly).' })
      .exactOptional(),
    revisionTimeMs: z
      .string()
      .meta({
        description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
      })
      .exactOptional(),
    seller: SellerSchema.meta({
      description: 'Reference to the seller on the proposal. (readonly, except on create)',
    }).exactOptional(),
    sellerContacts: z
      .array(ContactInformationSchema)
      .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a proposal in the marketplace. A proposal is the unit of negotiation between a seller and a buyer and contains deals which are served. Each field in a proposal can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  })

export type Proposal = z.infer<typeof ProposalSchema>

export const CreateOrdersRequestSchema = z.object({
  proposals: z
    .array(ProposalSchema)
    .meta({ description: 'The list of proposals to create.' })
    .exactOptional(),
  webPropertyCode: z
    .string()
    .meta({ description: 'Web property id of the seller creating these orders' })
    .exactOptional(),
})

export type CreateOrdersRequest = z.infer<typeof CreateOrdersRequestSchema>

export const CreateOrdersResponseSchema = z.object({
  proposals: z
    .array(ProposalSchema)
    .meta({ description: 'The list of proposals successfully created.' })
    .exactOptional(),
})

export type CreateOrdersResponse = z.infer<typeof CreateOrdersResponseSchema>

export const CreativeSchema = z
  .object({
    HTMLSnippet: z
      .string()
      .meta({
        description:
          'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
      })
      .exactOptional(),
    accountId: z.int32().meta({ description: 'Account id.' }).exactOptional(),
    adChoicesDestinationUrl: z
      .string()
      .meta({
        description: 'The link to the Ad Preferences page. This is only supported for native ads.',
      })
      .exactOptional(),
    adTechnologyProviders: z
      .object({
        detectedProviderIds: z
          .array(z.string())
          .meta({
            description:
              'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          })
          .exactOptional(),
        hasUnidentifiedProvider: z
          .boolean()
          .meta({
            description:
              'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    advertiserId: z
      .array(z.string())
      .meta({
        description:
          'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    advertiserName: z
      .string()
      .meta({
        description:
          'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
      })
      .exactOptional(),
    agencyId: z.string().meta({ description: 'The agency id for this creative.' }).exactOptional(),
    apiUploadTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
      })
      .exactOptional(),
    attribute: z
      .array(z.int32())
      .meta({
        description:
          'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
      })
      .exactOptional(),
    buyerCreativeId: z
      .string()
      .meta({ description: 'A buyer-specific id identifying the creative in this ad.' })
      .exactOptional(),
    clickThroughUrl: z
      .array(z.string())
      .meta({ description: 'The set of destination urls for the snippet.' })
      .exactOptional(),
    corrections: z
      .array(
        z.object({
          contexts: z
            .array(
              z.object({
                auctionType: z
                  .array(z.string())
                  .meta({
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                  })
                  .exactOptional(),
                contextType: z
                  .string()
                  .meta({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  })
                  .exactOptional(),
                geoCriteriaId: z
                  .array(z.int32())
                  .meta({
                    description:
                      'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                  })
                  .exactOptional(),
                platform: z
                  .array(z.string())
                  .meta({
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'All known serving contexts containing serving status information.',
            })
            .exactOptional(),
          details: z
            .array(z.string())
            .meta({ description: 'Additional details about the correction.' })
            .exactOptional(),
          reason: z
            .string()
            .meta({ description: 'The type of correction that was applied to the creative.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    creativeStatusIdentityType: z
      .string()
      .meta({
        description:
          'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
      })
      .exactOptional(),
    dealsStatus: z
      .string()
      .meta({
        description:
          'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
      })
      .exactOptional(),
    detectedDomains: z
      .array(z.string())
      .meta({
        description:
          'Detected domains for this creative. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    filteringReasons: z
      .object({
        date: z
          .string()
          .meta({
            description:
              'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
          })
          .exactOptional(),
        reasons: z
          .array(
            z.object({
              filteringCount: z
                .string()
                .meta({
                  description:
                    'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                })
                .exactOptional(),
              filteringStatus: z
                .int32()
                .meta({
                  description:
                    'The filtering status code as defined in  creative-status-codes.txt.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The filtering reasons.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    height: z.int32().meta({ description: 'Ad height.' }).exactOptional(),
    impressionTrackingUrl: z
      .array(z.string())
      .meta({ description: 'The set of urls to be called to record an impression.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#creative')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'Detected languages for this creative. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    nativeAd: z
      .object({
        advertiser: z.string().exactOptional(),
        appIcon: z
          .object({
            height: z.int32().exactOptional(),
            url: z.string().exactOptional(),
            width: z.int32().exactOptional(),
          })
          .meta({ description: 'The app icon, for app download ads.' })
          .exactOptional(),
        body: z.string().meta({ description: 'A long description of the ad.' }).exactOptional(),
        callToAction: z
          .string()
          .meta({ description: 'A label for the button that the user is supposed to click.' })
          .exactOptional(),
        clickLinkUrl: z
          .string()
          .meta({
            description: 'The URL that the browser/SDK will load when the user clicks the ad.',
          })
          .exactOptional(),
        clickTrackingUrl: z
          .string()
          .meta({ description: 'The URL to use for click tracking.' })
          .exactOptional(),
        headline: z.string().meta({ description: 'A short title for the ad.' }).exactOptional(),
        image: z
          .object({
            height: z.int32().exactOptional(),
            url: z.string().exactOptional(),
            width: z.int32().exactOptional(),
          })
          .meta({ description: 'A large image.' })
          .exactOptional(),
        impressionTrackingUrl: z
          .array(z.string())
          .meta({ description: 'The URLs are called when the impression is rendered.' })
          .exactOptional(),
        logo: z
          .object({
            height: z.int32().exactOptional(),
            url: z.string().exactOptional(),
            width: z.int32().exactOptional(),
          })
          .meta({ description: 'A smaller image, for the advertiser logo.' })
          .exactOptional(),
        price: z
          .string()
          .meta({ description: 'The price of the promoted app including the currency info.' })
          .exactOptional(),
        starRating: z
          .number()
          .meta({ description: 'The app rating in the app store. Must be in the range [0-5].' })
          .exactOptional(),
        videoURL: z
          .string()
          .meta({
            description:
              'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
      })
      .exactOptional(),
    openAuctionStatus: z
      .string()
      .meta({
        description:
          'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
      })
      .exactOptional(),
    productCategories: z
      .array(z.int32())
      .meta({
        description:
          'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    restrictedCategories: z
      .array(z.int32())
      .meta({
        description:
          'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
      })
      .exactOptional(),
    sensitiveCategories: z
      .array(z.int32())
      .meta({
        description:
          'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    servingRestrictions: z
      .array(
        z.object({
          contexts: z
            .array(
              z.object({
                auctionType: z
                  .array(z.string())
                  .meta({
                    description:
                      'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                  })
                  .exactOptional(),
                contextType: z
                  .string()
                  .meta({
                    description:
                      'The type of context (e.g., location, platform, auction type, SSL-ness).',
                  })
                  .exactOptional(),
                geoCriteriaId: z
                  .array(z.int32())
                  .meta({
                    description:
                      'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                  })
                  .exactOptional(),
                platform: z
                  .array(z.string())
                  .meta({
                    description:
                      'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'All known contexts/restrictions.' })
            .exactOptional(),
          disapprovalReasons: z
            .array(
              z.object({
                details: z
                  .array(z.string())
                  .meta({ description: 'Additional details about the reason for disapproval.' })
                  .exactOptional(),
                reason: z
                  .string()
                  .meta({ description: 'The categorized reason for disapproval.' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
            })
            .exactOptional(),
          reason: z
            .string()
            .meta({
              description:
                'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
      })
      .exactOptional(),
    vendorType: z
      .array(z.int32())
      .meta({
        description:
          'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'The version for this creative. Read-only. This field should not be set in requests.',
      })
      .exactOptional(),
    videoURL: z
      .string()
      .meta({
        description:
          'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
      })
      .exactOptional(),
    videoVastXML: z
      .string()
      .meta({
        description:
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
      })
      .exactOptional(),
    width: z.int32().meta({ description: 'Ad width.' }).exactOptional(),
  })
  .meta({ description: 'A creative and its classification data.' })

export type Creative = z.infer<typeof CreativeSchema>

export const CreativeDealIdsSchema = z
  .object({
    dealStatuses: z
      .array(
        z.object({
          arcStatus: z.string().meta({ description: 'ARC approval status.' }).exactOptional(),
          dealId: z.string().meta({ description: 'External deal ID.' }).exactOptional(),
          webPropertyId: z.int32().meta({ description: 'Publisher ID.' }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of external deal ids and ARC approval status.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#creativeDealIds')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
  })
  .meta({ description: 'The external deal ids associated with a creative.' })

export type CreativeDealIds = z.infer<typeof CreativeDealIdsSchema>

export const CreativesListSchema = z
  .object({
    items: z.array(CreativeSchema).meta({ description: 'A list of creatives.' }).exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#creativesList')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through creatives. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The creatives feed lists the active creatives for the Ad Exchange buyer accounts that the user has access to. Each entry in the feed corresponds to a single creative.',
  })

export type CreativesList = z.infer<typeof CreativesListSchema>

export const DeleteOrderDealsRequestSchema = z.object({
  dealIds: z
    .array(z.string())
    .meta({ description: 'List of deals to delete for a given proposal' })
    .exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The last known proposal revision number.' })
    .exactOptional(),
  updateAction: z
    .string()
    .meta({ description: 'Indicates an optional action to take on the proposal' })
    .exactOptional(),
})

export type DeleteOrderDealsRequest = z.infer<typeof DeleteOrderDealsRequestSchema>

export const DeleteOrderDealsResponseSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({ description: 'List of deals deleted (in the same proposal as passed in the request)' })
    .exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The updated revision number for the proposal.' })
    .exactOptional(),
})

export type DeleteOrderDealsResponse = z.infer<typeof DeleteOrderDealsResponseSchema>

export const DimensionDimensionValueSchema = z
  .object({
    id: z.int32().meta({ description: 'Id of the dimension.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the dimension mainly for debugging purposes, except for the case of CREATIVE_SIZE. For CREATIVE_SIZE, strings are used instead of ids.',
      })
      .exactOptional(),
    percentage: z
      .int32()
      .meta({
        description:
          "Percent of total impressions for a dimension type. e.g. {dimension_type: 'GENDER', [{dimension_value: {id: 1, name: 'MALE', percentage: 60}}]} Gender MALE is 60% of all impressions which have gender.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Value of the dimension.' })

export type DimensionDimensionValue = z.infer<typeof DimensionDimensionValueSchema>

export const DimensionSchema = z
  .object({
    dimensionType: z.string().exactOptional(),
    dimensionValues: z.array(DimensionDimensionValueSchema).exactOptional(),
  })
  .meta({
    description:
      "This message carries publisher provided breakdown. E.g. {dimension_type: 'COUNTRY', [{dimension_value: {id: 1, name: 'US'}}, {dimension_value: {id: 2, name: 'UK'}}]}",
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const EditAllOrderDealsRequestSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({
      description:
        'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
    })
    .exactOptional(),
  proposal: ProposalSchema.meta({
    description:
      'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
  }).exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The last known revision number for the proposal.' })
    .exactOptional(),
  updateAction: z
    .string()
    .meta({ description: 'Indicates an optional action to take on the proposal' })
    .exactOptional(),
})

export type EditAllOrderDealsRequest = z.infer<typeof EditAllOrderDealsRequestSchema>

export const EditAllOrderDealsResponseSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({ description: 'List of all deals in the proposal after edit.' })
    .exactOptional(),
  orderRevisionNumber: z
    .string()
    .meta({ description: 'The latest revision number after the update has been applied.' })
    .exactOptional(),
})

export type EditAllOrderDealsResponse = z.infer<typeof EditAllOrderDealsResponseSchema>

export const PublisherProvidedForecastSchema = z
  .object({
    dimensions: z
      .array(DimensionSchema)
      .meta({ description: 'Publisher provided dimensions. E.g. geo, sizes etc...' })
      .exactOptional(),
    weeklyImpressions: z
      .string()
      .meta({ description: 'Publisher provided weekly impressions.' })
      .exactOptional(),
    weeklyUniques: z
      .string()
      .meta({ description: 'Publisher provided weekly uniques.' })
      .exactOptional(),
  })
  .meta({ description: 'This message carries publisher provided forecasting information.' })

export type PublisherProvidedForecast = z.infer<typeof PublisherProvidedForecastSchema>

export const ProductSchema = z
  .object({
    billedBuyer: BuyerSchema.meta({
      description:
        'The billed buyer corresponding to the buyer that created the offer. (readonly, except on create)',
    }).exactOptional(),
    buyer: BuyerSchema.meta({
      description:
        'The buyer that created the offer if this is a buyer initiated offer (readonly, except on create)',
    }).exactOptional(),
    creationTimeMs: z
      .string()
      .meta({ description: 'Creation time in ms. since epoch (readonly)' })
      .exactOptional(),
    creatorContacts: z
      .array(ContactInformationSchema)
      .meta({
        description:
          'Optional contact information for the creator of this product. (buyer-readonly)',
      })
      .exactOptional(),
    creatorRole: z
      .string()
      .meta({
        description: 'The role that created the offer. Set to BUYER for buyer initiated offers.',
      })
      .exactOptional(),
    deliveryControl: DeliveryControlSchema.meta({
      description:
        'The set of fields around delivery control that are interesting for a buyer to see but are non-negotiable. These are set by the publisher. This message is assigned an id of 100 since some day we would want to model this as a protobuf extension.',
    }).exactOptional(),
    flightEndTimeMs: z
      .string()
      .meta({ description: 'The proposed end time for the deal (ms since epoch) (buyer-readonly)' })
      .exactOptional(),
    flightStartTimeMs: z
      .string()
      .meta({
        description:
          'Inventory availability dates. (times are in ms since epoch) The granularity is generally in the order of seconds. (buyer-readonly)',
      })
      .exactOptional(),
    hasCreatorSignedOff: z
      .boolean()
      .meta({
        description:
          'If the creator has already signed off on the product, then the buyer can finalize the deal by accepting the product as is. When copying to a proposal, if any of the terms are changed, then auto_finalize is automatically set to false.',
      })
      .exactOptional(),
    inventorySource: z
      .string()
      .meta({
        description: 'What exchange will provide this inventory (readonly, except on create).',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#product')
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#product".',
      })
      .exactOptional(),
    labels: z
      .array(MarketplaceLabelSchema)
      .meta({ description: 'Optional List of labels for the product (optional, buyer-readonly).' })
      .exactOptional(),
    lastUpdateTimeMs: z
      .string()
      .meta({ description: 'Time of last update in ms. since epoch (readonly)' })
      .exactOptional(),
    legacyOfferId: z
      .string()
      .meta({ description: 'Optional legacy offer id if this offer is a preferred deal offer.' })
      .exactOptional(),
    marketplacePublisherProfileId: z
      .string()
      .meta({
        description:
          'Marketplace publisher profile Id. This Id differs from the regular publisher_profile_id in that 1. This is a new id, the old Id will be deprecated in 2017. 2. This id uniquely identifies a publisher profile by itself.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name for this product as set by the seller. (buyer-readonly)' })
      .exactOptional(),
    privateAuctionId: z
      .string()
      .meta({
        description: 'Optional private auction id if this offer is a private auction offer.',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The unique id for the product (readonly)' })
      .exactOptional(),
    publisherProfileId: z
      .string()
      .meta({
        description:
          'Id of the publisher profile for a given seller. A (seller.account_id, publisher_profile_id) pair uniquely identifies a publisher profile. Buyers can call the PublisherProfiles::List endpoint to get a list of publisher profiles for a given seller.',
      })
      .exactOptional(),
    publisherProvidedForecast: PublisherProvidedForecastSchema.meta({
      description: 'Publisher self-provided forecast information.',
    }).exactOptional(),
    revisionNumber: z
      .string()
      .meta({ description: 'The revision number of the product. (readonly)' })
      .exactOptional(),
    seller: SellerSchema.meta({
      description:
        'Information about the seller that created this product (readonly, except on create)',
    }).exactOptional(),
    sharedTargetings: z
      .array(SharedTargetingSchema)
      .meta({
        description:
          'Targeting that is shared between the buyer and the seller. Each targeting criteria has a specified key and for each key there is a list of inclusion value or exclusion values. (buyer-readonly)',
      })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'The state of the product. (buyer-readonly)' })
      .exactOptional(),
    syndicationProduct: z
      .string()
      .meta({
        description:
          'The syndication product associated with the deal. (readonly, except on create)',
      })
      .exactOptional(),
    terms: DealTermsSchema.meta({
      description: 'The negotiable terms of the deal (buyer-readonly)',
    }).exactOptional(),
    webPropertyCode: z
      .string()
      .meta({
        description:
          'The web property code for the seller. This field is meant to be copied over as is when creating deals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A product is segment of inventory that a seller wishes to sell. It is associated with certain terms and targeting information which helps buyer know more about the inventory. Each field in a product can have one of the following setting:\n\n(readonly) - It is an error to try and set this field. (buyer-readonly) - Only the seller can set this field. (seller-readonly) - Only the buyer can set this field. (updatable) - The field is updatable at all times by either buyer or the seller.',
  })

export type Product = z.infer<typeof ProductSchema>

export const GetOffersResponseSchema = z.object({
  products: z
    .array(ProductSchema)
    .meta({ description: 'The returned list of products.' })
    .exactOptional(),
})

export type GetOffersResponse = z.infer<typeof GetOffersResponseSchema>

export const GetOrderDealsResponseSchema = z.object({
  deals: z
    .array(MarketplaceDealSchema)
    .meta({ description: 'List of deals for the proposal' })
    .exactOptional(),
})

export type GetOrderDealsResponse = z.infer<typeof GetOrderDealsResponseSchema>

export const GetOrderNotesResponseSchema = z.object({
  notes: z
    .array(MarketplaceNoteSchema)
    .meta({
      description:
        'The list of matching notes. The notes for a proposal are ordered from oldest to newest. If the notes span multiple proposals, they will be grouped by proposal, with the notes for the most recently modified proposal appearing first.',
    })
    .exactOptional(),
})

export type GetOrderNotesResponse = z.infer<typeof GetOrderNotesResponseSchema>

export const GetOrdersResponseSchema = z.object({
  proposals: z
    .array(ProposalSchema)
    .meta({ description: 'The list of matching proposals.' })
    .exactOptional(),
})

export type GetOrdersResponse = z.infer<typeof GetOrdersResponseSchema>

export const MobileApplicationSchema = z.object({
  appStore: z.string().exactOptional(),
  externalAppId: z.string().exactOptional(),
})

export type MobileApplication = z.infer<typeof MobileApplicationSchema>

export const PublisherProfileApiProtoSchema = z.object({
  audience: z
    .string()
    .meta({ description: 'Publisher provided info on its audience.' })
    .exactOptional(),
  buyerPitchStatement: z
    .string()
    .meta({ description: 'A pitch statement for the buyer' })
    .exactOptional(),
  directContact: z
    .string()
    .meta({ description: 'Direct contact for the publisher profile.' })
    .exactOptional(),
  exchange: z
    .string()
    .meta({
      description: 'Exchange where this publisher profile is from. E.g. AdX, Rubicon etc...',
    })
    .exactOptional(),
  forecastInventory: z.string().exactOptional(),
  googlePlusLink: z
    .string()
    .meta({ description: "Link to publisher's Google+ page." })
    .exactOptional(),
  isParent: z
    .boolean()
    .meta({
      description:
        'True, if this is the parent profile, which represents all domains owned by the publisher.',
    })
    .exactOptional(),
  isPublished: z
    .boolean()
    .meta({ description: 'True, if this profile is published. Deprecated for state.' })
    .exactOptional(),
  kind: z
    .string()
    .default('adexchangebuyer#publisherProfileApiProto')
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#publisherProfileApiProto".',
    })
    .exactOptional(),
  logoUrl: z
    .string()
    .meta({ description: 'The url to the logo for the publisher.' })
    .exactOptional(),
  mediaKitLink: z
    .string()
    .meta({ description: 'The url for additional marketing and sales materials.' })
    .exactOptional(),
  name: z.string().exactOptional(),
  overview: z.string().meta({ description: 'Publisher provided overview.' }).exactOptional(),
  profileId: z
    .int32()
    .meta({
      description:
        'The pair of (seller.account_id, profile_id) uniquely identifies a publisher profile for a given publisher.',
    })
    .exactOptional(),
  programmaticContact: z
    .string()
    .meta({ description: 'Programmatic contact for the publisher profile.' })
    .exactOptional(),
  publisherAppIds: z
    .array(z.string())
    .meta({
      description:
        'The list of app IDs represented in this publisher profile. Empty if this is a parent profile. Deprecated in favor of publisher_app.',
    })
    .exactOptional(),
  publisherApps: z
    .array(MobileApplicationSchema)
    .meta({
      description:
        'The list of apps represented in this publisher profile. Empty if this is a parent profile.',
    })
    .exactOptional(),
  publisherDomains: z
    .array(z.string())
    .meta({
      description:
        'The list of domains represented in this publisher profile. Empty if this is a parent profile.',
    })
    .exactOptional(),
  publisherProfileId: z
    .string()
    .meta({ description: 'Unique Id for publisher profile.' })
    .exactOptional(),
  publisherProvidedForecast: PublisherProvidedForecastSchema.meta({
    description: 'Publisher provided forecasting information.',
  }).exactOptional(),
  rateCardInfoLink: z.string().meta({ description: 'Link to publisher rate card' }).exactOptional(),
  samplePageLink: z
    .string()
    .meta({ description: 'Link for a sample content page.' })
    .exactOptional(),
  seller: SellerSchema.meta({ description: 'Seller of the publisher profile.' }).exactOptional(),
  state: z.string().meta({ description: 'State of the publisher profile.' }).exactOptional(),
  topHeadlines: z
    .array(z.string())
    .meta({ description: 'Publisher provided key metrics and rankings.' })
    .exactOptional(),
})

export type PublisherProfileApiProto = z.infer<typeof PublisherProfileApiProtoSchema>

export const GetPublisherProfilesByAccountIdResponseSchema = z.object({
  profiles: z
    .array(PublisherProfileApiProtoSchema)
    .meta({ description: 'Profiles for the requested publisher' })
    .exactOptional(),
})

export type GetPublisherProfilesByAccountIdResponse = z.infer<
  typeof GetPublisherProfilesByAccountIdResponseSchema
>

export const PerformanceReportSchema = z
  .object({
    bidRate: z
      .number()
      .meta({ description: 'The number of bid responses with an ad.' })
      .exactOptional(),
    bidRequestRate: z
      .number()
      .meta({ description: 'The number of bid requests sent to your bidder.' })
      .exactOptional(),
    calloutStatusRate: z
      .array(z.any())
      .meta({
        description:
          'Rate of various prefiltering statuses per match. Please refer to the callout-status-codes.txt file for different statuses.',
      })
      .exactOptional(),
    cookieMatcherStatusRate: z
      .array(z.any())
      .meta({ description: 'Average QPS for cookie matcher operations.' })
      .exactOptional(),
    creativeStatusRate: z
      .array(z.any())
      .meta({
        description:
          'Rate of ads with a given status. Please refer to the creative-status-codes.txt file for different statuses.',
      })
      .exactOptional(),
    filteredBidRate: z
      .number()
      .meta({
        description:
          'The number of bid responses that were filtered due to a policy violation or other errors.',
      })
      .exactOptional(),
    hostedMatchStatusRate: z
      .array(z.any())
      .meta({ description: 'Average QPS for hosted match operations.' })
      .exactOptional(),
    inventoryMatchRate: z
      .number()
      .meta({ description: 'The number of potential queries based on your pretargeting settings.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adexchangebuyer#performanceReport')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    latency50thPercentile: z
      .number()
      .meta({
        description:
          'The 50th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      })
      .exactOptional(),
    latency85thPercentile: z
      .number()
      .meta({
        description:
          'The 85th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      })
      .exactOptional(),
    latency95thPercentile: z
      .number()
      .meta({
        description:
          'The 95th percentile round trip latency(ms) as perceived from Google servers for the duration period covered by the report.',
      })
      .exactOptional(),
    noQuotaInRegion: z
      .number()
      .meta({ description: 'Rate of various quota account statuses per quota check.' })
      .exactOptional(),
    outOfQuota: z
      .number()
      .meta({ description: 'Rate of various quota account statuses per quota check.' })
      .exactOptional(),
    pixelMatchRequests: z
      .number()
      .meta({ description: 'Average QPS for pixel match requests from clients.' })
      .exactOptional(),
    pixelMatchResponses: z
      .number()
      .meta({ description: 'Average QPS for pixel match responses from clients.' })
      .exactOptional(),
    quotaConfiguredLimit: z
      .number()
      .meta({ description: 'The configured quota limits for this account.' })
      .exactOptional(),
    quotaThrottledLimit: z
      .number()
      .meta({ description: 'The throttled quota limits for this account.' })
      .exactOptional(),
    region: z.string().meta({ description: 'The trading location of this data.' }).exactOptional(),
    successfulRequestRate: z
      .number()
      .meta({
        description:
          'The number of properly formed bid responses received by our servers within the deadline.',
      })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The unix timestamp of the starting time of this performance data.' })
      .exactOptional(),
    unsuccessfulRequestRate: z
      .number()
      .meta({
        description:
          'The number of bid responses that were unsuccessful due to timeouts, incorrect formatting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration data for an Ad Exchange performance report list.' })

export type PerformanceReport = z.infer<typeof PerformanceReportSchema>

export const PerformanceReportListSchema = z
  .object({
    kind: z
      .string()
      .default('adexchangebuyer#performanceReportList')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    performanceReport: z
      .array(PerformanceReportSchema)
      .meta({ description: 'A list of performance reports relevant for the account.' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration data for an Ad Exchange performance report list.' })

export type PerformanceReportList = z.infer<typeof PerformanceReportListSchema>

export const PretargetingConfigSchema = z.object({
  billingId: z
    .string()
    .meta({
      description:
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
    })
    .exactOptional(),
  configId: z
    .string()
    .meta({
      description:
        'The config id; generated automatically. Leave this field blank for insert requests.',
    })
    .exactOptional(),
  configName: z
    .string()
    .meta({ description: 'The name of the config. Must be unique. Required for all requests.' })
    .exactOptional(),
  creativeType: z
    .array(z.string())
    .meta({
      description:
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
    })
    .exactOptional(),
  dimensions: z
    .array(
      z.object({
        height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
        width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
      }),
    )
    .meta({
      description:
        'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
    })
    .exactOptional(),
  excludedContentLabels: z
    .array(z.string())
    .meta({
      description:
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
    })
    .exactOptional(),
  excludedGeoCriteriaIds: z
    .array(z.string())
    .meta({ description: 'Requests containing any of these geo criteria ids will not match.' })
    .exactOptional(),
  excludedPlacements: z
    .array(
      z.object({
        token: z
          .string()
          .meta({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          })
          .exactOptional(),
        type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Requests containing any of these placements will not match.' })
    .exactOptional(),
  excludedUserLists: z
    .array(z.string())
    .meta({ description: 'Requests containing any of these users list ids will not match.' })
    .exactOptional(),
  excludedVerticals: z
    .array(z.string())
    .meta({
      description:
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
    })
    .exactOptional(),
  geoCriteriaIds: z
    .array(z.string())
    .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
    .exactOptional(),
  isActive: z
    .boolean()
    .meta({ description: 'Whether this config is active. Required for all requests.' })
    .exactOptional(),
  kind: z
    .string()
    .default('adexchangebuyer#pretargetingConfig')
    .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".' })
    .exactOptional(),
  languages: z
    .array(z.string())
    .meta({ description: 'Request containing any of these language codes will match.' })
    .exactOptional(),
  maximumQps: z
    .string()
    .meta({
      description:
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
    })
    .exactOptional(),
  minimumViewabilityDecile: z
    .int32()
    .meta({
      description:
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
    })
    .exactOptional(),
  mobileCarriers: z
    .array(z.string())
    .meta({
      description:
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
    })
    .exactOptional(),
  mobileDevices: z
    .array(z.string())
    .meta({
      description:
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
    })
    .exactOptional(),
  mobileOperatingSystemVersions: z
    .array(z.string())
    .meta({
      description:
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
    })
    .exactOptional(),
  placements: z
    .array(
      z.object({
        token: z
          .string()
          .meta({
            description:
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          })
          .exactOptional(),
        type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Requests containing any of these placements will match.' })
    .exactOptional(),
  platforms: z
    .array(z.string())
    .meta({
      description:
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
    })
    .exactOptional(),
  supportedCreativeAttributes: z
    .array(z.string())
    .meta({
      description:
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
    })
    .exactOptional(),
  userIdentifierDataRequired: z
    .array(z.string())
    .meta({
      description:
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
    })
    .exactOptional(),
  userLists: z
    .array(z.string())
    .meta({ description: 'Requests containing any of these user list ids will match.' })
    .exactOptional(),
  vendorTypes: z
    .array(z.string())
    .meta({
      description:
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
    })
    .exactOptional(),
  verticals: z
    .array(z.string())
    .meta({ description: 'Requests containing any of these vertical ids will match.' })
    .exactOptional(),
  videoPlayerSizes: z
    .array(
      z.object({
        aspectRatio: z
          .string()
          .meta({
            description:
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          })
          .exactOptional(),
        minHeight: z
          .string()
          .meta({
            description:
              'The minimum player height in pixels. Leave this field blank to match any player height.',
          })
          .exactOptional(),
        minWidth: z
          .string()
          .meta({
            description:
              'The minimum player width in pixels. Leave this field blank to match any player width.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description: 'Video requests satisfying any of these player size constraints will match.',
    })
    .exactOptional(),
})

export type PretargetingConfig = z.infer<typeof PretargetingConfigSchema>

export const PretargetingConfigListSchema = z.object({
  items: z
    .array(PretargetingConfigSchema)
    .meta({ description: 'A list of pretargeting configs' })
    .exactOptional(),
  kind: z
    .string()
    .default('adexchangebuyer#pretargetingConfigList')
    .meta({ description: 'Resource type.' })
    .exactOptional(),
})

export type PretargetingConfigList = z.infer<typeof PretargetingConfigListSchema>

export const UpdatePrivateAuctionProposalRequestSchema = z.object({
  externalDealId: z
    .string()
    .meta({ description: 'The externalDealId of the deal to be updated.' })
    .exactOptional(),
  note: MarketplaceNoteSchema.meta({ description: 'Optional note to be added.' }).exactOptional(),
  proposalRevisionNumber: z
    .string()
    .meta({ description: 'The current revision number of the proposal to be updated.' })
    .exactOptional(),
  updateAction: z
    .string()
    .meta({ description: 'The proposed action on the private auction proposal.' })
    .exactOptional(),
})

export type UpdatePrivateAuctionProposalRequest = z.infer<
  typeof UpdatePrivateAuctionProposalRequestSchema
>

export const AltParamsSchema = z.literal('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: AccountsListSchema,
})

export const getAccountsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: AccountSchema,
})

export const putAccountsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    confirmUnsafeAccountChange: z.stringbool().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const patchAccountsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    confirmUnsafeAccountChange: z.stringbool().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getBillinginfoHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: BillingInfoListSchema,
})

export const getBillinginfoAccountIdHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: BillingInfoSchema,
})

export const getBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), billingId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: BudgetSchema,
})

export const putBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), billingId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: BudgetSchema,
  response: BudgetSchema,
})

export const patchBillinginfoAccountIdBillingIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), billingId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: BudgetSchema,
  response: BudgetSchema,
})

export const getCreativesHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    accountId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    buyerCreativeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dealsStatusFilter: z
      .enum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    openAuctionStatusFilter: z
      .enum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'])
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: CreativesListSchema,
})

export const postCreativesHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: CreativeSchema,
  response: CreativeSchema,
})

export const getCreativesAccountIdBuyerCreativeIdHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    buyerCreativeId: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: CreativeSchema,
})

export const postCreativesAccountIdBuyerCreativeIdAddDealDealIdHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    buyerCreativeId: z.string(),
    dealId: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const getCreativesAccountIdBuyerCreativeIdListDealsHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    buyerCreativeId: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: CreativeDealIdsSchema,
})

export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealIdHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    buyerCreativeId: z.string(),
    dealId: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const getPerformancereportHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    accountId: z.string(),
    endDateTime: z.string(),
    startDateTime: z.string(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PerformanceReportListSchema,
})

export const getPretargetingconfigsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: PretargetingConfigListSchema,
})

export const postPretargetingconfigsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const getPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), configId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: PretargetingConfigSchema,
})

export const putPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), configId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const deletePretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), configId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const patchPretargetingconfigsAccountIdConfigIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), configId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: PretargetingConfigSchema,
  response: PretargetingConfigSchema,
})

export const postPrivateauctionPrivateAuctionIdUpdateproposalHandler = defineHandler({
  param: z.object({ privateAuctionId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: UpdatePrivateAuctionProposalRequestSchema,
})

export const getProductsSearchHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    pqlQuery: z.string().exactOptional(),
  }),
  response: GetOffersResponseSchema,
})

export const getProductsProductIdHandler = defineHandler({
  param: z.object({ productId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: ProductSchema,
})

export const postProposalsInsertHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: CreateOrdersRequestSchema,
  response: CreateOrdersResponseSchema,
})

export const getProposalsSearchHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    pqlQuery: z.string().exactOptional(),
  }),
  response: GetOrdersResponseSchema,
})

export const getProposalsProposalIdHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: ProposalSchema,
})

export const getProposalsProposalIdDealsHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    pqlQuery: z.string().exactOptional(),
  }),
  response: GetOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsDeleteHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: DeleteOrderDealsRequestSchema,
  response: DeleteOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsInsertHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: AddOrderDealsRequestSchema,
  response: AddOrderDealsResponseSchema,
})

export const postProposalsProposalIdDealsUpdateHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: EditAllOrderDealsRequestSchema,
  response: EditAllOrderDealsResponseSchema,
})

export const getProposalsProposalIdNotesHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    pqlQuery: z.string().exactOptional(),
  }),
  response: GetOrderNotesResponseSchema,
})

export const postProposalsProposalIdNotesInsertHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: AddOrderNotesRequestSchema,
  response: AddOrderNotesResponseSchema,
})

export const postProposalsProposalIdSetupcompleteHandler = defineHandler({
  param: z.object({ proposalId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const putProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: z.object({
    proposalId: z.string(),
    revisionNumber: z.string(),
    updateAction: z.enum([
      'accept',
      'cancel',
      'propose',
      'proposeAndAccept',
      'unknownAction',
      'updateNonTerms',
    ]),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: ProposalSchema,
  response: ProposalSchema,
})

export const patchProposalsProposalIdRevisionNumberUpdateActionHandler = defineHandler({
  param: z.object({
    proposalId: z.string(),
    revisionNumber: z.string(),
    updateAction: z.enum([
      'accept',
      'cancel',
      'propose',
      'proposeAndAccept',
      'unknownAction',
      'updateNonTerms',
    ]),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: ProposalSchema,
  response: ProposalSchema,
})

export const getPublisherAccountIdProfilesHandler = defineHandler({
  param: z.object({
    accountId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: GetPublisherProfilesByAccountIdResponseSchema,
})
