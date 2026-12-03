import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptClaimTypeSchema = z
  .enum(['REFUND', 'REFUND_WITH_RETURN', 'PARTIAL_REFUND', 'REFUND_WITH_RETURN_SHIPMENT_LABEL'])
  .meta({ description: 'The refund type proposed by the merchant for the dispute.' })

export type AcceptClaimType = z.infer<typeof AcceptClaimTypeSchema>

export const AcceptClaimTypeListSchema = z
  .array(AcceptClaimTypeSchema)
  .min(1)
  .max(10)
  .meta({ description: 'The types of refund the merchant can provide the customer.' })

export type AcceptClaimTypeList = z.infer<typeof AcceptClaimTypeListSchema>

export const AcceptClaimResponseOptionsSchema = z
  .object({ accept_claim_types: AcceptClaimTypeListSchema.exactOptional() })
  .meta({ description: 'The allowed response options when the merchant is accepting the claim.' })

export type AcceptClaimResponseOptions = z.infer<typeof AcceptClaimResponseOptionsSchema>

export const AcceptOfferSchema = z
  .object({
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A customer request to accept the offer made by the merchant.' })

export type AcceptOffer = z.infer<typeof AcceptOfferSchema>

export const AcknowledgementTypeSchema = z
  .enum([
    'ITEM_RECEIVED',
    'ITEM_NOT_RECEIVED',
    'DAMAGED',
    'EMPTY_PACKAGE_OR_DIFFERENT',
    'MISSING_ITEMS',
  ])
  .meta({
    description:
      'The type of acknowledgement allowed for the merchant after the customer has returned the item. The merchant can update whether the item was received and is as expected or if the item was not received.',
    readOnly: true,
  })

export type AcknowledgementType = z.infer<typeof AcknowledgementTypeSchema>

export const AcknowledgementTypeListSchema = z
  .array(AcknowledgementTypeSchema)
  .min(1)
  .max(10)
  .meta({ description: 'The types of response when the merchant acknowledges a returned item.' })

export type AcknowledgementTypeList = z.infer<typeof AcknowledgementTypeListSchema>

export const AcknowledgeReturnItemResponseOptionsSchema = z
  .object({ acknowledgement_types: AcknowledgementTypeListSchema.exactOptional() })
  .meta({
    description:
      'The allowed response options when the seller acknowledges that the buyer has returned an item for the dispute.',
  })

export type AcknowledgeReturnItemResponseOptions = z.infer<
  typeof AcknowledgeReturnItemResponseOptionsSchema
>

export const ActionInfoSchema = z
  .object({
    action: z
      .enum([
        'ACKNOWLEDGE_RETURN_ITEM',
        'ACCEPT_CLAIM',
        'PROVIDE_EVIDENCE',
        'APPEAL',
        'CANCEL',
        'CHANGE_REASON',
        'ESCALATE',
      ])
      .meta({ description: 'The action for which the evidence was requested or submitted.' })
      .exactOptional(),
    response_option: z
      .string()
      .regex(/^[A-Z_]+$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The response option for the corresponding action. Possible values:<ul><li><a href="/docs/api/customer-disputes/v1/#definition-acknowledgement_type">Acknowledgement Types</a></li><li><a href="/docs/api/customer-disputes/v1/#definition-response-accept_claim_type">Accept Claim types</a></li></ul>.',
      })
      .exactOptional(),
    mandatory: z
      .boolean()
      .meta({
        description:
          'Indicates whether the evidence is mandatory for the corresponding action and response option.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The extended properties for a evidence. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory.',
  })

export type ActionInfo = z.infer<typeof ActionInfoSchema>

export const AddressDetailsSchema = z
  .object({
    street_number: z.string().max(100).meta({ description: 'The street number.' }).exactOptional(),
    street_name: z
      .string()
      .max(100)
      .meta({ description: 'The street name. Just `Drury` in `Drury Lane`.' })
      .exactOptional(),
    street_type: z
      .string()
      .max(100)
      .meta({
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      })
      .exactOptional(),
    delivery_service: z
      .string()
      .max(100)
      .meta({
        description: 'The delivery service. Post office box, bag number, or post office name.',
      })
      .exactOptional(),
    building_name: z
      .string()
      .max(100)
      .meta({
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      })
      .exactOptional(),
    sub_building: z
      .string()
      .max(100)
      .meta({
        description:
          'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  })

export type AddressDetails = z.infer<typeof AddressDetailsSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressPortableSchema = z
  .object({
    address_line_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      })
      .exactOptional(),
    address_line_2: z
      .string()
      .max(300)
      .meta({
        description: 'The second line of the address. For example, suite or apartment number.',
      })
      .exactOptional(),
    address_line_3: z
      .string()
      .max(100)
      .meta({
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      })
      .exactOptional(),
    admin_area_4: z
      .string()
      .max(100)
      .meta({
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      })
      .exactOptional(),
    admin_area_3: z
      .string()
      .max(100)
      .meta({
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      })
      .exactOptional(),
    admin_area_2: z
      .string()
      .max(120)
      .meta({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' })
      .exactOptional(),
    admin_area_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      })
      .exactOptional(),
    postal_code: z
      .string()
      .max(60)
      .meta({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      })
      .exactOptional(),
    country_code: CountryCodeSchema,
    address_details: AddressDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  })

export type AddressPortable = z.infer<typeof AddressPortableSchema>

export const AdjudicateSchema = z
  .object({
    adjudication_outcome: z
      .enum(['BUYER_FAVOR', 'SELLER_FAVOR'])
      .meta({ description: 'The outcome of the adjudication.' }),
  })
  .meta({
    description: "A request to settle a dispute in either the customer's or merchant's favor.",
  })

export type Adjudicate = z.infer<typeof AdjudicateSchema>

export const AdjudicationTypeSchema = z
  .enum(['DENY_BUYER', 'PAYOUT_TO_BUYER', 'PAYOUT_TO_SELLER', 'RECOVER_FROM_SELLER'])
  .meta({ description: 'The type of adjudication.' })

export type AdjudicationType = z.infer<typeof AdjudicationTypeSchema>

export const DateTimeSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
  .meta({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const AdjudicationReasonSchema = z
  .enum([
    'AMOUNT_DIFFERENCE_EXPECTED_DUE_TO_FEES',
    'BILLING_AGREEMENT_CHANGE_DISCLOSED',
    'BILLING_AGREEMENT_CHANGE_NOT_DISCLOSED',
    'BILLING_AGREEMENT_DATE_CHANGE_DISCLOSED',
    'BILLING_AGREEMENT_DATE_CHANGE_NOT_DISCLOSED',
    'BUYER_ATTEMPTED_RETURN',
    'BUYER_BILLED_ONLY_ONCE',
    'BUYER_CANCELLED_CASE',
    'BUYER_CANCELLED_SERVICE',
    'BUYER_FAILED_TO_DESCRIBE_ISSUE',
    'BUYER_HAS_POSSESSION_OF_THE_MERCHANDISE_OR_SERVICE',
    'BUYER_MADE_NO_ATTEMPT_TO_RESOLVE_WITH_SELLER',
    'BUYER_NOT_IN_POSSESSION_OF_ITEM_TO_RETURN',
    'BUYER_PROVIDED_CREDIT_RECEIPT',
    'BUYER_RECEIVED_DUPLICATE_REFUND',
    'CANCELLED_PER_TERMS_OF_BILLING_AGREEMENT',
    'CARD_NOT_STOLEN',
    'CARD_NOT_STOLEN_BEFORE_AUTH',
    'CUSTOMER_RECOGNIZES_TRANSACTION',
    'DECISION_BASED_ON_AVAILABLE_INFORMATION',
    'DELIVERY_AFTER_EXPECTED_DELIVERY_DATE',
    'DELIVERY_DUE_WITHIN_EXPECTED_DELIVERY_DATE',
    'DELIVERY_OR_SERVICE_REFUSED',
    'DOCUMENTATION_MATCHES_AMOUNT_CHARGED',
    'DOCUMENTATION_MATCHES_AMOUNT_IN_PAYPAL_ACCOUNT',
    'DUPLICATE_ADD_FUNDS',
    'EFFORTLESS_SELLER_PROTECTION',
    'IN_PERSON_DELIVERY',
    'INELIGIBLE_BUYER_PROTECTION_POLICY',
    'INELIGIBLE_SELLER_PROTECTION_POLICY',
    'INQUIRY_OFFER_ITEM_REPLACED',
    'INQUIRY_OFFER_PARTIAL_REFUND',
    'INQUIRY_OFFER_REFUND_WITH_ITEM_RETURN',
    'INQUIRY_OFFER_REFUND_WITH_REPLACEMENT',
    'INVALID_APPEAL_REASON',
    'INVALID_CHARGEBACK_SELLER_FAVOUR',
    'INVALID_DELIVERY_PROOF',
    'INVALID_DELIVERY_PROOF_SIGNATURE',
    'INVALID_DOCUMENTATION',
    'INVALID_PROOF_OF_SHIPMENT',
    'INVALID_REFUND_PROOF',
    'INVALID_RETURN_DELIVERY_NO_SIGNATURE_PROOF',
    'INVALID_RETURN_DELIVERY_PROOF',
    'INVALID_TRACKING',
    'ITEM_ALTERED_REPAIRED',
    'ITEM_NOT_AS_ADVERTISED',
    'ITEM_NOT_AS_DESCRIBED',
    'ITEM_NOT_DAMAGED',
    'ITEM_NOT_DELIVERED',
    'ITEM_NOT_RETURNED_TO_SELLER',
    'ITEM_NOT_SHIPPED',
    'ITEM_OF_DIFFERENT_QUALITY_OR_QUANTITY',
    'ITEM_OUT_OF_STOCK_AND_NOT_DELIVERED',
    'ITEM_RETURNED_TO_SELLER',
    'ITEM_SERVICE_MISREPRESENTED',
    'ITEM_SERVICE_NOT_MISREPRESENTED',
    'ITEM_SERVICE_RECEIVED_BY_BUYER',
    'ITEM_SOLD_AS_DESCRIBED',
    'ITEM_VALUE_UNAFFECTED',
    'MULTIPLE_APPEALS_WITH_SAME_REASON',
    'NO_DOCUMENTATION_FROM_BUYER',
    'NO_DOCUMENTATION_SUPPORTING_DUE_OF_CREDIT',
    'NO_PROOF_OF_DELIVERY',
    'NO_PROOF_OF_DELIVERY_INTANGIBLE',
    'NO_PROTECTION_FOR_DIGITAL_GOODS_SERVICE',
    'NO_RESPONSE_FROM_BUYER',
    'NO_RESPONSE_FROM_BUYER_FOR_ADDITIONAL_INFO_REQUEST',
    'NO_SELLER_RESPONSE',
    'NO_SELLER_RESPONSE_FOR_ADDITIONAL_INFO_REQUEST',
    'NO_VALID_SHIPMENT_PROOF',
    'NOT_A_BILLING_ERROR',
    'NOT_AN_UNAUTHORIZED_TRANSACTION',
    'NOT_DUPLICATE_FUNDS_ADDED_ONCE',
    'NOT_DUPLICATE_FUNDS_WITHDRAWN_ONCE',
    'NOT_SHIPPED_TO_CORRECT_ADDRESS',
    'PARTIAL_REFUND_ISSUED_FOR_MISSING_ITEMS',
    'PARTIAL_REFUND_OFFER_ACCEPTED',
    'PAYMENT_REVERSED_ALREADY',
    'POS_SUBMITTED_INSTEAD_OF_POD',
    'PREAUTH_INSTALLMENT_DUE',
    'PROOF_OF_BILLING_AFTER_CANCELLATION_ACCEPTED',
    'PROOF_OF_DUPLICATE_DENIED_OR_INSUFFICIENT',
    'PROOF_OF_INCORRECT_TRANSACTION_AMOUNT_ACCEPTED',
    'PROOF_OF_PAID_BY_OTHER_MEANS_NOT_SUBMITTED',
    'PROOF_OF_TRACKING_NOT_SUBMITTED',
    'PROTECTED_BY_PAYPAL',
    'REPRESENTED_BY_PAYPAL',
    'SELLER_ACCEPTED_MULTIPLE_PAYMENTS',
    'SELLER_AGREED_REFUND_WITHOUT_RETURN',
    'SELLER_AGREED_TO_ISSUE_CREDIT',
    'SELLER_ISSUED_CREDIT_TO_BUYER',
    'SELLER_ISSUED_REFUND',
    'SELLER_NOT_REACHABLE',
    'SELLER_RECEIVED_PAYMENT_TWICE_OR_FOR_REPLACEMENT',
    'SELLER_REFUSED_REFUND',
    'SELLER_REFUSED_RETURN',
    'SELLER_SURCHARGED_BUYER',
    'SERVICE_NOT_COMPLETED_AS_AGREED',
    'SHIPPING_COMPANY_WONT_SHIP',
    'TRACKING_PROOF_NOT_ENOUGH',
    'TRANSACTION_AUTHORIZED_BY_CARDHOLDER',
    'TRANSACTION_CANCELLED_AFTER_AUTHORIZATION_DATE',
    'TRANSACTION_CANCELLED_BEFORE_SHIPMENT_SERVICE_DATE',
    'TRANSACTION_MATCHES_BUYER_SPENDING_PATTERN',
    'TRANSACTION_PROCESSED_CORRECTLY',
    'TRUSTED_BUYER_PAYOUT',
    'UNUSED_SHIPPING_LABEL',
    'VALID_PROOF_OF_DELIVERY',
    'VALID_PROOF_OF_DELIVERY_WITH_SIGNATURE',
    'VALID_PROOF_OF_REFUND',
    'VALID_PROOF_SUPPORTING_CLAIM',
    'VALID_RETURN_DELIVERY_PROOF',
    'VALID_RETURN_DELIVERY_PROOF_WITH_SIGNATURE',
    'VALID_SHIPMENT_PROOF',
    'VALUE_AFFECTED_SIGNIFICANTLY',
    'PROTECTION_POLICY_APPLIES',
    'SNAD_DELAYED_FILING',
    'FUNDS_TRANSFERRED_TO_INCORRECT_RECIPIENT',
  ])
  .meta({ description: 'The reason for the adjudication type.' })

export type AdjudicationReason = z.infer<typeof AdjudicationReasonSchema>

export const DisputeLifecycleStageSchema = z
  .enum(['INQUIRY', 'CHARGEBACK', 'PRE_ARBITRATION', 'ARBITRATION'])
  .meta({ description: 'The stage in the dispute lifecycle.', readOnly: true })

export type DisputeLifecycleStage = z.infer<typeof DisputeLifecycleStageSchema>

export const AdjudicationSchema = z
  .object({
    type: AdjudicationTypeSchema.meta({ description: 'The type of adjudication.' }),
    adjudication_time: DateTimeSchema.meta({
      description:
        'The date and time when the adjudication was done, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
    reason: AdjudicationReasonSchema.meta({
      description: 'The reason for the adjudication type.',
    }).exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({
      description: 'The dispute life cycle stage during the adjudication.',
    }).exactOptional(),
  })
  .meta({ description: 'The Adjudication details for the dispute.' })

export type Adjudication = z.infer<typeof AdjudicationSchema>

export const AdjudicationListSchema = z
  .array(AdjudicationSchema)
  .min(1)
  .max(10)
  .meta({ description: 'The Teammate Adjudication details for the dispute.' })

export type AdjudicationList = z.infer<typeof AdjudicationListSchema>

export const AgreedRefundDetailsSchema = z
  .object({
    merchant_agreed_refund: z
      .boolean()
      .meta({ description: 'Indicates whether merchant has agreed to refund the buyer or not.' })
      .exactOptional(),
    merchant_agreed_refund_time: DateTimeSchema.meta({
      description:
        'The date and time proposed by merchant to provide the refund, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
  })
  .meta({ description: 'Details of Agreed Refund between customer and merchant.' })

export type AgreedRefundDetails = z.infer<typeof AgreedRefundDetailsSchema>

export const OfferTypeSchema = z
  .enum(['REFUND', 'REFUND_WITH_RETURN', 'REFUND_WITH_REPLACEMENT', 'REPLACEMENT_WITHOUT_REFUND'])
  .meta({ description: 'The merchant-proposed offer type for the dispute.' })

export type OfferType = z.infer<typeof OfferTypeSchema>

export const OfferTypeListSchema = z
  .array(OfferTypeSchema)
  .min(1)
  .max(10)
  .meta({ description: 'The types of offer the merchant can offer the customer.' })

export type OfferTypeList = z.infer<typeof OfferTypeListSchema>

export const MakeOfferResponseOptionsSchema = z
  .object({ offer_types: OfferTypeListSchema.exactOptional() })
  .meta({
    description: 'The allowed response options when the merchant makes offer to the customer.',
  })

export type MakeOfferResponseOptions = z.infer<typeof MakeOfferResponseOptionsSchema>

export const AllowedResponseOptionsSchema = z
  .object({
    acknowledge_return_item: AcknowledgeReturnItemResponseOptionsSchema.exactOptional(),
    accept_claim: AcceptClaimResponseOptionsSchema.exactOptional(),
    make_offer: MakeOfferResponseOptionsSchema.exactOptional(),
  })
  .meta({ description: 'The allowed response options for the buyer/seller update actions.' })

export type AllowedResponseOptions = z.infer<typeof AllowedResponseOptionsSchema>

export const CurrencyCodeSchema = z
  .string()
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const MoneySchema = z
  .object({
    currency_code: CurrencyCodeSchema,
    value: z
      .string()
      .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
      .max(32)
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
      }),
  })
  .meta({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })

export type Money = z.infer<typeof MoneySchema>

export const CryptocurrencySymbolSchema = z
  .enum(['BTC', 'ETH', 'BCH', 'LTC', 'PYUSD', 'LINK', 'SOL', 'MATIC'])
  .meta({
    description:
      'The cryptocurrency symbol or code ticker options. Assigned by liquidity providers and exchanges.',
  })

export type CryptocurrencySymbol = z.infer<typeof CryptocurrencySymbolSchema>

export const CryptocurrencyQuantitySchema = z
  .string()
  .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .min(1)
  .max(40)
  .meta({
    description:
      'The quantity of a cryptocurrency asset. This is a decimal number with a scale defined for each cryptocurrency by its founders. For example, Bitcoin (BTC) has 8 as its scale, Ethereum (ETH) has 18 as its scale. The PayPal Cryptocurrency platform handles the scale to 8 digits for Bitcoin. including its forks or offshoots, as well as Ethereum.',
  })

export type CryptocurrencyQuantity = z.infer<typeof CryptocurrencyQuantitySchema>

export const CryptocurrencySubunitsQuantitySchema = z
  .string()
  .regex(/^-?[0-9]+$/)
  .min(1)
  .max(81)
  .meta({
    description:
      "The quantity of a cryptocurrency asset in the currency's sub units.<br/>Amount is an integer in a string format.<br/>Floating point should be avoided to avoid precision errors. For example: <li>Bitcoin(BTC) has 8 decimals,</li> so 1 BTC will be represented as 100000000 (1 followed by 8 zeroes). <li>Ethereum(ETH) has 18 decimals,</li> so 1 ETH will be represented as 1000000000000000000 (1 followed by 18 zeroes).",
  })

export type CryptocurrencySubunitsQuantity = z.infer<typeof CryptocurrencySubunitsQuantitySchema>

export const CryptocurrencyDecimalsSchema = z
  .int()
  .min(0)
  .max(40)
  .meta({
    description:
      "The number of decimal digits supported by this cryptocurrency. For example, for Bitcoin this value is 8 because there are 10^8 satoshis in one Bitcoin and for Ethereum it's 18 since there are 10^18 wei in one Ether.",
  })

export type CryptocurrencyDecimals = z.infer<typeof CryptocurrencyDecimalsSchema>

export const CryptocurrencySchema = z
  .object({
    asset_symbol: CryptocurrencySymbolSchema,
    quantity: CryptocurrencyQuantitySchema,
    quantity_in_subunits: CryptocurrencySubunitsQuantitySchema.exactOptional(),
    decimals: CryptocurrencyDecimalsSchema.exactOptional(),
  })
  .meta({
    description:
      'The details needed to represent a specific cryptocurrency balance, such as its symbol and quantity.',
  })

export type Cryptocurrency = z.infer<typeof CryptocurrencySchema>

export const BuyerSchema = z
  .object({
    name: z
      .string()
      .regex(/^[^~!@#$%^*()_{}:|\t\n\/]+$/)
      .min(1)
      .max(2000)
      .meta({ description: "The customer's name." })
      .exactOptional(),
  })
  .meta({
    description:
      "The details for the customer who funds the payment. For example, the customer's first name, last name, and email address.",
  })

export type Buyer = z.infer<typeof BuyerSchema>

export const EmailAddressSchema = z
  .string()
  .regex(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const SellerSchema = z
  .object({
    email: EmailAddressSchema.meta({
      description: "The email address for the merchant's PayPal account.",
    }).exactOptional(),
    merchant_id: z
      .string()
      .regex(/^[0-9A-Za-z]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The PayPal account ID for the merchant.' })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[^~!@#$%^*()_{}:|\t\n\/]+$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The name of the merchant.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The details for the merchant who receives the funds and fulfills the order. For example, merchant ID, and contact email address.',
  })

export type Seller = z.infer<typeof SellerSchema>

export const DisputeReasonSchema = z
  .enum([
    'MERCHANDISE_OR_SERVICE_NOT_RECEIVED',
    'MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED',
    'UNAUTHORISED',
    'CREDIT_NOT_PROCESSED',
    'DUPLICATE_TRANSACTION',
    'INCORRECT_AMOUNT',
    'PAYMENT_BY_OTHER_MEANS',
    'CANCELED_RECURRING_BILLING',
    'PROBLEM_WITH_REMITTANCE',
    'OTHER',
  ])
  .meta({
    description:
      'The reason for the item-level dispute. For information about the required information for each dispute reason and associated evidence type, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
  })

export type DisputeReason = z.infer<typeof DisputeReasonSchema>

export const ItemTypeSchema = z
  .enum(['PRODUCT', 'SERVICE', 'BOOKING', 'DIGITAL_DOWNLOAD'])
  .meta({ description: 'The type of the item which has the issue.' })

export type ItemType = z.infer<typeof ItemTypeSchema>

export const ItemProductDetailsSchema = z.any()

export type ItemProductDetails = z.infer<typeof ItemProductDetailsSchema>

export const ItemServiceDetailsSchema = z.any()

export type ItemServiceDetails = z.infer<typeof ItemServiceDetailsSchema>

export const ItemBookingDetailsSchema = z.any()

export type ItemBookingDetails = z.infer<typeof ItemBookingDetailsSchema>

export const ItemDigitalDownloadDetailsSchema = z.any()

export type ItemDigitalDownloadDetails = z.infer<typeof ItemDigitalDownloadDetailsSchema>

export const ItemCancellationDetailsSchema = z.any()

export type ItemCancellationDetails = z.infer<typeof ItemCancellationDetailsSchema>

export const ItemAgreedRefundDetailsSchema = z.any()

export type ItemAgreedRefundDetails = z.infer<typeof ItemAgreedRefundDetailsSchema>

export const ItemInfoSchema = z
  .object({
    item_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
      })
      .exactOptional(),
    item_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The item name.' })
      .exactOptional(),
    item_description: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The item description.' })
      .exactOptional(),
    item_quantity: z
      .string()
      .regex(/^[1-9][0-9]{0,9}$/)
      .min(1)
      .max(10)
      .meta({ description: 'The count of the item in the dispute. Must be a whole number.' })
      .exactOptional(),
    partner_transaction_id: z
      .string()
      .regex(/^[A-Za-z0-9]+$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The ID of the transaction in the partner system. The partner transaction ID is returned at an item level because the partner might show different transactions for different items in the cart.',
      })
      .exactOptional(),
    reason: DisputeReasonSchema.exactOptional(),
    dispute_amount: MoneySchema.meta({
      description: 'The amount of the item in the dispute.',
      readOnly: true,
    }).exactOptional(),
    notes: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'Any notes provided with the item.' })
      .exactOptional(),
    item_type: ItemTypeSchema.exactOptional(),
    product_details: ItemProductDetailsSchema.exactOptional(),
    service_details: ItemServiceDetailsSchema.exactOptional(),
    booking_details: ItemBookingDetailsSchema.exactOptional(),
    digital_download_details: ItemDigitalDownloadDetailsSchema.exactOptional(),
    cancellation_details: ItemCancellationDetailsSchema.exactOptional(),
    agreed_refund_details: ItemAgreedRefundDetailsSchema.exactOptional(),
  })
  .meta({ description: 'The information for a purchased item in a disputed transaction.' })

export type ItemInfo = z.infer<typeof ItemInfoSchema>

export const ItemInfoListSchema = z
  .array(ItemInfoSchema)
  .min(1)
  .max(100)
  .meta({
    description: 'An array of items that were purchased as part of the transaction.',
    readOnly: true,
  })

export type ItemInfoList = z.infer<typeof ItemInfoListSchema>

export const PaymentProcessorSchema = z.any()

export type PaymentProcessor = z.infer<typeof PaymentProcessorSchema>

export const TransactionInfoSchema = z
  .object({
    buyer_transaction_id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID, as seen by the customer, for this transaction.' })
      .exactOptional(),
    seller_transaction_id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID, as seen by the merchant, for this transaction.' })
      .exactOptional(),
    reference_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID, as seen by the partner, for this transaction.' })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the transaction was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
    }).exactOptional(),
    transaction_status: z
      .enum([
        'COMPLETED',
        'UNCLAIMED',
        'DENIED',
        'FAILED',
        'HELD',
        'PENDING',
        'PARTIALLY_REFUNDED',
        'REFUNDED',
        'REVERSED',
        'CANCELLED',
      ])
      .meta({ description: 'The transaction status.' })
      .exactOptional(),
    gross_amount: MoneySchema.meta({
      description: 'The gross amount of the transaction.',
    }).exactOptional(),
    gross_asset: CryptocurrencySchema.meta({
      description: 'The gross asset of the transaction.',
    }).exactOptional(),
    invoice_number: z
      .string()
      .regex(/^[A-Za-z0-9:\-|]+$/)
      .min(1)
      .max(127)
      .meta({ description: 'The ID of the invoice for the payment.' })
      .exactOptional(),
    custom: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'A free-text field that is entered by the merchant during checkout.' })
      .exactOptional(),
    buyer: BuyerSchema.exactOptional(),
    seller: SellerSchema.exactOptional(),
    items: ItemInfoListSchema.exactOptional(),
    payment_processor: PaymentProcessorSchema.exactOptional(),
  })
  .meta({ description: 'The information about the disputed transaction.' })

export type TransactionInfo = z.infer<typeof TransactionInfoSchema>

export const DuplicateTransactionSchema = z
  .object({
    received_duplicate: z
      .boolean()
      .meta({ description: 'If `true`, indicates that a duplicate transaction was received.' })
      .exactOptional(),
    original_transaction: TransactionInfoSchema.meta({
      description:
        'The transaction details for the original transaction, when the dispute reason is `DUPLICATE_TRANSACTION`. Currently, contains only the date and amount.',
    }).exactOptional(),
  })
  .meta({ description: 'The duplicate transaction details.' })

export type DuplicateTransaction = z.infer<typeof DuplicateTransactionSchema>

export const IncorrectTransactionAmountSchema = z
  .object({
    correct_transaction_amount: MoneySchema.exactOptional(),
    correct_transaction_asset: CryptocurrencySchema.meta({
      description: 'The correct asset quantity of the transaction.',
    }).exactOptional(),
    correct_transaction_time: DateTimeSchema.meta({
      description:
        'The date and time when the customer created the transaction, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
  })
  .meta({ description: 'The incorrect transaction amount details.' })

export type IncorrectTransactionAmount = z.infer<typeof IncorrectTransactionAmountSchema>

export const PaymentByOtherMeansSchema = z
  .object({
    charge_different_from_original: z
      .boolean()
      .meta({
        description:
          'If `true`, indicates that a charge was made that is different from the original charge.',
      })
      .exactOptional(),
    received_duplicate: z
      .boolean()
      .meta({ description: 'If `true`, indicates that a duplicate transaction was received.' })
      .exactOptional(),
    payment_method: z
      .enum(['CASH', 'CREDIT_CARD', 'CHECK', 'PAYPAL', 'DEBIT_CARD', 'GIFT_CARD', 'BANK_TRANSFER'])
      .meta({ description: 'The payment method.' })
      .exactOptional(),
    payment_instrument_suffix: z
      .string()
      .regex(/^.*$/)
      .min(2)
      .max(4)
      .meta({
        description:
          'Last 2-4 characters of the payment instrument. For payment_method CHECK, payment_instrument_suffix entered must be of minimum length 2-4 characters. For payment_method CREDIT_CARD, DEBIT_CARD, GIFT_CARD, BANK_TRANSFER, payment_instrument_suffix entered must be of length 4.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The payment by other means details.' })

export type PaymentByOtherMeans = z.infer<typeof PaymentByOtherMeansSchema>

export const CancellationDetailsSchema = z
  .object({
    cancellation_date: DateTimeSchema.meta({
      description:
        'The date and time of the cancellation, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    cancellation_number: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The cancellation number.' })
      .exactOptional(),
    cancelled: z
      .boolean()
      .meta({ description: 'Indicates whether the dispute was canceled.' })
      .exactOptional(),
    cancellation_mode: z
      .enum([
        'CANCELLED_PAYPAL_BILLING_AGREEMENT',
        'WEBSITE',
        'PHONE',
        'EMAIL',
        'WRITTEN',
        'IN_PERSON',
      ])
      .meta({ description: 'Indicates the mode used for order cancellation.' })
      .exactOptional(),
  })
  .meta({ description: 'The cancellation details.' })

export type CancellationDetails = z.infer<typeof CancellationDetailsSchema>

export const SubReasonsSchema = z
  .enum(['DAMAGED', 'DIFFERENT', 'MISSING_PARTS', 'OTHER'])
  .meta({ description: 'The sub-reason for the product issue.' })

export type SubReasons = z.infer<typeof SubReasonsSchema>

export const SubReasonsListSchema = z
  .array(SubReasonsSchema)
  .min(1)
  .max(10)
  .meta({ description: 'An array of sub-reasons for the product issue.' })

export type SubReasonsList = z.infer<typeof SubReasonsListSchema>

export const ReturnDetailsSchema = z
  .object({
    return_time: DateTimeSchema.meta({
      description:
        'The date and time when the product was returned, [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    mode: z
      .enum(['SHIPPED', 'IN_PERSON'])
      .meta({ description: 'The method that the customer used to return the product.' })
      .exactOptional(),
    receipt: z
      .boolean()
      .meta({ description: 'Indicates whether customer has the return receipt.' })
      .exactOptional(),
    return_confirmation_number: z
      .string()
      .regex(/^[A-Za-z0-9:\-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The confirmation number for the item return.' })
      .exactOptional(),
    returned: z
      .boolean()
      .meta({
        description:
          'If `true`, indicates that the item was returned but the seller refused to accept the return and if `false`, indicates the item was not attempted to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The return details for the product.' })

export type ReturnDetails = z.infer<typeof ReturnDetailsSchema>

export const ProductDetailsSchema = z
  .object({
    description: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The product description.' })
      .exactOptional(),
    product_received: z
      .enum(['YES', 'NO', 'RETURNED'])
      .meta({ description: 'Indicates whether the product was, or was not, received or returned.' })
      .exactOptional(),
    product_received_time: DateTimeSchema.meta({
      description: 'The date and time when product was delivered.',
    }).exactOptional(),
    expected_delivery_date: DateTimeSchema.meta({
      description: 'The expected delivery date and time of the product.',
    }).exactOptional(),
    sub_reasons: SubReasonsListSchema.exactOptional(),
    purchase_url: z
      .url()
      .meta({ description: 'The URL where the customer purchased the product.' })
      .exactOptional(),
    return_details: ReturnDetailsSchema.exactOptional(),
  })
  .meta({ description: 'The product information.' })

export type ProductDetails = z.infer<typeof ProductDetailsSchema>

export const DefinitionsSubReasonsSchema = z
  .enum(['DAMAGED', 'DIFFERENT', 'INCOMPLETE', 'OTHER'])
  .meta({ description: 'The sub-reason for the service issue.' })

export type DefinitionsSubReasons = z.infer<typeof DefinitionsSubReasonsSchema>

export const DefinitionsSubReasonsListSchema = z
  .array(DefinitionsSubReasonsSchema)
  .min(1)
  .max(10)
  .meta({ description: 'An array of sub-reasons for the service issue.' })

export type DefinitionsSubReasonsList = z.infer<typeof DefinitionsSubReasonsListSchema>

export const ServiceDetailsSchema = z
  .object({
    description: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The service description.' })
      .exactOptional(),
    service_started: z
      .enum(['YES', 'NO', 'CANCELLED'])
      .meta({ description: 'Indicates whether the service was started or cancelled.' })
      .exactOptional(),
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The customer specified note about the service usage.' })
      .exactOptional(),
    sub_reasons: DefinitionsSubReasonsListSchema.exactOptional(),
    purchase_url: z
      .url()
      .meta({
        description:
          'The URL of the merchant or marketplace site where the customer purchased the service.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The service details.' })

export type ServiceDetails = z.infer<typeof ServiceDetailsSchema>

export const CreditNotProcessedSchema = z
  .object({
    issue_type: z
      .enum(['PRODUCT', 'SERVICE'])
      .meta({ description: 'The issue type.' })
      .exactOptional(),
    expected_refund: MoneySchema.exactOptional(),
    cancellation_details: CancellationDetailsSchema.exactOptional(),
    product_details: ProductDetailsSchema.exactOptional(),
    service_details: ServiceDetailsSchema.exactOptional(),
    agreed_refund_details: AgreedRefundDetailsSchema.exactOptional(),
  })
  .meta({ description: 'The credit not processed details.' })

export type CreditNotProcessed = z.infer<typeof CreditNotProcessedSchema>

export const CanceledRecurringBillingSchema = z
  .object({
    expected_refund: MoneySchema.exactOptional(),
    cancellation_details: CancellationDetailsSchema.exactOptional(),
  })
  .meta({ description: 'The recurring billing canceled details.' })

export type CanceledRecurringBilling = z.infer<typeof CanceledRecurringBillingSchema>

export const BillingDisputesPropertiesSchema = z
  .object({
    duplicate_transaction: DuplicateTransactionSchema.exactOptional(),
    incorrect_transaction_amount: IncorrectTransactionAmountSchema.exactOptional(),
    payment_by_other_means: PaymentByOtherMeansSchema.exactOptional(),
    credit_not_processed: CreditNotProcessedSchema.exactOptional(),
    canceled_recurring_billing: CanceledRecurringBillingSchema.exactOptional(),
  })
  .meta({ description: 'The billing issue details.' })

export type BillingDisputesProperties = z.infer<typeof BillingDisputesPropertiesSchema>

export const BuyerEscalationReasonSchema = z.any()

export type BuyerEscalationReason = z.infer<typeof BuyerEscalationReasonSchema>

export const CommunicationDetailsSchema = z
  .object({
    email: EmailAddressSchema.meta({
      description:
        'The email address that is provided by the merchant where the customer can share the evidences.',
    }).exactOptional(),
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'The merchant provided notes that are visible to both the customer and PayPal.',
      })
      .exactOptional(),
    time_posted: DateTimeSchema.meta({
      description:
        'The date and time when the contact details were posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The contact details that a merchant provides to the customer to use to share their evidence documents.',
  })

export type CommunicationDetails = z.infer<typeof CommunicationDetailsSchema>

export const DocumentSchema = z
  .object({
    name: z
      .string()
      .regex(/^[A-Za-z0-9-_,\s]+[.]{1}[A-Za-z]+$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The document name.' })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description:
          'The downloadable URL for the document for which the client has access.<br/><br/><blockquote><strong>Note:</strong> Document download may require some configuration setup and available as a limited release at this time. For more information, reach out to your PayPal account manager.</blockquote>.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An uploaded document as a binary object that supports a dispute.' })

export type Document = z.infer<typeof DocumentSchema>

export const DefinitionsDocumentListSchema = z
  .array(DocumentSchema)
  .min(1)
  .max(100)
  .meta({ description: 'An array of evidence documents.' })

export type DefinitionsDocumentList = z.infer<typeof DefinitionsDocumentListSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(10)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
    readOnly: true,
  })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

export const DenyOfferSchema = z
  .object({
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
      }),
  })
  .meta({ description: 'A customer request to deny the offer made by the merchant.' })

export type DenyOffer = z.infer<typeof DenyOfferSchema>

export const TransactionInfoListSchema = z
  .array(TransactionInfoSchema)
  .min(1)
  .max(1000)
  .meta({ description: 'An array of transactions for which disputes were created.' })

export type TransactionInfoList = z.infer<typeof TransactionInfoListSchema>

export const StatusSchema = z
  .enum([
    'OPEN',
    'WAITING_FOR_BUYER_RESPONSE',
    'WAITING_FOR_SELLER_RESPONSE',
    'UNDER_REVIEW',
    'RESOLVED',
    'OTHER',
  ])
  .meta({
    description:
      'The overall status of the dispute, constant for all the parties involved at anytime during the dispute lifecycle.',
    readOnly: true,
  })

export type Status = z.infer<typeof StatusSchema>

export const FeePolicySchema = z
  .object({})
  .meta({
    description:
      'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
  })

export type FeePolicy = z.infer<typeof FeePolicySchema>

export const DisputeOutcomeSchema = z
  .object({
    outcome_code: z
      .enum([
        'RESOLVED_BUYER_FAVOUR',
        'RESOLVED_SELLER_FAVOUR',
        'RESOLVED_WITH_PAYOUT',
        'CANCELED_BY_BUYER',
        'ACCEPTED',
        'DENIED',
        'NONE',
      ])
      .meta({ description: 'The outcome of a resolved dispute.' })
      .exactOptional(),
    outcome_reason: AdjudicationReasonSchema.meta({
      description: 'The justification for the adjudication outcome.',
    }).exactOptional(),
    amount_refunded: MoneySchema.meta({
      description: 'The amount that either the merchant or PayPal refunds the customer.',
    }).exactOptional(),
    asset_refunded: CryptocurrencySchema.meta({
      description: 'The asset that either the merchant or PayPal refunds the customer.',
    }).exactOptional(),
  })
  .meta({ description: 'The outcome of a dispute.' })

export type DisputeOutcome = z.infer<typeof DisputeOutcomeSchema>

export const MoneyMovementReasonSchema = z
  .enum(['DISPUTE_SETTLEMENT_FEE', 'DISPUTE_SETTLEMENT', 'DISPUTE_FEE', 'CHARGEBACK_FEE'])
  .meta({ description: 'The reason for the money movement.', deprecated: true })

export type MoneyMovementReason = z.infer<typeof MoneyMovementReasonSchema>

export const MoneyMovementSchema = z
  .object({
    affected_party: z
      .enum(['SELLER', 'BUYER', 'PAYMENT_PROCESSOR'])
      .meta({ description: 'The affected party in the money movement.' })
      .exactOptional(),
    amount: MoneySchema.meta({
      description: 'The amount transferred as part of the money movement.',
    }).exactOptional(),
    asset: CryptocurrencySchema.meta({
      description: 'The asset transferred as part of the money movement.',
    }).exactOptional(),
    initiated_time: DateTimeSchema.meta({
      description:
        'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    type: z
      .enum(['DEBIT', 'CREDIT'])
      .meta({ description: 'The type of the money movement.' })
      .exactOptional(),
    reason: MoneyMovementReasonSchema.meta({
      description: 'The reason for the money movement.',
    }).exactOptional(),
  })
  .meta({ description: 'The Money movement details with party.', deprecated: true })

export type MoneyMovement = z.infer<typeof MoneyMovementSchema>

export const MoneyMovementListSchema = z
  .array(MoneyMovementSchema)
  .min(1)
  .max(50)
  .meta({ description: 'DEPRECATED The Money movement details for the dispute.', deprecated: true })

export type MoneyMovementList = z.infer<typeof MoneyMovementListSchema>

export const FundMovementReasonSchema = z
  .enum(['REVERSED_TRANSACTION_FEE', 'DISPUTE_SETTLEMENT', 'DISPUTE_FEE', 'CHARGEBACK_FEE'])
  .meta({ description: 'The reason for the fund movement.' })

export type FundMovementReason = z.infer<typeof FundMovementReasonSchema>

export const FundMovementSchema = z
  .object({
    party: z
      .enum(['SELLER', 'BUYER', 'PAYMENT_PROCESSOR'])
      .meta({ description: 'The affected party in the money movement.' })
      .exactOptional(),
    amount: MoneySchema.meta({
      description: 'The amount transferred as part of the money movement.',
    }).exactOptional(),
    asset: CryptocurrencySchema.meta({
      description: 'The asset transferred as part of the money movement.',
    }).exactOptional(),
    initiated_time: DateTimeSchema.meta({
      description:
        'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    type: z
      .enum(['DEBIT', 'CREDIT'])
      .meta({ description: 'The type of the money movement.' })
      .exactOptional(),
    reason: FundMovementReasonSchema.meta({
      description: 'The reason for the fund movement.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This section contains the details about the fund movement of the parties ,time , direction and the reason for it.',
  })

export type FundMovement = z.infer<typeof FundMovementSchema>

export const FundMovementListSchema = z
  .array(FundMovementSchema)
  .min(1)
  .max(50)
  .meta({ description: 'The movements of fund due to the dispute.' })

export type FundMovementList = z.infer<typeof FundMovementListSchema>

export const DisputeChannelSchema = z
  .enum(['INTERNAL', 'EXTERNAL', 'ALERT'])
  .meta({ description: 'The channel where the customer created the dispute.', readOnly: true })

export type DisputeChannel = z.infer<typeof DisputeChannelSchema>

export const DocumentListSchema = z
  .array(DocumentSchema)
  .min(1)
  .max(10)
  .meta({
    description:
      'An array of metadata for the documents which contains any additional info about the message posted.',
    readOnly: true,
  })

export type DocumentList = z.infer<typeof DocumentListSchema>

export const MessageSchema = z
  .object({
    posted_by: z
      .enum(['BUYER', 'SELLER', 'ARBITER'])
      .meta({
        description:
          'Indicates whether the customer, merchant, or dispute arbiter posted the message.',
        readOnly: true,
      })
      .exactOptional(),
    time_posted: DateTimeSchema.meta({
      description:
        'The date and time when the message was posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    content: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(0)
      .max(2000)
      .meta({ description: 'The message text.' })
      .exactOptional(),
    documents: DocumentListSchema.exactOptional(),
  })
  .meta({ description: 'A customer- or merchant-posted message for the dispute.' })

export type Message = z.infer<typeof MessageSchema>

export const MessageListSchema = z
  .array(MessageSchema)
  .min(1)
  .max(1000)
  .meta({ description: 'An array of customer- or merchant-posted messages for the dispute.' })

export type MessageList = z.infer<typeof MessageListSchema>

export const MerchantContactedOutcomeSchema = z
  .enum(['NO_RESPONSE', 'FIXED', 'NOT_FIXED'])
  .meta({ description: 'The outcome when the customer has contacted the merchant.' })

export type MerchantContactedOutcome = z.infer<typeof MerchantContactedOutcomeSchema>

export const MerchantContactedModeSchema = z
  .enum(['WEBSITE', 'PHONE', 'EMAIL', 'WRITTEN', 'IN_PERSON'])
  .meta({ description: 'The method used to contact the merchant.' })

export type MerchantContactedMode = z.infer<typeof MerchantContactedModeSchema>

export const MerchandizeDisputePropertiesSchema = z
  .object({
    issue_type: z
      .enum(['PRODUCT', 'SERVICE'])
      .meta({ description: 'The issue type.' })
      .exactOptional(),
    product_details: ProductDetailsSchema.exactOptional(),
    service_details: ServiceDetailsSchema.exactOptional(),
    cancellation_details: CancellationDetailsSchema.exactOptional(),
    return_shipping_address: AddressPortableSchema.meta({
      description:
        'The return address for the item. Required when the customer must return an item to the merchant for the <a href="/docs/integration/direct/customer-disputes/integration-guide/#merchandise_or_service_not_as_described"><code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code></a> dispute reason.',
    }).exactOptional(),
  })
  .meta({ description: 'The customer-provided merchandise issue details for the dispute.' })

export type MerchandizeDisputeProperties = z.infer<typeof MerchandizeDisputePropertiesSchema>

export const DisputeSourceSchema = z
  .enum(['EMAIL', 'WEB', 'CHAT', 'IVR', 'PHONE', 'MOBILE_APP', 'MOBILE_WEB', 'API'])
  .meta({ description: 'The dispute source through which customer initiated the dispute.' })

export type DisputeSource = z.infer<typeof DisputeSourceSchema>

export const ExtensionsSchema = z
  .object({
    merchant_contacted: z
      .boolean()
      .meta({ description: 'Indicates that the merchant was contacted.' })
      .exactOptional(),
    merchant_contacted_outcome: MerchantContactedOutcomeSchema.exactOptional(),
    merchant_contacted_time: DateTimeSchema.meta({
      description: 'The date and time when merchant was contacted.',
    }).exactOptional(),
    merchant_contacted_mode: MerchantContactedModeSchema.meta({
      description: 'The method used to contact the merchant.',
    }).exactOptional(),
    buyer_contacted_time: DateTimeSchema.meta({
      description:
        'The date and time when the buyer contacted the partner to file a dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
    }).exactOptional(),
    buyer_contacted_channel: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The channel through which the buyer contacted the partner to file a dispute. Partners that allow buyers to create dispute from multiple channels can use this field to help identify which channel was used for each individual dispute.',
      })
      .exactOptional(),
    billing_dispute_properties: BillingDisputesPropertiesSchema.exactOptional(),
    merchandize_dispute_properties: MerchandizeDisputePropertiesSchema.exactOptional(),
    reported_source: DisputeSourceSchema.exactOptional(),
  })
  .meta({
    description:
      'The extended properties for the dispute. Includes additional information for a dispute category, such as billing disputes, the original transaction ID, and the correct amount.',
  })

export type Extensions = z.infer<typeof ExtensionsSchema>

export const TrackingInfoSchema = z
  .object({
    carrier_name: z
      .enum([
        'UPS',
        'USPS',
        'FEDEX',
        'AIRBORNE_EXPRESS',
        'DHL',
        'AIRSURE',
        'ROYAL_MAIL',
        'PARCELFORCE',
        'SWIFTAIR',
        'OTHER',
        'UK_PARCELFORCE',
        'UK_ROYALMAIL_SPECIAL',
        'UK_ROYALMAIL_RECORDED',
        'UK_ROYALMAIL_INT_SIGNED',
        'UK_ROYALMAIL_AIRSURE',
        'UK_UPS',
        'UK_FEDEX',
        'UK_AIRBORNE_EXPRESS',
        'UK_DHL',
        'UK_OTHER',
        'UK_CANNOT_PROV_TRACK',
        'UK_CANNOT_PROVIDE_TRACKING',
        'CA_CANADA_POST',
        'CA_PUROLATOR',
        'CA_CANPAR',
        'CA_LOOMIS',
        'CA_TNT',
        'TNT',
        'CA_OTHER',
        'CA_CANNOT_PROV_TRACK',
        'DE_DP_DHL_WITHIN_EUROPE',
        'DE_DP_DHL_T_AND_T_EXPRESS',
        'DE_DHL_DP_INTL_SHIPMENTS',
        'CA_CANNOT_PROVIDE_TRACKING',
        'DE_GLS',
        'DE_DPD_DELISTACK',
        'DE_HERMES',
        'DE_UPS',
        'DE_FEDEX',
        'DE_TNT',
        'DE_OTHER',
        'FR_CHRONOPOST',
        'FR_COLIPOSTE',
        'FR_DHL',
        'FR_UPS',
        'FR_FEDEX',
        'FR_TNT',
        'FR_GLS',
        'FR_OTHER',
        'IT_POSTE_ITALIA',
        'IT_DHL',
        'IT_UPS',
        'IT_FEDEX',
        'IT_TNT',
        'IT_GLS',
        'IT_OTHER',
        'AU_AUSTRALIA_POST_EP_PLAT',
        'AU_AUSTRALIA_POST_EPARCEL',
        'AU_AUSTRALIA_POST_EMS',
        'AU_DHL',
        'AU_STAR_TRACK_EXPRESS',
        'AU_UPS',
        'AU_FEDEX',
        'AU_TNT',
        'AU_TOLL_IPEC',
        'AU_OTHER',
        'FR_SUIVI',
        'IT_EBOOST_SDA',
        'ES_CORREOS_DE_ESPANA',
        'ES_DHL',
        'ES_UPS',
        'ES_FEDEX',
        'ES_TNT',
        'ES_OTHER',
        'AT_AUSTRIAN_POST_EMS',
        'AT_AUSTRIAN_POST_PPRIME',
        'BE_CHRONOPOST',
        'BE_TAXIPOST',
        'CH_SWISS_POST_EXPRES',
        'CH_SWISS_POST_PRIORITY',
        'CN_CHINA_POST',
        'HK_HONGKONG_POST',
        'IE_AN_POST_SDS_EMS',
        'IE_AN_POST_SDS_PRIORITY',
        'IE_AN_POST_REGISTERED',
        'IE_AN_POST_SWIFTPOST',
        'IN_INDIAPOST',
        'JP_JAPANPOST',
        'KR_KOREA_POST',
        'NL_TPG',
        'SG_SINGPOST',
        'TW_CHUNGHWA_POST',
        'CN_CHINA_POST_EMS',
        'CN_FEDEX',
        'CN_TNT',
        'CN_UPS',
        'CN_OTHER',
        'NL_TNT',
        'NL_DHL',
        'NL_UPS',
        'NL_FEDEX',
        'NL_KIALA',
        'BE_KIALA',
        'PL_POCZTA_POLSKA',
        'PL_POCZTEX',
        'PL_GLS',
        'PL_MASTERLINK',
        'PL_TNT',
        'PL_DHL',
        'PL_UPS',
        'PL_FEDEX',
        'JP_SAGAWA_KYUU_BIN',
        'JP_NITTSU_PELICAN_BIN',
        'JP_KURO_NEKO_YAMATO_UNYUU',
        'JP_TNT',
        'JP_DHL',
        'JP_UPS',
        'JP_FEDEX',
        'NL_PICKUP',
        'NL_INTANGIBLE',
        'NL_ABC_MAIL',
        'HK_FOUR_PX_EXPRESS',
        'HK_FLYT_EXPRESS',
        'US_ASCENDIA',
        'US_ENSENDA',
        'US_GLOBEGISTICS',
        'US_ONTRAC',
        'RRDONNELLEY',
        'ASENDIA_UK',
        'UK_COLLECTPLUS',
        'UK_DPD',
        'UK_HERMESWORLD',
        'UK_INTERLINK_EXPRESS',
        'UK_TNT',
        'UK_UK_MAIL',
        'UK_YODEL',
        'BUYLOGIC',
        'CN_EMS',
        'CHINA_POST',
        'CNEXPS',
        'CPACKET',
        'CUCKOOEXPRESS',
        'CN_EC',
        'CN_EMPS',
        'DE_ASENDIA',
        'UK_DELTEC',
        'DE_DEUTSCHE',
        'DE_DPD',
        'RABEN_GROUP',
        'GLOBAL_TNT',
        'ADSONE',
        'AU_AU_POST',
        'BONDSCOURIERS',
        'COURIERS_PLEASE',
        'DTDC_AU',
        'AU_FASTWAY',
        'HUNTER_EXPRESS',
        'SENDLE',
        'AUS_TOLL',
        'TOLL',
        'UBI_LOGISTICS',
        'OMNIPARCEL',
        'QUANTIUM',
        'CN_SF_EXPRESS',
        'SEKOLOGISTICS',
        'HK_TAQBIN',
        'GB_APC',
        'CA_CANPAR_COURIER',
        'GLOBAL_ESTES',
        'CA_GREYHOUND',
        'PUROLATOR',
        'US_RL',
        'IT_BRT',
        'DMM_NETWORK',
        'IT_FERCAM',
        'HERMES_IT',
        'IT_POSTE_ITALIANE',
        'IT_SDA',
        'IT_SGT',
        'GLOBAL_SKYNET',
        'FR_BERT',
        'FR_COLIS',
        'FR_GEODIS',
        'FR_LAPOSTE',
        'FR_TELIWAY',
        'DPD_POLAND',
        'INPOST_PACZKOMATY',
        'POL_POCZTA',
        'POL_SIODEMKA',
        'ESP_CORREOS',
        'ES_CORREOS',
        'ESP_NACEX',
        'ESP_ASM',
        'ESP_REDUR',
        'CBL_LOGISTICA',
        'EKART',
        'IND_DELHIVERY',
        'IND_BLUEDART',
        'IND_DTDC',
        'IND_PROFESSIONAL_COURIERS',
        'IND_REDEXPRESS',
        'IND_XPRESSBEES',
        'IND_DOTZOT',
        'THA_KERRY',
        'SENDIT',
        'ACOMMERCE',
        'NINJAVAN_THAI',
        'NIM_EXPRESS',
        'THA_THAILAND_POST',
        'THA_DYNAMIC_LOGISTICS',
        'ALPHAFAST',
        'FASTRAK_TH',
        'EPARCEL_KR',
        'CJ_KOREA_THAI',
        'RINCOS',
        'KOR_KOREA_POST',
        'KOR_CJ',
        'KOR_ECARGO',
        'SREKOREA',
        'ROCKETPARCEL',
        'BG_BULGARIAN_POST',
        'JPN_JAPAN_POST',
        'JPN_YAMATO',
        'JPN_SAGAWA',
        'TUR_PTT',
        'AUT_AUSTRIAN_POST',
        'AU_AUSTRIAN_POST',
        'RUSSIAN_POST',
        'BEL_DHL',
        'FR_MONDIAL',
        'EU_BPOST',
        'LANDMARK_GLOBAL',
        'IDN_POS',
        'IDN_POS_INT',
        'IDN_JNE',
        'IDN_PANDU',
        'RPX',
        'IDN_TIKI',
        'IDN_LION_PARCEL',
        'NINJAVAN_ID',
        'IDN_WAHANA',
        'IDN_FIRST_LOGISTICS',
        'UK_AN_POST',
        'DPD',
        'UK_FASTWAY',
        'UK_NIGHTLINE',
        'WISELOADS',
        'GR_ELTA',
        'GRC_ACS',
        'GR_GENIKI',
        'NINJAVAN_PHILIPPINES',
        'PHL_XEND_EXPRESS',
        'PHL_LBC',
        'PHL_JAMEXPRESS',
        'PHL_AIRSPEED',
        'PHL_RAF',
        'DIRECTLOG',
        'BRA_CORREIOS',
        'NLD_DHL',
        'NLD_POSTNL',
        'NLD_GLS',
        'NLD_TRANSMISSION',
        'CORREOS_DE_MEXICO',
        'MEX_ESTAFETA',
        'MEX_SENDA',
        'MEX_REDPACK',
        'MEX_AEROFLASH',
        'NATIONWIDE_MY',
        'MYS_MYS_POST',
        'MYS_TAQBIN',
        'MYS_SKYNET',
        'MYS_CITYLINK',
        'MYS_AIRPAK',
        'NINJAVAN_MY',
        'KANGAROO_MY',
        'VNM_VIETNAM_POST',
        'VNPOST_EMS',
        'PRT_INT_SEUR',
        'PRT_CTT',
        'PRT_CHRONOPOST',
        'PRT_SEUR',
        'ADICIONAL',
        'LTU_LIETUVOS',
        'DPEX',
        'LWE_HK',
        'SG_SG_POST',
        'SG_TAQBIN',
        'SG_NINJAVAN',
        'SG_ZALORA',
        'JET_SHIP',
        'SG_PARCELPOST',
        'CHE_SWISS_POST',
        'ASENDIA_HK',
        'HUN_MAGYAR',
        'POSTNORD_LOGISTICS',
        'SWE_DIRECTLINK',
        'SWE_POSTNORD',
        'SWE_DB',
        'CZE_CESKA',
        'NZ_NZ_POST',
        'NZ_COURIER_POST',
        'FASTWAY_NZ',
        'TW_TAIWAN_POST',
        'SPREADEL',
        'ARE_EMIRATES_POST',
        'AXL',
        'CYP_CYPRUS_POST',
        'HRV_HRVATSKA',
        'NOR_POSTEN',
        'RAM',
        'THECOURIERGUY',
        'ZA_FASTWAY',
        'DPE_EXPRESS',
        'POSTI',
        'MATKAHUOLTO',
        'GLOBAL_DHL',
        'ARG_CORREO',
        'ARG_OCA',
        'POST_SERBIA',
        'BH_POSTA',
        'CORREOS_CHILE',
        'APR_72',
        'CORREOS_DE_COSTA_RICA',
        'POSTUR_IS',
        'SPEEDEXCOURIER',
        'ROU_POSTA',
        'UKR_NOVA',
        'UKR_POSHTA',
        'NGA_NIPOST',
        'NG_COURIERPLUS',
        'ESHOPWORLD',
        'WEBINTERPRET',
        'HERMES',
        'ABC_MAIL',
        'ARAMEX',
        'YANWEN',
        'INTERNATIONAL_BRIDGE',
        'SFC_LOGISTICS',
        'BQC_EXPRESS',
        'ONE_WORLD',
        'IT_REGISTER_MAIL',
        'WINIT',
        'CONTINENTAL',
        'EFS',
        'PANTOS',
        'RELAIS_COLIS',
        'US_DHL_EXPRESS',
        'US_DHL_PARCEL',
        'US_DHL_ECOMMERCE',
        'US_DHL_GLOBALFORWARDING',
        'UK_DHL_EXPRESS',
        'UK_DHL_PARCEL',
        'UK_DHL_GLOBALFORWARDING',
        'CN_DHL_EXPRESS',
        'CN_DHL_ECOMMERCE',
        'CN_DHL_GLOBALFORWARDING',
        'DE_DHL_EXPRESS',
        'DE_DHL_PARCEL',
        'DE_DHL_PACKET',
        'DE_DHL_ECOMMERCE',
        'DE_DHL_GLOBALFORWARDING',
        'DE_DHL_DEUTSCHEPOST',
        'AU_DHL_EXPRESS',
        'AU_DHL_ECOMMERCE',
        'AU_DHL_GLOBALFORWARDING',
        'HK_DHL_EXPRESS',
        'HK_DHL_ECOMMERCE',
        'HK_DHL_GLOBALFORWARDING',
        'CA_DHL_EXPRESS',
        'CA_DHL_ECOMMERCE',
        'CA_DHL_GLOBALFORWARDING',
        'IT_DHL_EXPRESS',
        'IT_DHL_ECOMMERCE',
        'IT_DHL_GLOBALFORWARDING',
        'FR_DHL_EXPRESS',
        'FR_DHL_PARCEL',
        'FR_DHL_GLOBALFORWARDING',
        'PL_DHL_EXPRESS',
        'PL_DHL_PARCEL',
        'PL_DHL_GLOBALFORWARDING',
        'ABC_PACKAGE',
        'AN_POST',
        'APC_OVERNIGHT',
        'ASM_ES',
        'AUPOST_CN',
        'ACOMMMERCE',
        'ADICIONAL_PT',
        'AIR_21',
        'AIRBORNE_EXPRESS_UK',
        'AIRPAK_MY',
        'AIRSPEED',
        'ASENDIA_DE',
        'ASENDIA_US',
        'AUSTRALIA_POST',
        'TOLL_AU',
        'AUSTRIAN_POST_EXPRESS',
        'AUSTRIAN_POST',
        'B_TWO_C_EUROPE',
        'BERT',
        'BPOST',
        'BRT_IT',
        'BLUEDART',
        'BONDS_COURIERS',
        'BPOST_INT',
        'BULGARIAN_POST',
        'CJ_LOGISTICS',
        'CJ_INT_MY',
        'CJ_MY',
        'CJ_TH',
        'CANADA_POST',
        'CANPAR',
        'CESKA_CZ',
        'CHRONOPOST_FR',
        'CHRONOPOST_PT',
        'CHUNGHWA_POST',
        'CITYLINK_MY',
        'COLIPOSTE',
        'COLIS',
        'COLLECTPLUS',
        'CORREOS_AG',
        'CORREOS_BR',
        'CORREOS_CL',
        'CORREOS_CR',
        'CORREOS_MX',
        'CORREOS_ES',
        'CORREOS_EXPRESS',
        'COURIERPLUS',
        'COURIER_POST',
        'CYPRUS_POST_CYP',
        'DBSCHENKER_SE',
        'DHL_ES',
        'DHL_ACTIVE_TRACING',
        'DHL_AU',
        'DHL_BENELUX',
        'DHL_DEUTSCHE_POST',
        'DHL_FR',
        'DHL_GLOBAL_ECOMMERCE',
        'DHL_HK',
        'DHL_IT',
        'DHL_JP',
        'DHL_NL',
        'DHL_PACKET',
        'DHL_PARCEL_NL',
        'DHL_PARCEL_ES',
        'DHL_PL',
        'DHL_SG',
        'DHL_UK',
        'DHL_GLOBAL_MAIL_ASIA',
        'DHL_GLOBAL_MAIL',
        'DHL_AT',
        'DPD_DELISTRACK',
        'DPD_FR',
        'DPD_DE',
        'DPD_HK',
        'DPD_IR',
        'DPD_LOCAL_REF',
        'DPD_LOCAL',
        'DPD_PL',
        'DPD_RO',
        'DPD_RU',
        'DPD_UK',
        'DTDC_EXPRESS',
        'DTDC_IN',
        'DAWN_WING',
        'DELHIVERY_IN',
        'DELTEC_DE',
        'DELTEC_UK',
        'DEUTSCHE_DE',
        'DIRECTLINK_SE',
        'DIRECTLOG_BR',
        'DOTZOT',
        'EC_CN',
        'ELTA_GR',
        'EMPS_CN',
        'EMS_CN',
        'ECARGO',
        'EMIRATES_POST',
        'ENSENDA',
        'ESTAFETA',
        'ESTES',
        'FERCAM_IT',
        'FLYT_EXPRESS',
        'FASTRACK',
        'FASTWAY_US',
        'FASTWAY_ZA',
        'FASTWAY_UK',
        'FASTWAY_AU',
        'FIRST_LOGISITCS',
        'FOUR_PX_EXPRESS',
        'GEODIS',
        'GLS_CZ',
        'GLS_FR',
        'GLS_DE',
        'GLS_IT',
        'GLS_NL',
        'GLS_ES',
        'GLS',
        'ACS_GR',
        'GENIKI_GR',
        'GLOBEGISTICS',
        'GREYHOUND',
        'HERMES_DE',
        'HERMESWORLD_UK',
        'HK_POST',
        'HRVATSKA_HR',
        'HUAHAN_EXPRESS',
        'IMX',
        'ITIS',
        'INDIA_POST',
        'INTERLINK',
        'INT_SEUR',
        'INT_SUER',
        'ISRAEL_POST',
        'JNE_IDN',
        'JAMEXPRESS_PH',
        'JAPAN_POST',
        'JP_POST',
        'JETSHIP_MY',
        'JETSHIP_SG',
        'KERRY_EXPRESS_VN',
        'KERRY_EXPRESS_HK',
        'KERRY_EXPRESS_TH',
        'KIALA',
        'KOREA_POST',
        'CJ_KR',
        'LAPOSTE',
        'LBC_PH',
        'LIETUVOS_LT',
        'LION_PARCEL',
        'LOGISTICSWORLDWIDE_HK',
        'LOGISTICSWORLDWIDE_KR',
        'LOGISTICSWORLDWIDE_MY',
        'LOOMIS',
        'MONDIAL',
        'MAGYAR_HU',
        'MALAYSIA_POST',
        'MASTERLINK',
        'AEROFLASH',
        'REDPACK',
        'SENDA_MX',
        'MONDIAL_BE',
        'MYHERMES',
        'NACEX_ES',
        'NATIONWIDE',
        'NZ_POST',
        'NIPOST_NG',
        'NIGHTLINE_UK',
        'NINJAVAN_PH',
        'NINJAVAN_SG',
        'NOVA_POSHTA_INT',
        'NOVA_POSHTA',
        'OCA_AR',
        'ONTRAC',
        'PTT_POST',
        'PANDU',
        'PARCELPOST_SG',
        'POCZTA_POLSKA',
        'POCZTEX',
        'CTT_PT',
        'SEUR_PT',
        'POS_ID',
        'POS_INT',
        'POSTNL_INT_3_S',
        'POSTNL',
        'POSTNL_INT',
        'POSTNORD_LOGISTICS_DK',
        'POSTNORD_LOGISTICS_SE',
        'POSTNORD_LOGISTICS_GLOBAL',
        'POSTA_RO',
        'POSTE_ITALIANE',
        'POSTEN_NORGE',
        'PROFESSIONAL_COURIERS',
        'RAF_PH',
        'RL_US',
        'RPD_2_MAN',
        'RPX_ID',
        'REDEXPRESS',
        'REDUR_ES',
        'REGISTER_MAIL_IT',
        'RELAIS_COLIS_FR',
        'ROCKET_PARCEL',
        'SDA_IT',
        'SF_EXPRESS',
        'SFC_EXPRESS',
        'SGT_IT',
        'SRE_KOREA',
        'SAGAWA',
        'SAGAWA_JP',
        'POST_SERBIA_CS',
        'SINGPOST',
        'SIODEMKA',
        'SKYNET_WORLDWIDE',
        'SKYNET_MY',
        'SKYNET_UAE',
        'SKYNET_UK',
        'SEUR_ES',
        'STARTRACK_EXPRESS',
        'STARTRACK',
        'SWISS_POST',
        'TNT_AU',
        'TNT_CN',
        'TNT_CLICK_IT',
        'TNT_FR',
        'TNT_DE',
        'TNT_IT',
        'TNT_JP',
        'TNT_NL',
        'TNT_PL',
        'TNT_ES',
        'TNT_UK',
        'TPG',
        'TAIWAN_POST_TW',
        'TAQBIN_HK',
        'TAQBIN_MY',
        'TAQBIN_SG',
        'TAXIPOST',
        'TELIWAY',
        'THAILAND_POST',
        'THE_COURIER_GUY',
        'TIKI_ID',
        'TOLL_IPEC',
        'TWO_GO',
        'TRANSMISSION',
        'UK_MAIL',
        'UPS_MI',
        'VIETNAM_POST',
        'WAHANA_ID',
        'XEND_EXPRESS_PH',
        'XPRESSBEES',
        'YAMATO',
        'YANWEN_CN',
        'YODEL',
        'UPS_CANADA',
        'UPS_MAIL_INNOVATIONS',
        'DE_DELTEC',
        'DE_INTERNATIONALSEUR',
        'FR_DPD',
        'FR_IMX',
        'IT_IMX',
        'AU_DTDC',
        'AU_SENDLE',
        'AU_SKYNET',
        'ES_GLS',
        'ES_INTERNATIONALSEUR',
        'ES_IMX',
        'CN_HUAHANEXPRESS',
        'LOCAL_PICKUP',
        'HK_DPEX',
        'HK_KERRYEXPRESS',
        'HK_LOGISTICSWORLDWIDEEXPRESS',
        'HK_RPX',
        'HK_SPREADEL',
        'IN_SPREADEL',
        'TH_CJ',
        'KR_LOGISTICSWORLDWIDE',
        'AT_DHL',
        'BE_IMX',
        'MY_LOGISTICSWORLDWIDE',
        'MY_JETSHIP',
        'SG_DHL',
        'SG_SPREADEL',
        'POSTAROMANA',
        'US_PUROLATOR',
        'US_FASTWAY',
        'CHRONOPOST',
        'CORREOS_DE_ESPANA',
        'DEUTSCHE_POST_DHL',
        'EBOOST_SDA',
        'HONGKONG_POST',
        'INTANGIBLE_DIGITAL_SERVICES',
        'LA_POSTE',
        'LA_POSTE_SUIVI',
        'NEKO_YAMATO_UNYUU',
        'NITTSU_PELICAN_BIN',
        'POSTE_ITALIA',
        'SAGAWA_KYUU_BIN',
        'STAR_TRACK_EXPRESS',
        'US_DTDC',
        'US_STARTRACK',
        'ISR_ISRAEL_POST',
        'BE_MONDIAL',
        'B_2_CEUROPE',
        'PHL_2_GO',
        'PHL_AIR_21',
        'PT_SPANISH_SEUR',
        'ES_SPANISH_SEUR',
        'SG_DPEX',
        'CH_IMX',
        'DHLG',
        'RUSTON',
        'MIKROPAKKET',
        'XPOST',
        'PAN_ASIA',
        'PARCELONE',
        'SPEEDEE',
        'VENIPAK',
        'CROSHOT',
        'SHREENANDANCOURIER',
        'EPST_GLBL',
        'NEWGISTICS',
        'POST_SLOVENIA',
        'JERSEY_POST',
        'WMG',
        'BOMBINOEXP',
        'XQ_EXPRESS',
        'FURDECO',
        'LEGION_EXPRESS',
        'YDH_EXPRESS',
        'LHT_EXPRESS',
        'SOUTH_AFRICAN_POST_OFFICE',
        'GRUPO',
        'SPOTON',
        'DIMERCO',
        'INTERPARCEL_UK',
        'ABCUSTOM',
        'IND_DELIVREE',
        'GLOBAL_ABF',
        'CN_BESTEXPRESS',
        'DX_SFTP',
        'PICKUPP_MYS',
        'XPERT_DELIVERY',
        'FMX',
        'HELLMANN',
        'DHL_REFR',
        'DHL_HK',
        'SHIP_IT_ASIA',
        'KERRY_ECOMMERCE',
        'GOJEK',
        'FRETERAPIDO',
        'YODEL_INTNL',
        'CFL_LOGISTICS',
        'PITNEY_BOWES',
        'ZA_SPECIALISED_FREIGHT',
        'JANCO',
        'XPRESSEN_DK',
        'YTO',
        'RPD2MAN',
        'SEUR_SP_API',
        'DELIVERYONTIME',
        'WISE_EXPRESS',
        'JINSUNG',
        'JTEXPRESS_VN',
        'CHUKOU1',
        'TRANS_KARGO',
        'FEDEX_INTL_MLSERV',
        'SWISHIP_DE',
        'IVOY_WEBHOOK',
        'AIRMEE_WEBHOOK',
        'VAMOX',
        'FIRSTMILE',
        'AMS_GRP',
        'FASTWAY_IR',
        'HH_EXP',
        'HRPARCEL',
        'MYS_MYPOST_ONLINE',
        'GESWL',
        'BLUESTAR',
        'TIPSA',
        'CDEK_TR',
        'KGMHUB',
        'INTEXPRESS',
        'DESCARTES',
        'OVERSE_EXP',
        'ONECLICK',
        'ROADRUNNER_FREIGHT',
        'GLS_CROTIA',
        'TOURLINE',
        'MRW_FTP',
        'BH_WORLDWIDE',
        'BLUEX',
        'DYLT',
        'OCS',
        'YINGNUO_LOGISTICS',
        'SIN_GLBL',
        'TUFFNELLS_REFERENCE',
        'CJPACKET',
        'MILKMAN',
        'FIEGE_NL',
        'ASIGNA',
        'ONEWORLDEXPRESS',
        'LTIANEXP',
        'KWE_GLOBAL',
        'CTC_EXPRESS',
        'LAO_POST',
        'EU_IMX',
        'GLS_SLOV',
        'AMAZON',
        'MORE_LINK',
        'JX',
        'MYS_EMS',
        'EASY_MAIL',
        'ADUIEPYLE',
        'GB_PANTHER',
        'SG_DETRACK',
        'EXPRESSSALE',
        'DICOM',
        'MATDESPATCH',
        'TRUNKRS_WEBHOOK',
        'WESTBANK_COURIER',
        'MBW',
        'KHM_CAMBODIA_POST',
        'FEDEX_CROSSBORDER',
        'JANIO',
        'SINOTRANS',
        'BRT_IT_PARCELID',
        'A1POST',
        'DHL_SUPPLY_CHAIN',
        'TAZMANIAN_FREIGHT',
        'TOPYOU',
        'PALEXPRESS',
        'SAIA_FREIGHT',
        'CN_WEDO',
        'FULFILLME',
        'SG_QXPRESS',
        'UPS_REFERENCE',
        'NHANS_SOLUTIONS',
        'CARIBOU',
        'LOCUS_WEBHOOK',
        'DSV',
        'CN_GOFLY',
        'COORDINADORA',
        'P2P_TRC',
        'ANDREANI',
        'DIRECTPARCELS',
        'DOORA',
        'FEDEX_POLAND',
        'INTERPARCEL_NZ',
        'XDP_UK_REFERENCE',
        'ETOMARS',
        'CN_JCEX',
        'IND_ECOM',
        'FAR_INTERNATIONAL',
        'ESP_ENVIALIA',
        'IDEXPRESS',
        'GANGBAO',
        'SMSA_EXPRESS',
        'NEWAY',
        'DEX_I',
        'DESIGNERTRANSPORT_WEBHOOK',
        'BUDBEE_WEBHOOK',
        'GLS_SLOVEN',
        'PARCELLED_IN',
        'COPA_COURIER',
        'GSI_EXPRESS',
        'CON_WAY',
        'BROUWER_TRANSPORT',
        'TOLL_NZ',
        'CPEX',
        'ECHO',
        'FEDEX_FR',
        'XDE_WEBHOOK',
        'TOLOS',
        'BORDEREXPRESS',
        'GIAO_HANG',
        'MAILPLUS_JPN',
        'GEODIS_ESPACE',
        'TNT_UK_REFR',
        'DOORDASH_WEBHOOK',
        'KEC',
        'CJ_HK_INTERNATIONAL',
        'HELTHJEM',
        'ZA_COURIERIT',
        'SFB2C',
        'FREIGHTQUOTE',
        'FR_EXAPAQ',
        'LANDMARK_GLOBAL_REFERENCE',
        'PARCEL2GO',
        'DELNEXT',
        'TCK_EXPRESS',
        'ENDEAVOUR_DELIVERY',
        'NANJINGWOYUAN',
        'HEPPNER_FR',
        'PICKRR',
        'FONSEN',
        'APC_OVERNIGHT_CONNUM',
        'STAR_TRACK_NEXT_FLIGHT',
        'UPS_FREIGHT',
        'DAJIN',
        'POSTA_PLUS',
        'CEVA',
        'ORANGE_DS',
        'ANSERX',
        'JS_EXPRESS',
        'PADTF',
        'GAC',
        'EZSHIP',
        'GEIS',
        'SYPOST',
        'AMAZON_SHIP_MCF',
        'SF_EX',
        'YUSEN',
        'ESP_MRW',
        'BRING',
        'PAGO',
        'AO_COURIER',
        'GBA',
        'DIAMOND_EUROGISTICS',
        'NEWEGGEXPRESS',
        'LALAMOVE',
        'SPEEDCOURIERS_GR',
        'CORPORATECOURIERS_WEBHOOK',
        'FORRUN',
        'PICKUP',
        'BOND',
        'ECMS',
        'INTELIPOST',
        'SK_POSTA',
        'FLASHEXPRESS',
        'FETCHR_WEBHOOK',
        'CN_STO',
        'SEKO_SFTP',
        'THEDELIVERYGROUP',
        'CELLO_SQUARE',
        'HOME_DELIVERY_SOLUTIONS',
        'DPD_HGRY',
        'KERRYTTC_VN',
        'TARRIVE',
        'JOYING_BOX',
        'COLLIVERY',
        'TOTAL_EXPRESS',
        'ZJS_EXPRESS',
        'STARKEN',
        'MAINFREIGHT',
        'IND_FIRSTFLIGHT',
        'BE_BPOST',
        'DEMANDSHIP',
        'CN_DPEX',
        'ACSWORLDWIDE',
        'LOGISTERS',
        'GOGLOBALPOST',
        'AMSTAN',
        'OKAYPARCEL',
        'I_DIKA',
        'ENVIALIA_REFERENCE',
        'PAACK_WEBHOOK',
        'GRAB_WEBHOOK',
        'PARCELPOINT',
        'ICUMULUS',
        'FDSEXPRESS',
        'DAIGLOBALTRACK',
        'CNDEXPRESS',
        'GLOBAL_IPARCEL',
        'AMAZON_FBA_SWISHIP',
        'WYNGS',
        'YURTICI_KARGO',
        'CN_PAYPAL_PACKAGE',
        'PARCEL_2_POST',
        'ZYLLEM',
        'VIA_EXPRESS',
        'WIZMO',
        'TIGFREIGHT',
        'PIL_LOGISTICS',
        'ZTO_EXPRESS',
        'HEPPNER',
        'GENERAL_OVERNIGHT',
        'HAPPY2POINT',
        'ARCO_SPEDIZIONI',
        'CHITCHATS',
        'IML',
        'SMOOTH',
        'INTEL_VALLEY',
        'CLE_LOGISTICS',
        'FIEGE',
        'MX_CARGO',
        'ZIINGFINALMILE',
        'TCS',
        'DAYTON_FREIGHT',
        'ROADBULL',
        'YODEL_DIR',
        'STONE3PL',
        'PARCELPAL_WEBHOOK',
        'DHL_ECOMERCE_ASA',
        'SIMPLYPOST',
        'KY_EXPRESS',
        'SHENZHEN',
        'UC_EXPRE',
        'US_LASERSHIP',
        'DIDADI',
        'DYNALOGIC',
        'DBSCHENKER_B2B',
        'MXE',
        'PFCEXPRESS',
        'WHISTL',
        'CAE_DELIVERS',
        'WEPOST',
        'ALLIEDEXPRESS',
        'SHIPPIT',
        'DDEXPRESS',
        'ARAMEX_AU',
        'TFM',
        'BNEED',
        'M_XPRESS',
        'HK_TGX',
        'LATVIJAS_PASTS',
        'HDB_BOX',
        'VIAEUROPE',
        'CORREO_UY',
        'CLEVY_LINKS',
        'IBEONE',
        'J_NET',
        'RCL',
        '6LS',
        'CGS_EXPRESS',
        'BLR_BELPOST',
        'BIRDSYSTEM',
        'DOBROPOST',
        'SAP_EXPRESS',
        'WEASHIP',
        'SONICTL',
        'KWT',
        'AFLLOG_FTP',
        'IND_SAFEEXPRESS',
        'TOPHATTEREXPRESS',
        'SEINO',
        'MGLOBAL',
        'SZENDEX',
        'AVERITT',
        'DBSCHENKER_SV',
        'LEADER',
        'AO_DEUTSCHLAND',
        '2EBOX',
        'EU_FLEET_SOLUTIONS',
        'SG_SPEEDPOST',
        'PCFCORP',
        'AERONET',
        'LINKBRIDGE',
        'DE_DEUTSCHE_POST_DHL_WITHIN_EUROPE_TRACKNET',
        'PRIMAMULTICIPTA',
        'ISR_POST_DOMESTIC',
        'COUREX',
        'ZAJIL_EXPRESS',
        'BESTWAYPARCEL',
        'COLLECTCO',
        'AEX',
        'JTEXPRESS',
        'FEDEX_UK',
        'USHIP',
        'ROUTIFIC_WEBHOOK',
        'GLOBAL_EXPRESS',
        'BRT_IT_SENDER_REF',
        'GLOBAVEND',
        'PIXSELL',
        'SHIPTOR',
        'CDEK',
        'VNM_VIETTELPOST',
        'PHL_AIR21',
        'PALLET_NETWORK',
        'CJ_CENTURY',
        'UK_XDP',
        'GSO',
        'VIWO',
        'SKYBOX',
        'PAPER_EXPRESS',
        'KERRYTJ',
        'NTLOGISTICS_VN',
        'SDH_SCM',
        'PALLETWAYS',
        'NOX_NACHTEXPRESS',
        'ZINC',
        'DPE_SOUTH_AFRC',
        'LOGISTIKA',
        'CELERITAS',
        'PRESSIODE',
        'SHREE_MARUTI',
        'PARCELINKLOGISTICS',
        'EFEX',
        'LOTTE',
        'LONESTAR',
        'GB_NORSK',
        'APRISAEXPRESS',
        'BEL_RS',
        'OSM_WORLDWIDE',
        'SAILPOST',
        'MAILAMERICAS',
        'WESTGATE_GL',
        'DTD_EXPR',
        'ALFATREX',
        'THABIT_LOGISTICS',
        'PROMEDDELIVERY',
        'PAQUETEXPRESS',
        'NEWZEALAND_COURIERS',
        'LIEFERY',
        'JOOM_LOGIS',
        'STRECK_TRANSPORT',
        'HCT_LOGISTICS',
        'ZA_FASTWAY',
        'CARRY_FLAP',
        'PONY_EXPRESS',
        'US_OLD_DOMINION',
        'ANICAM_BOX',
        'ALWAYS_EXPRESS',
        'WANBEXPRESS',
        'AUS_STARTRACK',
        'GBS_BROKER',
        'STALLIONEXPRESS',
        'RAIDEREX',
        'ALLJOY',
        'SHOPFANS',
        'KYUNGDONG_PARCEL',
        'CHAMPION_LOGISTICS',
        'PICKUPP_SGP',
        'DEALERSEND',
        'MORNING_EXPRESS',
        'NACEX',
        'THENILE_WEBHOOK',
        'JOCOM',
        'HOLISOL',
        'LBCEXPRESS_FTP',
        'CSE',
        'TFORCE_FINALMILE',
        'KURASI',
        'GEMWORLDWIDE',
        'SHIP_GATE',
        'USF_REDDAWAY',
        'SHIPTER',
        'NATIONAL_SAMEDAY',
        'APG',
        'CN_BOXC',
        'YUNEXPRESS',
        'INTEGRA2_FTP',
        'CAINIAO',
        'ECOSCOOTING',
        'DMS_MATRIX',
        'MAINWAY',
        'ASENDIA_USA',
        'PAPERFLY',
        'HOUNDEXPRESS',
        '3JMSLOGISTICS',
        'EP_BOX',
        'BOX_BERRY',
        'LICCARDI_EXPRESS',
        'PLUS_LOG_UK',
        'FULFILLA',
        'SKY_POSTAL',
        'ASE',
        'CNWANGTONG',
        'PITTOHIO',
        'MAIL_PLUS',
        'XPO_LOGISTICS',
        'WNDIRECT',
        'CLOUDWISH_ASIA',
        'ZELERIS',
        'MARA_XPRESS',
        'GIO_EXPRESS',
        'OCS_WORLDWIDE',
        'DESTINY',
        'ARK_LOGISTICS',
        'DE_DPD_DELISTRACK',
        'COMET_TECH',
        'DHL_PARCEL_RU',
        'AQUILINE',
        'PILOT_FREIGHT',
        'TNT_REFR',
        'QWINTRY',
        'DANSKE_FRAGT',
        'SHREE_ANJANI_COURIER',
        'CARRIERS',
        'AIR_CANADA_GLOBAL',
        'PRESIDENT_TRANS',
        'STEPFORWARDFS',
        'ESHIPPING',
        'SHREETIRUPATI',
        'HX_EXPRESS',
        'INDOPAKET',
        'CN_17POST',
        'K1_EXPRESS',
        'CJ_GLS',
        'MYS_GDEX',
        'NATIONEX',
        'CN_EQUICK',
        'ANJUN',
        'VIRTRANSPORT',
        'FARGOOD',
        'SMG_EXPRESS',
        'RZYEXPRESS',
        'SEFL',
        'HIPSHIPPER',
        'HDB',
        'RPXLOGISTICS',
        'MIKROPAKKET_BE',
        'KUEHNE',
        'IT_NEXIVE',
        'PTS',
        'ETS_EXPRESS',
        'SWISS_POST_FTP',
        'COLIS_PRIVE',
        'FASTRK_SERV',
        '4_72',
        'US_YRC',
        'CN_YUNDA',
        'POSTNL_INTL_3S',
        'AAA_COOPER',
        'ELIAN_POST',
        'CUBYN',
        'SAU_SAUDI_POST',
        '360LION',
        'ABXEXPRESS_MY',
        'NINJAVAN_WB',
        'ESP_PACKLINK',
        'IND_JAYONEXPRESS',
        'GB_ARROW',
        'ZES_EXPRESS',
        'IND_GOJAVAS',
        'ZEPTO_EXPRESS',
        'SKYNET_ZA',
        'KPOST',
        'ZEEK_2_DOOR',
        'DHL_FREIGHT',
        'BLUECARE',
        'BLINKLASTMILE',
        'POSTA_UKR',
        'LOGISTYX_TRANSGROUP',
        'JINDOUYUN',
        'CHROBINSON',
        'TRACKON',
        'CN_POST56',
        'GB_TUFFNELLS',
        'COURANT_PLUS',
        'SCUDEX_EXPRESS',
        'SHIPENTEGRA',
        'TRUMPCARD',
        'CHOIR_EXP',
        'ETOTAL',
        'COPE',
        'SFPLUS_WEBHOOK',
        'IND_GATI',
        'HERMES_2MANN_HANDLING',
        'CN_WISHPOST',
        'GLOBALTRANZ',
        'HKD',
        'UDS',
        'BJSHOMEDELIVERY',
        'YAKIT',
        'LEXSHIP',
        'OMNIVA',
        'SUTTON',
        'COSTMETICSNOW',
        'PANTHER_REFERENCE',
        'SFCSERVICE',
        'PFLOGISTICS',
        'LTL',
        'LOOMIS_EXPRESS',
        'PARKNPARCEL',
        'SPRING_GDS',
        'GLS_ITALY',
        'ECEXPRESS',
        'LINE',
        'INTERPARCEL_AU',
        'GEL_EXPRESS',
        'AGILITY',
        'XL_EXPRESS',
        'ADERONLINE',
        'DIRECTCOURIERS',
        'PLANZER',
        'NOX_NIGHT_TIME_EXPRESS',
        'SENDING',
        'HUODULL',
      ])
      .meta({
        description: 'The name of the shipment carrier for the transaction for this dispute.',
      }),
    carrier_name_other: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'The name of carrier in free-form text for unavailable carriers. This field is mandatory when <code>carrier_name</code> is <code>OTHER</code>.',
      })
      .exactOptional(),
    tracking_url: z
      .url()
      .meta({ description: 'The URL to track the dispute-related transaction shipment.' })
      .exactOptional(),
    tracking_number: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(255)
      .meta({ description: 'The number to track the dispute-related transaction shipment.' }),
  })
  .meta({ description: 'The tracking information.' })

export type TrackingInfo = z.infer<typeof TrackingInfoSchema>

export const TrackingInfoListSchema = z
  .array(TrackingInfoSchema)
  .min(1)
  .max(10)
  .meta({
    description:
      'An array of relevant tracking information for the transaction involved in this dispute.',
  })

export type TrackingInfoList = z.infer<typeof TrackingInfoListSchema>

export const RefundIdsSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ description: 'The ID of the refunded transaction.' })

export type RefundIds = z.infer<typeof RefundIdsSchema>

export const RefundIdsListSchema = z
  .array(RefundIdsSchema)
  .min(1)
  .max(100)
  .meta({ description: 'An array of refund IDs for the transaction involved in this dispute.' })

export type RefundIdsList = z.infer<typeof RefundIdsListSchema>

export const EvidenceInfoSchema = z
  .object({
    tracking_info: TrackingInfoListSchema.exactOptional(),
    refund_ids: RefundIdsListSchema.exactOptional(),
  })
  .meta({ description: 'The evidence-related information.' })

export type EvidenceInfo = z.infer<typeof EvidenceInfoSchema>

export const EvidenceSchema = z
  .object({
    evidence_type: z
      .enum([
        'PROOF_OF_FULFILLMENT',
        'PROOF_OF_REFUND',
        'PROOF_OF_DELIVERY_SIGNATURE',
        'PROOF_OF_RECEIPT_COPY',
        'RETURN_POLICY',
        'BILLING_AGREEMENT',
        'PROOF_OF_RESHIPMENT',
        'ITEM_DESCRIPTION',
        'POLICE_REPORT',
        'AFFIDAVIT',
        'PAID_WITH_OTHER_METHOD',
        'COPY_OF_CONTRACT',
        'TERMINAL_ATM_RECEIPT',
        'PRICE_DIFFERENCE_REASON',
        'SOURCE_CONVERSION_RATE',
        'BANK_STATEMENT',
        'CREDIT_DUE_REASON',
        'REQUEST_CREDIT_RECEIPT',
        'PROOF_OF_RETURN',
        'CREATE',
        'CHANGE_REASON',
        'PROOF_OF_REFUND_OUTSIDE_PAYPAL',
        'RECEIPT_OF_MERCHANDISE',
        'CUSTOMS_DOCUMENT',
        'CUSTOMS_FEE_RECEIPT',
        'INFORMATION_ON_RESOLUTION',
        'ADDITIONAL_INFORMATION_OF_ITEM',
        'DETAILS_OF_PURCHASE',
        'PROOF_OF_SIGNIFICANT_DIFFERENCE',
        'PROOF_OF_SOFTWARE_OR_SERVICE_NOT_AS_DESCRIBED',
        'PROOF_OF_CONFISCATION',
        'PROOF_OF_DAMAGE',
        'COPY_OF_LAW_ENFORCEMENT_AGENCY_REPORT',
        'ADDITIONAL_PROOF_OF_SHIPMENT',
        'PROOF_OF_DENIAL_BY_CARRIER',
        'THIRDPARTY_PROOF_FOR_DAMAGE_OR_SIGNIFICANT_DIFFERENCE',
        'VALID_SUPPORTING_DOCUMENT',
        'LEGIBLE_SUPPORTING_DOCUMENT',
        'RETURN_TRACKING_INFORMATION',
        'DELIVERY_RECEIPT',
        'PROOF_OF_INSTORE_RECEIPT',
        'ADDITIONAL_TRACKING_INFORMATION',
        'PROOF_OF_SHIPMENT_POSTAGE',
        'ONLINE_TRACKING_INFORMATION',
        'PROOF_OF_INSTORE_REFUND',
        'PROOF_FOR_SOFTWARE_OR_SERVICE_DELIVERED',
        'RETURN_ADDRESS_FOR_SHIPPING',
        'COPY_OF_THE_EPARCEL_MANIFEST',
        'COPY_OF_SHIPPING_MANIFEST',
        'APPEAL_AFFIDAVIT',
        'RECEIPT_OF_REPLACEMENT',
        'COPY_OF_DRIVERS_LICENSE',
        'ACCOUNT_CHANGE_INFORMATION',
        'DELIVERY_ADDRESS',
        'CONFIRMATION_OF_RESOLUTION',
        'MERCHANT_RESPONSE',
        'PERMISSION_DESCRIPTION',
        'STATUS_OF_MERCHANDISE',
        'LOST_CARD_DETAILS',
        'LAST_VALID_TRANSACTION_DETAILS',
        'ADDITIONAL_PROOF_OF_RETURN',
        'DECLARATION',
        'PROOF_OF_MISSING_ITEMS',
        'PROOF_OF_EMPTY_PACKAGE_OR_DIFFERENT_ITEM',
        'PROOF_OF_ITEM_NOT_RECEIVED',
        'ORDER_DETAILS',
        'LISTING_URL',
        'SHIPPING_INSURANCE',
        'BUYER_RESPONSE',
        'PHOTOS_OF_SHIPPED_ITEM',
        'OTHER',
        'CANCELLATION_DETAILS',
        'MERCHANT_CONTACT_DETAILS',
        'ITEM_DETAILS',
        'CORRECT_RECIPIENT_INFORMATION',
        'EXPLANATION_OF_FUNDS_NOT_DELIVERED',
      ])
      .meta({ description: 'The evidence type.' })
      .exactOptional(),
    evidence_info: EvidenceInfoSchema.exactOptional(),
    documents: DefinitionsDocumentListSchema.exactOptional(),
    notes: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'Any evidence-related notes.' })
      .exactOptional(),
    source: z
      .enum([
        'REQUESTED_FROM_BUYER',
        'REQUESTED_FROM_SELLER',
        'SUBMITTED_BY_BUYER',
        'SUBMITTED_BY_SELLER',
        'SUBMITTED_BY_PARTNER',
      ])
      .meta({ description: 'The source of the evidence.', readOnly: true })
      .exactOptional(),
    date: DateTimeSchema.meta({
      description:
        'The date and time when the evidence was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    item_id: z
      .string()
      .regex(/^[A-Za-z0-9]+$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
      })
      .exactOptional(),
    item_type: ItemTypeSchema.meta({
      description: 'The item type for which the evidence is requested or submitted.',
      readOnly: true,
    }).exactOptional(),
    action_info: ActionInfoSchema.meta({
      description:
        'The action details for the information. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory for the corresponding action.',
      readOnly: true,
    }).exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({
      description: 'The dispute life cycle stage for the evidence.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A merchant- or customer-submitted evidence document. evidence_info is expected for PROOF_OF_FULFILLMENT,PROOF_OF_REFUND and PROOF_OF_RETURN evidence types. documents and notes can be given for rest of the evidence types.',
  })

export type Evidence = z.infer<typeof EvidenceSchema>

export const EvidenceListSchema = z
  .array(EvidenceSchema)
  .min(1)
  .max(100)
  .meta({ description: 'An array of evidence documents.' })

export type EvidenceList = z.infer<typeof EvidenceListSchema>

export const OfferHistorySchema = z
  .object({
    offer_time: DateTimeSchema.meta({
      description:
        'The date and time when the event occurred, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    actor: z
      .enum(['BUYER', 'SELLER'])
      .meta({ description: 'The event-related actor.' })
      .exactOptional(),
    event_type: z
      .enum(['PROPOSED', 'ACCEPTED', 'DENIED'])
      .meta({ description: 'The type of the history event.' })
      .exactOptional(),
    offer_type: OfferTypeSchema.exactOptional(),
    offer_amount: MoneySchema.meta({ description: 'The offer amount.' }).exactOptional(),
    notes: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The user submitted notes.', readOnly: true })
      .exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({
      description: 'The dispute life cycle stage during the offer event.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The offer history.' })

export type OfferHistory = z.infer<typeof OfferHistorySchema>

export const OfferHistoryListSchema = z
  .array(OfferHistorySchema)
  .min(1)
  .max(1000)
  .meta({ description: 'An array of history information for an offer.' })

export type OfferHistoryList = z.infer<typeof OfferHistoryListSchema>

export const OfferSchema = z
  .object({
    buyer_requested_amount: MoneySchema.meta({
      description: 'The customer-requested refund for this dispute.',
    }).exactOptional(),
    seller_offered_amount: MoneySchema.meta({
      description: 'The merchant-offered refund for this dispute.',
    }).exactOptional(),
    offer_type: OfferTypeSchema.exactOptional(),
    history: OfferHistoryListSchema.exactOptional(),
  })
  .meta({ description: 'The merchant-proposed offer for a dispute.' })

export type Offer = z.infer<typeof OfferSchema>

export const RefundDetailsSchema = z
  .object({
    allowed_refund_amount: MoneySchema.meta({
      description: 'The maximum refundable amount.',
    }).exactOptional(),
  })
  .meta({ description: 'The refund details.' })

export type RefundDetails = z.infer<typeof RefundDetailsSchema>

export const SupportingInfoDefinitionsDocumentListSchema = z
  .array(DocumentSchema)
  .min(1)
  .max(100)
  .meta({
    description:
      'An array of metadata for the documents which were uploaded as supporting information for the dispute.',
    readOnly: true,
  })

export type SupportingInfoDefinitionsDocumentList = z.infer<
  typeof SupportingInfoDefinitionsDocumentListSchema
>

export const SupportingInfoSchema = z
  .object({
    notes: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'Any supporting notes.', readOnly: true })
      .exactOptional(),
    documents: SupportingInfoDefinitionsDocumentListSchema.exactOptional(),
    source: z
      .enum(['SUBMITTED_BY_BUYER', 'SUBMITTED_BY_SELLER', 'SUBMITTED_BY_PARTNER'])
      .meta({ description: 'The source of the Information.', readOnly: true })
      .exactOptional(),
    provided_time: DateTimeSchema.meta({
      description:
        'The date and time when the information was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({
      description: 'The dispute life cycle stage for the supporting info.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A merchant- or customer-submitted supporting information.' })

export type SupportingInfo = z.infer<typeof SupportingInfoSchema>

export const SupportingInfoListSchema = z
  .array(SupportingInfoSchema)
  .min(1)
  .max(100)
  .meta({
    description: 'An array of all the supporting information that are associated to this dispute.',
    readOnly: true,
  })

export type SupportingInfoList = z.infer<typeof SupportingInfoListSchema>

export const DisputeSchema = z
  .object({
    dispute_id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the dispute.', readOnly: true })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
      readOnly: true,
    }).exactOptional(),
    update_time: DateTimeSchema.meta({
      description:
        'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
      readOnly: true,
    }).exactOptional(),
    disputed_transactions: TransactionInfoListSchema.exactOptional(),
    reason: DisputeReasonSchema.exactOptional(),
    status: StatusSchema.meta({ readOnly: true }).exactOptional(),
    dispute_amount: MoneySchema.meta({
      description:
        'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
    }).exactOptional(),
    dispute_asset: CryptocurrencySchema.meta({
      description: 'The asset in the transaction that the customer disputed.',
    }).exactOptional(),
    fee_policy: FeePolicySchema.meta({
      description:
        'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
      readOnly: true,
    }).exactOptional(),
    external_reason_code: z
      .string()
      .regex(/^[A-Za-z0-9._-]+$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'The code that identifies the reason for the credit card chargeback. Each card issuer follows their own standards for defining reason type, code, and its format. For more details about the external reason code, see the card issue site. Available for only unbranded transactions.',
      })
      .exactOptional(),
    dispute_outcome: DisputeOutcomeSchema.meta({ readOnly: true }).exactOptional(),
    adjudications: AdjudicationListSchema.exactOptional(),
    money_movements: MoneyMovementListSchema.exactOptional(),
    fund_movements: FundMovementListSchema.exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({ readOnly: true }).exactOptional(),
    dispute_channel: DisputeChannelSchema.exactOptional(),
    messages: MessageListSchema.exactOptional(),
    extensions: ExtensionsSchema.exactOptional(),
    evidences: EvidenceListSchema.exactOptional(),
    buyer_response_due_date: DateTimeSchema.meta({
      description:
        "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
      readOnly: true,
    }).exactOptional(),
    seller_response_due_date: DateTimeSchema.meta({
      description:
        "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
      readOnly: true,
    }).exactOptional(),
    offer: OfferSchema.meta({ readOnly: true }).exactOptional(),
    refund_details: RefundDetailsSchema.meta({ readOnly: true }).exactOptional(),
    communication_details: CommunicationDetailsSchema.exactOptional(),
    supporting_info: SupportingInfoListSchema.exactOptional(),
    allowed_response_options: AllowedResponseOptionsSchema.meta({ readOnly: true }).exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The dispute details.' })

export type Dispute = z.infer<typeof DisputeSchema>

export const DisputeStateSchema = z
  .enum([
    'OPEN_INQUIRIES',
    'REQUIRED_ACTION',
    'REQUIRED_OTHER_PARTY_ACTION',
    'UNDER_PAYPAL_REVIEW',
    'APPEALABLE',
    'RESOLVED',
  ])
  .meta({
    description:
      'The user specific state of the dispute, could vary between parties during the dispute lifecycle.',
  })

export type DisputeState = z.infer<typeof DisputeStateSchema>

export const DisputeInfoSchema = z
  .object({
    dispute_id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the dispute.', readOnly: true })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
      readOnly: true,
    }).exactOptional(),
    update_time: DateTimeSchema.meta({
      description:
        'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
      readOnly: true,
    }).exactOptional(),
    reason: DisputeReasonSchema.exactOptional(),
    status: StatusSchema.meta({ readOnly: true }).exactOptional(),
    dispute_state: DisputeStateSchema.meta({ readOnly: true }).exactOptional(),
    dispute_amount: MoneySchema.meta({
      description:
        'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
    }).exactOptional(),
    dispute_asset: CryptocurrencySchema.meta({
      description: 'The asset in the transaction that the customer disputed.',
    }).exactOptional(),
    dispute_life_cycle_stage: DisputeLifecycleStageSchema.meta({ readOnly: true }).exactOptional(),
    dispute_channel: DisputeChannelSchema.meta({ readOnly: true }).exactOptional(),
    buyer_response_due_date: DateTimeSchema.meta({
      description:
        "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
      readOnly: true,
    }).exactOptional(),
    seller_response_due_date: DateTimeSchema.meta({
      description:
        "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
      readOnly: true,
    }).exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The dispute summary information.' })

export type DisputeInfo = z.infer<typeof DisputeInfoSchema>

export const DisputeInfoListSchema = z
  .array(DisputeInfoSchema)
  .min(1)
  .max(100)
  .meta({
    description:
      'An array of disputes that match the filter criteria. Sorted in latest to earliest creation time order.',
  })

export type DisputeInfoList = z.infer<typeof DisputeInfoListSchema>

export const DisputeSearchSchema = z
  .object({
    items: DisputeInfoListSchema.exactOptional(),
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'An array of disputes. Includes links that enable you to navigate through the response.',
  })

export type DisputeSearch = z.infer<typeof DisputeSearchSchema>

export const ErrorDetails2Schema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: z
      .string()
      .default('body')
      .meta({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
      })
      .exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails2 = z.infer<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = z
  .array(ErrorDetails2Schema)
  .meta({ description: 'An array of additional details about the error.' })

export type ErrorDetailsList = z.infer<typeof ErrorDetailsListSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const ErrorSchema = z
  .object({
    name: z.string().meta({ description: 'The human-readable, unique name of the error.' }),
    message: z.string().meta({ description: 'The message that describes the error.' }),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    information_link: z
      .string()
      .meta({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      })
      .exactOptional(),
    details: ErrorDetailsListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The error details.' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = z.infer<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: ErrorLocationSchema.exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(20000)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type ErrorLinkDescription = z.infer<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = z
  .object({
    name: z.literal('INVALID_REQUEST').exactOptional(),
    message: z
      .literal('Request is not well-formed, syntactically incorrect, or violates schema.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request is not well-formed, syntactically incorrect, or violates schema.' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    name: z.literal('AUTHENTICATION_FAILURE').exactOptional(),
    message: z
      .literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })

export type Error401 = z.infer<typeof Error401Schema>

export const Error403Schema = z
  .object({
    name: z.literal('NOT_AUTHORIZED').exactOptional(),
    message: z.literal('Authorization failed due to insufficient permissions.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })

export type Error403 = z.infer<typeof Error403Schema>

export const Error404Schema = z
  .object({
    name: z.literal('RESOURCE_NOT_FOUND').exactOptional(),
    message: z.literal('The specified resource does not exist.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })

export type Error404 = z.infer<typeof Error404Schema>

export const Error409Schema = z
  .object({
    name: z.literal('RESOURCE_CONFLICT').exactOptional(),
    message: z
      .literal('The server has detected a conflict while processing this request.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = z.infer<typeof Error409Schema>

export const Error415Schema = z
  .object({
    name: z.literal('UNSUPPORTED_MEDIA_TYPE').exactOptional(),
    message: z
      .literal("The server does not support the request payload's media type.")
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: "The server does not support the request payload's media type." })

export type Error415 = z.infer<typeof Error415Schema>

export const Error422Schema = z
  .object({
    name: z.literal('UNPROCESSABLE_ENTITY').exactOptional(),
    message: z
      .literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })

export type Error422 = z.infer<typeof Error422Schema>

export const Error500Schema = z
  .object({
    name: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
    message: z.literal('An internal server error occurred.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    examples: [
      {
        name: 'INTERNAL_SERVER_ERROR',
        message: 'An internal server error occurred.',
        debug_id: '90957fca61718',
        links: [
          {
            href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
            rel: 'information_link',
          },
        ],
      },
    ],
  })

export type Error500 = z.infer<typeof Error500Schema>

export const Error503Schema = z
  .object({
    name: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
    message: z.literal('Service Unavailable.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorDefaultSchema = z
  .xor([
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ])
  .meta({ description: 'The default error response.' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const EscalateSchema = z
  .object({
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'The notes about the escalation of the dispute to a claim.' })
      .exactOptional(),
    buyer_escalation_reason: BuyerEscalationReasonSchema.exactOptional(),
  })
  .meta({ description: 'A merchant request to escalate a dispute, by ID, to a PayPal claim.' })

export type Escalate = z.infer<typeof EscalateSchema>

export const EscalateResponseSchema = z
  .object({ links: DefinitionsLinkDescriptionListSchema.exactOptional() })
  .meta({ description: 'The response for escalate action.' })

export type EscalateResponse = z.infer<typeof EscalateResponseSchema>

export const MakeOfferSchema = z
  .object({
    note: z
      .string()
      .regex(/^(.|\r?\n)*$/)
      .min(1)
      .max(2000)
      .meta({ description: "The merchant's notes about the offer." }),
    offer_amount: MoneySchema.meta({
      description: 'The amount proposed to resolve the dispute.',
    }).exactOptional(),
    return_shipping_address: AddressPortableSchema.meta({
      description:
        'The return address for the item. Required when the customer must return an item to the merchant for the <code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code> dispute reason, especially if the refund amount is less than the dispute amount.',
    }).exactOptional(),
    invoice_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
      })
      .exactOptional(),
    offer_type: OfferTypeSchema,
  })
  .meta({ description: 'A merchant request to make an offer to resolve a dispute.' })

export type MakeOffer = z.infer<typeof MakeOfferSchema>

export const PatchSchema = z
  .object({
    op: z
      .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
      .meta({ description: 'The operation.' }),
    path: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The JSON patch object to apply partial updates to resources.' })

export type Patch = z.infer<typeof PatchSchema>

export const PatchRequestSchema = z
  .array(PatchSchema)
  .meta({ description: 'An array of JSON patch objects to apply partial updates to resources.' })

export type PatchRequest = z.infer<typeof PatchRequestSchema>

export const RequireEvidenceSchema = z
  .object({
    action: z
      .enum(['BUYER_EVIDENCE', 'SELLER_EVIDENCE'])
      .meta({
        description:
          'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
      }),
  })
  .meta({
    description:
      'Sandbox only. Updates the state of a dispute, by ID, to either <code>WAITING_FOR_BUYER_RESPONSE</code> or <code>WAITING_FOR_SELLER_RESPONSE</code>. This state change enables either the customer or merchant to submit evidence for the dispute. Specify an <code>action</code> value in the JSON request body to indicate whether the state change enables the customer or merchant to submit evidence.',
  })

export type RequireEvidence = z.infer<typeof RequireEvidenceSchema>

export const SubsequentActionSchema = z
  .object({ links: DefinitionsLinkDescriptionListSchema.exactOptional() })
  .meta({ description: 'The subsequent action.' })

export type SubsequentAction = z.infer<typeof SubsequentActionSchema>

export const StartTimeParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
  .default('Current date and time')
export const DisputedTransactionIdParamsSchema = z
  .string()
  .regex(/^[0-9A-Z_]+$/)
  .min(1)
  .max(255)
export const PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(50),
  )
  .default(10)
export const NextPageTokenParamsSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]+$/)
  .min(1)
  .max(255)
  .default('The first page of data')
export const DisputeStateParamsSchema = z
  .string()
  .regex(/^[0-9A-Z_]+$/)
  .min(1)
  .max(2000)
export const UpdateTimeBeforeParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
export const UpdateTimeAfterParamsSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
export const IdParamsSchema = z
  .string()
  .regex(/^[A-Za-z0-9-]+$/)
  .min(1)
  .max(255)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/disputes/read-seller':
          'This privilege allows client to read and search a disputes of a merchant but gets only a limited and allowed set of fields back .',
        'https://uri.paypal.com/services/disputes/read-buyer':
          'This privilege allows client to read and search disputes but returns a limited and allowed set of fields back.',
        'https://uri.paypal.com/services/disputes/read-ebay':
          'This privilege allows client to read and search a disputes of an user but gets only a limited and allowed set of fields back to ebay.',
        'https://uri.paypal.com/services/disputes/read':
          'This privilege allows client to read and search a dispute of an user with all fields.',
        'https://uri.paypal.com/services/disputes/webhooks':
          'This privilege allows webhook platform to read a dispute event',
        'https://uri.paypal.com/services/disputes/create':
          'This privilege allows client to validate eligibility and create a dispute on his transaction(s).',
        'https://uri.paypal.com/services/disputes/update-seller':
          'This privilege allows client to update a dispute (Merchant actions).',
        'https://uri.paypal.com/services/disputes/update-buyer':
          'This privilege allows client to update a dispute (customer actions).',
        'https://uri.paypal.com/services/referred-disputes/readwrite':
          'This privilege allows client to read and update a referred dispute.',
        'https://uri.paypal.com/services/disputes/read-partner':
          'This privilege allows client to read and search disputes but returns a limited and allowed set of fields back.',
        'https://uri.paypal.com/services/disputes/update-partner':
          'This privilege allows client to update a dispute (Partner actions).',
      },
    },
  },
}

export const EvidencesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        'evidence-file': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
      }),
    },
  },
}

export const getV1CustomerDisputesHandler = defineHandler({
  query: z.object({
    start_time: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64)
      .default('Current date and time')
      .exactOptional(),
    disputed_transaction_id: z
      .string()
      .regex(/^[0-9A-Z_]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(10)
      .exactOptional(),
    next_page_token: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .min(1)
      .max(255)
      .default('The first page of data')
      .exactOptional(),
    dispute_state: z
      .string()
      .regex(/^[0-9A-Z_]+$/)
      .min(1)
      .max(2000)
      .exactOptional(),
    update_time_before: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64)
      .exactOptional(),
    update_time_after: z
      .string()
      .regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      )
      .min(20)
      .max(64)
      .exactOptional(),
  }),
  response: DisputeSearchSchema,
})

export const getV1CustomerDisputesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  response: DisputeSchema,
})

export const patchV1CustomerDisputesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PatchSchema),
    )
    .meta({ description: 'An array of JSON patch objects to apply partial updates to resources.' }),
  json: PatchRequestSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdProvideEvidenceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    'evidence-file': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
  }),
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdAppealHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    'evidence-file': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
  }),
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdAcceptClaimHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    'accept-claim-document': z
      .file()
      .meta({ description: 'A file with evidence.' })
      .exactOptional(),
  }),
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdAdjudicateHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: AdjudicateSchema,
  json: AdjudicateSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdRequireEvidenceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: RequireEvidenceSchema,
  json: RequireEvidenceSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdEscalateHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: EscalateSchema,
  json: EscalateSchema,
  response: EscalateResponseSchema,
})

export const postV1CustomerDisputesIdSendMessageHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    message_document: z
      .file()
      .meta({ description: 'A file that contains any additional info about the message posted.' })
      .exactOptional(),
  }),
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdMakeOfferHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: MakeOfferSchema,
  json: MakeOfferSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdAcceptOfferHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: AcceptOfferSchema,
  json: AcceptOfferSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdDenyOfferHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: DenyOfferSchema,
  json: DenyOfferSchema,
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdAcknowledgeReturnItemHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    acknowledgement_document: z
      .file()
      .meta({ description: 'A file with evidence.' })
      .exactOptional(),
  }),
  response: SubsequentActionSchema,
})

export const postV1CustomerDisputesIdProvideSupportingInfoHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/)
      .min(1)
      .max(255),
  }),
  form: z.object({
    'supporting document': z.file().meta({ description: 'A file with evidence.' }).exactOptional(),
  }),
  response: SubsequentActionSchema,
})
