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

export const AcceptClaimTypeSchema = Type.Union(
  [
    Type.Literal('REFUND'),
    Type.Literal('REFUND_WITH_RETURN'),
    Type.Literal('PARTIAL_REFUND'),
    Type.Literal('REFUND_WITH_RETURN_SHIPMENT_LABEL'),
  ],
  {
    ref: 'accept_claim_type',
    description: 'The refund type proposed by the merchant for the dispute.',
  },
)

export type AcceptClaimType = Static<typeof AcceptClaimTypeSchema>

export const AcceptClaimTypeListSchema = Type.Array(AcceptClaimTypeSchema, {
  ref: 'accept_claim_type_list',
  minItems: 1,
  maxItems: 10,
  description: 'The types of refund the merchant can provide the customer.',
})

export type AcceptClaimTypeList = Static<typeof AcceptClaimTypeListSchema>

export const AcceptClaimResponseOptionsSchema = Type.Object(
  { accept_claim_types: Type.Optional(AcceptClaimTypeListSchema) },
  {
    ref: 'accept_claim_response_options',
    description: 'The allowed response options when the merchant is accepting the claim.',
  },
)

export type AcceptClaimResponseOptions = Static<typeof AcceptClaimResponseOptionsSchema>

export const AcceptOfferSchema = Type.Object(
  {
    note: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
      }),
    ),
  },
  {
    ref: 'accept_offer',
    description: 'A customer request to accept the offer made by the merchant.',
  },
)

export type AcceptOffer = Static<typeof AcceptOfferSchema>

export const AcknowledgementTypeSchema = Type.Union(
  [
    Type.Literal('ITEM_RECEIVED'),
    Type.Literal('ITEM_NOT_RECEIVED'),
    Type.Literal('DAMAGED'),
    Type.Literal('EMPTY_PACKAGE_OR_DIFFERENT'),
    Type.Literal('MISSING_ITEMS'),
  ],
  {
    ref: 'acknowledgement_type',
    description:
      'The type of acknowledgement allowed for the merchant after the customer has returned the item. The merchant can update whether the item was received and is as expected or if the item was not received.',
    readOnly: true,
  },
)

export type AcknowledgementType = Static<typeof AcknowledgementTypeSchema>

export const AcknowledgementTypeListSchema = Type.Array(AcknowledgementTypeSchema, {
  ref: 'acknowledgement_type_list',
  minItems: 1,
  maxItems: 10,
  description: 'The types of response when the merchant acknowledges a returned item.',
})

export type AcknowledgementTypeList = Static<typeof AcknowledgementTypeListSchema>

export const AcknowledgeReturnItemResponseOptionsSchema = Type.Object(
  { acknowledgement_types: Type.Optional(AcknowledgementTypeListSchema) },
  {
    ref: 'acknowledge_return_item_response_options',
    description:
      'The allowed response options when the seller acknowledges that the buyer has returned an item for the dispute.',
  },
)

export type AcknowledgeReturnItemResponseOptions = Static<
  typeof AcknowledgeReturnItemResponseOptionsSchema
>

export const ActionInfoSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACKNOWLEDGE_RETURN_ITEM'),
          Type.Literal('ACCEPT_CLAIM'),
          Type.Literal('PROVIDE_EVIDENCE'),
          Type.Literal('APPEAL'),
          Type.Literal('CANCEL'),
          Type.Literal('CHANGE_REASON'),
          Type.Literal('ESCALATE'),
        ],
        { description: 'The action for which the evidence was requested or submitted.' },
      ),
    ),
    response_option: Type.Optional(
      Type.String({
        pattern: '^[A-Z_]+$',
        minLength: 1,
        maxLength: 255,
        description:
          'The response option for the corresponding action. Possible values:<ul><li><a href="/docs/api/customer-disputes/v1/#definition-acknowledgement_type">Acknowledgement Types</a></li><li><a href="/docs/api/customer-disputes/v1/#definition-response-accept_claim_type">Accept Claim types</a></li></ul>.',
      }),
    ),
    mandatory: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the evidence is mandatory for the corresponding action and response option.',
      }),
    ),
  },
  {
    ref: 'action_info',
    description:
      'The extended properties for a evidence. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory.',
  },
)

export type ActionInfo = Static<typeof ActionInfoSchema>

export const AddressDetailsSchema = Type.Object(
  {
    street_number: Type.Optional(
      Type.String({ maxLength: 100, description: 'The street number.' }),
    ),
    street_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street name. Just `Drury` in `Drury Lane`.',
      }),
    ),
    street_type: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      }),
    ),
    delivery_service: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The delivery service. Post office box, bag number, or post office name.',
      }),
    ),
    building_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      }),
    ),
    sub_building: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      }),
    ),
  },
  {
    ref: 'address_details',
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  },
)

export type AddressDetails = Static<typeof AddressDetailsSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressPortableSchema = Type.Object(
  {
    address_line_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      }),
    ),
    address_line_2: Type.Optional(
      Type.String({
        maxLength: 300,
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    address_line_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      }),
    ),
    admin_area_2: Type.Optional(
      Type.String({
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        maxLength: 60,
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: Type.Optional(AddressDetailsSchema),
  },
  {
    ref: 'address_portable',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export type AddressPortable = Static<typeof AddressPortableSchema>

export const AdjudicateSchema = Type.Object(
  {
    adjudication_outcome: Type.Union([Type.Literal('BUYER_FAVOR'), Type.Literal('SELLER_FAVOR')], {
      description: 'The outcome of the adjudication.',
    }),
  },
  {
    ref: 'adjudicate',
    description: "A request to settle a dispute in either the customer's or merchant's favor.",
  },
)

export type Adjudicate = Static<typeof AdjudicateSchema>

export const AdjudicationTypeSchema = Type.Union(
  [
    Type.Literal('DENY_BUYER'),
    Type.Literal('PAYOUT_TO_BUYER'),
    Type.Literal('PAYOUT_TO_SELLER'),
    Type.Literal('RECOVER_FROM_SELLER'),
  ],
  { ref: 'adjudication_type', description: 'The type of adjudication.' },
)

export type AdjudicationType = Static<typeof AdjudicationTypeSchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const AdjudicationReasonSchema = Type.Union(
  [
    Type.Literal('AMOUNT_DIFFERENCE_EXPECTED_DUE_TO_FEES'),
    Type.Literal('BILLING_AGREEMENT_CHANGE_DISCLOSED'),
    Type.Literal('BILLING_AGREEMENT_CHANGE_NOT_DISCLOSED'),
    Type.Literal('BILLING_AGREEMENT_DATE_CHANGE_DISCLOSED'),
    Type.Literal('BILLING_AGREEMENT_DATE_CHANGE_NOT_DISCLOSED'),
    Type.Literal('BUYER_ATTEMPTED_RETURN'),
    Type.Literal('BUYER_BILLED_ONLY_ONCE'),
    Type.Literal('BUYER_CANCELLED_CASE'),
    Type.Literal('BUYER_CANCELLED_SERVICE'),
    Type.Literal('BUYER_FAILED_TO_DESCRIBE_ISSUE'),
    Type.Literal('BUYER_HAS_POSSESSION_OF_THE_MERCHANDISE_OR_SERVICE'),
    Type.Literal('BUYER_MADE_NO_ATTEMPT_TO_RESOLVE_WITH_SELLER'),
    Type.Literal('BUYER_NOT_IN_POSSESSION_OF_ITEM_TO_RETURN'),
    Type.Literal('BUYER_PROVIDED_CREDIT_RECEIPT'),
    Type.Literal('BUYER_RECEIVED_DUPLICATE_REFUND'),
    Type.Literal('CANCELLED_PER_TERMS_OF_BILLING_AGREEMENT'),
    Type.Literal('CARD_NOT_STOLEN'),
    Type.Literal('CARD_NOT_STOLEN_BEFORE_AUTH'),
    Type.Literal('CUSTOMER_RECOGNIZES_TRANSACTION'),
    Type.Literal('DECISION_BASED_ON_AVAILABLE_INFORMATION'),
    Type.Literal('DELIVERY_AFTER_EXPECTED_DELIVERY_DATE'),
    Type.Literal('DELIVERY_DUE_WITHIN_EXPECTED_DELIVERY_DATE'),
    Type.Literal('DELIVERY_OR_SERVICE_REFUSED'),
    Type.Literal('DOCUMENTATION_MATCHES_AMOUNT_CHARGED'),
    Type.Literal('DOCUMENTATION_MATCHES_AMOUNT_IN_PAYPAL_ACCOUNT'),
    Type.Literal('DUPLICATE_ADD_FUNDS'),
    Type.Literal('EFFORTLESS_SELLER_PROTECTION'),
    Type.Literal('IN_PERSON_DELIVERY'),
    Type.Literal('INELIGIBLE_BUYER_PROTECTION_POLICY'),
    Type.Literal('INELIGIBLE_SELLER_PROTECTION_POLICY'),
    Type.Literal('INQUIRY_OFFER_ITEM_REPLACED'),
    Type.Literal('INQUIRY_OFFER_PARTIAL_REFUND'),
    Type.Literal('INQUIRY_OFFER_REFUND_WITH_ITEM_RETURN'),
    Type.Literal('INQUIRY_OFFER_REFUND_WITH_REPLACEMENT'),
    Type.Literal('INVALID_APPEAL_REASON'),
    Type.Literal('INVALID_CHARGEBACK_SELLER_FAVOUR'),
    Type.Literal('INVALID_DELIVERY_PROOF'),
    Type.Literal('INVALID_DELIVERY_PROOF_SIGNATURE'),
    Type.Literal('INVALID_DOCUMENTATION'),
    Type.Literal('INVALID_PROOF_OF_SHIPMENT'),
    Type.Literal('INVALID_REFUND_PROOF'),
    Type.Literal('INVALID_RETURN_DELIVERY_NO_SIGNATURE_PROOF'),
    Type.Literal('INVALID_RETURN_DELIVERY_PROOF'),
    Type.Literal('INVALID_TRACKING'),
    Type.Literal('ITEM_ALTERED_REPAIRED'),
    Type.Literal('ITEM_NOT_AS_ADVERTISED'),
    Type.Literal('ITEM_NOT_AS_DESCRIBED'),
    Type.Literal('ITEM_NOT_DAMAGED'),
    Type.Literal('ITEM_NOT_DELIVERED'),
    Type.Literal('ITEM_NOT_RETURNED_TO_SELLER'),
    Type.Literal('ITEM_NOT_SHIPPED'),
    Type.Literal('ITEM_OF_DIFFERENT_QUALITY_OR_QUANTITY'),
    Type.Literal('ITEM_OUT_OF_STOCK_AND_NOT_DELIVERED'),
    Type.Literal('ITEM_RETURNED_TO_SELLER'),
    Type.Literal('ITEM_SERVICE_MISREPRESENTED'),
    Type.Literal('ITEM_SERVICE_NOT_MISREPRESENTED'),
    Type.Literal('ITEM_SERVICE_RECEIVED_BY_BUYER'),
    Type.Literal('ITEM_SOLD_AS_DESCRIBED'),
    Type.Literal('ITEM_VALUE_UNAFFECTED'),
    Type.Literal('MULTIPLE_APPEALS_WITH_SAME_REASON'),
    Type.Literal('NO_DOCUMENTATION_FROM_BUYER'),
    Type.Literal('NO_DOCUMENTATION_SUPPORTING_DUE_OF_CREDIT'),
    Type.Literal('NO_PROOF_OF_DELIVERY'),
    Type.Literal('NO_PROOF_OF_DELIVERY_INTANGIBLE'),
    Type.Literal('NO_PROTECTION_FOR_DIGITAL_GOODS_SERVICE'),
    Type.Literal('NO_RESPONSE_FROM_BUYER'),
    Type.Literal('NO_RESPONSE_FROM_BUYER_FOR_ADDITIONAL_INFO_REQUEST'),
    Type.Literal('NO_SELLER_RESPONSE'),
    Type.Literal('NO_SELLER_RESPONSE_FOR_ADDITIONAL_INFO_REQUEST'),
    Type.Literal('NO_VALID_SHIPMENT_PROOF'),
    Type.Literal('NOT_A_BILLING_ERROR'),
    Type.Literal('NOT_AN_UNAUTHORIZED_TRANSACTION'),
    Type.Literal('NOT_DUPLICATE_FUNDS_ADDED_ONCE'),
    Type.Literal('NOT_DUPLICATE_FUNDS_WITHDRAWN_ONCE'),
    Type.Literal('NOT_SHIPPED_TO_CORRECT_ADDRESS'),
    Type.Literal('PARTIAL_REFUND_ISSUED_FOR_MISSING_ITEMS'),
    Type.Literal('PARTIAL_REFUND_OFFER_ACCEPTED'),
    Type.Literal('PAYMENT_REVERSED_ALREADY'),
    Type.Literal('POS_SUBMITTED_INSTEAD_OF_POD'),
    Type.Literal('PREAUTH_INSTALLMENT_DUE'),
    Type.Literal('PROOF_OF_BILLING_AFTER_CANCELLATION_ACCEPTED'),
    Type.Literal('PROOF_OF_DUPLICATE_DENIED_OR_INSUFFICIENT'),
    Type.Literal('PROOF_OF_INCORRECT_TRANSACTION_AMOUNT_ACCEPTED'),
    Type.Literal('PROOF_OF_PAID_BY_OTHER_MEANS_NOT_SUBMITTED'),
    Type.Literal('PROOF_OF_TRACKING_NOT_SUBMITTED'),
    Type.Literal('PROTECTED_BY_PAYPAL'),
    Type.Literal('REPRESENTED_BY_PAYPAL'),
    Type.Literal('SELLER_ACCEPTED_MULTIPLE_PAYMENTS'),
    Type.Literal('SELLER_AGREED_REFUND_WITHOUT_RETURN'),
    Type.Literal('SELLER_AGREED_TO_ISSUE_CREDIT'),
    Type.Literal('SELLER_ISSUED_CREDIT_TO_BUYER'),
    Type.Literal('SELLER_ISSUED_REFUND'),
    Type.Literal('SELLER_NOT_REACHABLE'),
    Type.Literal('SELLER_RECEIVED_PAYMENT_TWICE_OR_FOR_REPLACEMENT'),
    Type.Literal('SELLER_REFUSED_REFUND'),
    Type.Literal('SELLER_REFUSED_RETURN'),
    Type.Literal('SELLER_SURCHARGED_BUYER'),
    Type.Literal('SERVICE_NOT_COMPLETED_AS_AGREED'),
    Type.Literal('SHIPPING_COMPANY_WONT_SHIP'),
    Type.Literal('TRACKING_PROOF_NOT_ENOUGH'),
    Type.Literal('TRANSACTION_AUTHORIZED_BY_CARDHOLDER'),
    Type.Literal('TRANSACTION_CANCELLED_AFTER_AUTHORIZATION_DATE'),
    Type.Literal('TRANSACTION_CANCELLED_BEFORE_SHIPMENT_SERVICE_DATE'),
    Type.Literal('TRANSACTION_MATCHES_BUYER_SPENDING_PATTERN'),
    Type.Literal('TRANSACTION_PROCESSED_CORRECTLY'),
    Type.Literal('TRUSTED_BUYER_PAYOUT'),
    Type.Literal('UNUSED_SHIPPING_LABEL'),
    Type.Literal('VALID_PROOF_OF_DELIVERY'),
    Type.Literal('VALID_PROOF_OF_DELIVERY_WITH_SIGNATURE'),
    Type.Literal('VALID_PROOF_OF_REFUND'),
    Type.Literal('VALID_PROOF_SUPPORTING_CLAIM'),
    Type.Literal('VALID_RETURN_DELIVERY_PROOF'),
    Type.Literal('VALID_RETURN_DELIVERY_PROOF_WITH_SIGNATURE'),
    Type.Literal('VALID_SHIPMENT_PROOF'),
    Type.Literal('VALUE_AFFECTED_SIGNIFICANTLY'),
    Type.Literal('PROTECTION_POLICY_APPLIES'),
    Type.Literal('SNAD_DELAYED_FILING'),
    Type.Literal('FUNDS_TRANSFERRED_TO_INCORRECT_RECIPIENT'),
  ],
  { ref: 'adjudication_reason', description: 'The reason for the adjudication type.' },
)

export type AdjudicationReason = Static<typeof AdjudicationReasonSchema>

export const DisputeLifecycleStageSchema = Type.Union(
  [
    Type.Literal('INQUIRY'),
    Type.Literal('CHARGEBACK'),
    Type.Literal('PRE_ARBITRATION'),
    Type.Literal('ARBITRATION'),
  ],
  {
    ref: 'dispute_lifecycle_stage',
    description: 'The stage in the dispute lifecycle.',
    readOnly: true,
  },
)

export type DisputeLifecycleStage = Static<typeof DisputeLifecycleStageSchema>

export const AdjudicationSchema = Type.Object(
  {
    type: AdjudicationTypeSchema,
    adjudication_time: DateTimeSchema,
    reason: Type.Optional(AdjudicationReasonSchema),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
  },
  { ref: 'adjudication', description: 'The Adjudication details for the dispute.' },
)

export type Adjudication = Static<typeof AdjudicationSchema>

export const AdjudicationListSchema = Type.Array(AdjudicationSchema, {
  ref: 'adjudication_list',
  minItems: 1,
  maxItems: 10,
  description: 'The Teammate Adjudication details for the dispute.',
})

export type AdjudicationList = Static<typeof AdjudicationListSchema>

export const AgreedRefundDetailsSchema = Type.Object(
  {
    merchant_agreed_refund: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether merchant has agreed to refund the buyer or not.',
      }),
    ),
    merchant_agreed_refund_time: Type.Optional(DateTimeSchema),
  },
  {
    ref: 'agreed_refund_details',
    description: 'Details of Agreed Refund between customer and merchant.',
  },
)

export type AgreedRefundDetails = Static<typeof AgreedRefundDetailsSchema>

export const OfferTypeSchema = Type.Union(
  [
    Type.Literal('REFUND'),
    Type.Literal('REFUND_WITH_RETURN'),
    Type.Literal('REFUND_WITH_REPLACEMENT'),
    Type.Literal('REPLACEMENT_WITHOUT_REFUND'),
  ],
  { ref: 'offer_type', description: 'The merchant-proposed offer type for the dispute.' },
)

export type OfferType = Static<typeof OfferTypeSchema>

export const OfferTypeListSchema = Type.Array(OfferTypeSchema, {
  ref: 'offer_type_list',
  minItems: 1,
  maxItems: 10,
  description: 'The types of offer the merchant can offer the customer.',
})

export type OfferTypeList = Static<typeof OfferTypeListSchema>

export const MakeOfferResponseOptionsSchema = Type.Object(
  { offer_types: Type.Optional(OfferTypeListSchema) },
  {
    ref: 'make_offer_response_options',
    description: 'The allowed response options when the merchant makes offer to the customer.',
  },
)

export type MakeOfferResponseOptions = Static<typeof MakeOfferResponseOptionsSchema>

export const AllowedResponseOptionsSchema = Type.Object(
  {
    acknowledge_return_item: Type.Optional(AcknowledgeReturnItemResponseOptionsSchema),
    accept_claim: Type.Optional(AcceptClaimResponseOptionsSchema),
    make_offer: Type.Optional(MakeOfferResponseOptionsSchema),
  },
  {
    ref: 'allowed_response_options',
    description: 'The allowed response options for the buyer/seller update actions.',
  },
)

export type AllowedResponseOptions = Static<typeof AllowedResponseOptionsSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const MoneySchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: Type.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    }),
  },
  {
    ref: 'money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export type Money = Static<typeof MoneySchema>

export const CryptocurrencySymbolSchema = Type.Union(
  [
    Type.Literal('BTC'),
    Type.Literal('ETH'),
    Type.Literal('BCH'),
    Type.Literal('LTC'),
    Type.Literal('PYUSD'),
    Type.Literal('LINK'),
    Type.Literal('SOL'),
    Type.Literal('MATIC'),
  ],
  {
    ref: 'cryptocurrency_symbol',
    description:
      'The cryptocurrency symbol or code ticker options. Assigned by liquidity providers and exchanges.',
  },
)

export type CryptocurrencySymbol = Static<typeof CryptocurrencySymbolSchema>

export const CryptocurrencyQuantitySchema = Type.String({
  ref: 'cryptocurrency_quantity',
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  minLength: 1,
  maxLength: 40,
  description:
    'The quantity of a cryptocurrency asset. This is a decimal number with a scale defined for each cryptocurrency by its founders. For example, Bitcoin (BTC) has 8 as its scale, Ethereum (ETH) has 18 as its scale. The PayPal Cryptocurrency platform handles the scale to 8 digits for Bitcoin. including its forks or offshoots, as well as Ethereum.',
})

export type CryptocurrencyQuantity = Static<typeof CryptocurrencyQuantitySchema>

export const CryptocurrencySubunitsQuantitySchema = Type.String({
  ref: 'cryptocurrency_subunits_quantity',
  pattern: '^-?[0-9]+$',
  minLength: 1,
  maxLength: 81,
  description:
    "The quantity of a cryptocurrency asset in the currency's sub units.<br/>Amount is an integer in a string format.<br/>Floating point should be avoided to avoid precision errors. For example: <li>Bitcoin(BTC) has 8 decimals,</li> so 1 BTC will be represented as 100000000 (1 followed by 8 zeroes). <li>Ethereum(ETH) has 18 decimals,</li> so 1 ETH will be represented as 1000000000000000000 (1 followed by 18 zeroes).",
})

export type CryptocurrencySubunitsQuantity = Static<typeof CryptocurrencySubunitsQuantitySchema>

export const CryptocurrencyDecimalsSchema = Type.Integer({
  ref: 'cryptocurrency_decimals',
  minimum: 0,
  maximum: 40,
  description:
    "The number of decimal digits supported by this cryptocurrency. For example, for Bitcoin this value is 8 because there are 10^8 satoshis in one Bitcoin and for Ethereum it's 18 since there are 10^18 wei in one Ether.",
})

export type CryptocurrencyDecimals = Static<typeof CryptocurrencyDecimalsSchema>

export const CryptocurrencySchema = Type.Object(
  {
    asset_symbol: CryptocurrencySymbolSchema,
    quantity: CryptocurrencyQuantitySchema,
    quantity_in_subunits: Type.Optional(CryptocurrencySubunitsQuantitySchema),
    decimals: Type.Optional(CryptocurrencyDecimalsSchema),
  },
  {
    ref: 'cryptocurrency',
    description:
      'The details needed to represent a specific cryptocurrency balance, such as its symbol and quantity.',
  },
)

export type Cryptocurrency = Static<typeof CryptocurrencySchema>

export const BuyerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[^~!@#$%^*()_{}:|\\t\\n/]+$',
        minLength: 1,
        maxLength: 2000,
        description: "The customer's name.",
      }),
    ),
  },
  {
    ref: 'buyer',
    description:
      "The details for the customer who funds the payment. For example, the customer's first name, last name, and email address.",
  },
)

export type Buyer = Static<typeof BuyerSchema>

export const EmailAddressSchema = Type.String({
  ref: 'email_address',
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const SellerSchema = Type.Object(
  {
    email: Type.Optional(EmailAddressSchema),
    merchant_id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Za-z]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The PayPal account ID for the merchant.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        pattern: '^[^~!@#$%^*()_{}:|\\t\\n/]+$',
        minLength: 1,
        maxLength: 2000,
        description: 'The name of the merchant.',
      }),
    ),
  },
  {
    ref: 'seller',
    description:
      'The details for the merchant who receives the funds and fulfills the order. For example, merchant ID, and contact email address.',
  },
)

export type Seller = Static<typeof SellerSchema>

export const DisputeReasonSchema = Type.Union(
  [
    Type.Literal('MERCHANDISE_OR_SERVICE_NOT_RECEIVED'),
    Type.Literal('MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED'),
    Type.Literal('UNAUTHORISED'),
    Type.Literal('CREDIT_NOT_PROCESSED'),
    Type.Literal('DUPLICATE_TRANSACTION'),
    Type.Literal('INCORRECT_AMOUNT'),
    Type.Literal('PAYMENT_BY_OTHER_MEANS'),
    Type.Literal('CANCELED_RECURRING_BILLING'),
    Type.Literal('PROBLEM_WITH_REMITTANCE'),
    Type.Literal('OTHER'),
  ],
  {
    ref: 'dispute_reason',
    description:
      'The reason for the item-level dispute. For information about the required information for each dispute reason and associated evidence type, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
  },
)

export type DisputeReason = Static<typeof DisputeReasonSchema>

export const ItemTypeSchema = Type.Union(
  [
    Type.Literal('PRODUCT'),
    Type.Literal('SERVICE'),
    Type.Literal('BOOKING'),
    Type.Literal('DIGITAL_DOWNLOAD'),
  ],
  { ref: 'item_type', description: 'The type of the item which has the issue.' },
)

export type ItemType = Static<typeof ItemTypeSchema>

export const ItemProductDetailsSchema = Type.Any({ ref: 'item_product_details' })

export type ItemProductDetails = Static<typeof ItemProductDetailsSchema>

export const ItemServiceDetailsSchema = Type.Any({ ref: 'item_service_details' })

export type ItemServiceDetails = Static<typeof ItemServiceDetailsSchema>

export const ItemBookingDetailsSchema = Type.Any({ ref: 'item_booking_details' })

export type ItemBookingDetails = Static<typeof ItemBookingDetailsSchema>

export const ItemDigitalDownloadDetailsSchema = Type.Any({ ref: 'item_digital_download_details' })

export type ItemDigitalDownloadDetails = Static<typeof ItemDigitalDownloadDetailsSchema>

export const ItemCancellationDetailsSchema = Type.Any({ ref: 'item_cancellation_details' })

export type ItemCancellationDetails = Static<typeof ItemCancellationDetailsSchema>

export const ItemAgreedRefundDetailsSchema = Type.Any({ ref: 'item_agreed_refund_details' })

export type ItemAgreedRefundDetails = Static<typeof ItemAgreedRefundDetailsSchema>

export const ItemInfoSchema = Type.Object(
  {
    item_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
      }),
    ),
    item_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The item name.',
      }),
    ),
    item_description: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The item description.',
      }),
    ),
    item_quantity: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,9}$',
        minLength: 1,
        maxLength: 10,
        description: 'The count of the item in the dispute. Must be a whole number.',
      }),
    ),
    partner_transaction_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 1,
        maxLength: 255,
        description:
          'The ID of the transaction in the partner system. The partner transaction ID is returned at an item level because the partner might show different transactions for different items in the cart.',
      }),
    ),
    reason: Type.Optional(DisputeReasonSchema),
    dispute_amount: Type.Optional(MoneySchema),
    notes: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'Any notes provided with the item.',
      }),
    ),
    item_type: Type.Optional(ItemTypeSchema),
    product_details: Type.Optional(ItemProductDetailsSchema),
    service_details: Type.Optional(ItemServiceDetailsSchema),
    booking_details: Type.Optional(ItemBookingDetailsSchema),
    digital_download_details: Type.Optional(ItemDigitalDownloadDetailsSchema),
    cancellation_details: Type.Optional(ItemCancellationDetailsSchema),
    agreed_refund_details: Type.Optional(ItemAgreedRefundDetailsSchema),
  },
  {
    ref: 'item_info',
    description: 'The information for a purchased item in a disputed transaction.',
  },
)

export type ItemInfo = Static<typeof ItemInfoSchema>

export const ItemInfoListSchema = Type.Array(ItemInfoSchema, {
  ref: 'item_info_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of items that were purchased as part of the transaction.',
  readOnly: true,
})

export type ItemInfoList = Static<typeof ItemInfoListSchema>

export const PaymentProcessorSchema = Type.Any({ ref: 'payment_processor' })

export type PaymentProcessor = Static<typeof PaymentProcessorSchema>

export const TransactionInfoSchema = Type.Object(
  {
    buyer_transaction_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID, as seen by the customer, for this transaction.',
      }),
    ),
    seller_transaction_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID, as seen by the merchant, for this transaction.',
      }),
    ),
    reference_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID, as seen by the partner, for this transaction.',
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    transaction_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('UNCLAIMED'),
          Type.Literal('DENIED'),
          Type.Literal('FAILED'),
          Type.Literal('HELD'),
          Type.Literal('PENDING'),
          Type.Literal('PARTIALLY_REFUNDED'),
          Type.Literal('REFUNDED'),
          Type.Literal('REVERSED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The transaction status.' },
      ),
    ),
    gross_amount: Type.Optional(MoneySchema),
    gross_asset: Type.Optional(CryptocurrencySchema),
    invoice_number: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9:\\-|]+$',
        minLength: 1,
        maxLength: 127,
        description: 'The ID of the invoice for the payment.',
      }),
    ),
    custom: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'A free-text field that is entered by the merchant during checkout.',
      }),
    ),
    buyer: Type.Optional(BuyerSchema),
    seller: Type.Optional(SellerSchema),
    items: Type.Optional(ItemInfoListSchema),
    payment_processor: Type.Optional(PaymentProcessorSchema),
  },
  { ref: 'transaction_info', description: 'The information about the disputed transaction.' },
)

export type TransactionInfo = Static<typeof TransactionInfoSchema>

export const DuplicateTransactionSchema = Type.Object(
  {
    received_duplicate: Type.Optional(
      Type.Boolean({
        description: 'If `true`, indicates that a duplicate transaction was received.',
      }),
    ),
    original_transaction: Type.Optional(TransactionInfoSchema),
  },
  { ref: 'duplicate_transaction', description: 'The duplicate transaction details.' },
)

export type DuplicateTransaction = Static<typeof DuplicateTransactionSchema>

export const IncorrectTransactionAmountSchema = Type.Object(
  {
    correct_transaction_amount: Type.Optional(MoneySchema),
    correct_transaction_asset: Type.Optional(CryptocurrencySchema),
    correct_transaction_time: Type.Optional(DateTimeSchema),
  },
  { ref: 'incorrect_transaction_amount', description: 'The incorrect transaction amount details.' },
)

export type IncorrectTransactionAmount = Static<typeof IncorrectTransactionAmountSchema>

export const PaymentByOtherMeansSchema = Type.Object(
  {
    charge_different_from_original: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, indicates that a charge was made that is different from the original charge.',
      }),
    ),
    received_duplicate: Type.Optional(
      Type.Boolean({
        description: 'If `true`, indicates that a duplicate transaction was received.',
      }),
    ),
    payment_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('CASH'),
          Type.Literal('CREDIT_CARD'),
          Type.Literal('CHECK'),
          Type.Literal('PAYPAL'),
          Type.Literal('DEBIT_CARD'),
          Type.Literal('GIFT_CARD'),
          Type.Literal('BANK_TRANSFER'),
        ],
        { description: 'The payment method.' },
      ),
    ),
    payment_instrument_suffix: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 2,
        maxLength: 4,
        description:
          'Last 2-4 characters of the payment instrument. For payment_method CHECK, payment_instrument_suffix entered must be of minimum length 2-4 characters. For payment_method CREDIT_CARD, DEBIT_CARD, GIFT_CARD, BANK_TRANSFER, payment_instrument_suffix entered must be of length 4.',
      }),
    ),
  },
  { ref: 'payment_by_other_means', description: 'The payment by other means details.' },
)

export type PaymentByOtherMeans = Static<typeof PaymentByOtherMeansSchema>

export const CancellationDetailsSchema = Type.Object(
  {
    cancellation_date: Type.Optional(DateTimeSchema),
    cancellation_number: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description: 'The cancellation number.',
      }),
    ),
    cancelled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the dispute was canceled.' }),
    ),
    cancellation_mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCELLED_PAYPAL_BILLING_AGREEMENT'),
          Type.Literal('WEBSITE'),
          Type.Literal('PHONE'),
          Type.Literal('EMAIL'),
          Type.Literal('WRITTEN'),
          Type.Literal('IN_PERSON'),
        ],
        { description: 'Indicates the mode used for order cancellation.' },
      ),
    ),
  },
  { ref: 'cancellation_details', description: 'The cancellation details.' },
)

export type CancellationDetails = Static<typeof CancellationDetailsSchema>

export const SubReasonsSchema = Type.Union(
  [
    Type.Literal('DAMAGED'),
    Type.Literal('DIFFERENT'),
    Type.Literal('MISSING_PARTS'),
    Type.Literal('OTHER'),
  ],
  { ref: 'sub_reasons', description: 'The sub-reason for the product issue.' },
)

export type SubReasons = Static<typeof SubReasonsSchema>

export const SubReasonsListSchema = Type.Array(SubReasonsSchema, {
  ref: 'sub_reasons_list',
  minItems: 1,
  maxItems: 10,
  description: 'An array of sub-reasons for the product issue.',
})

export type SubReasonsList = Static<typeof SubReasonsListSchema>

export const ReturnDetailsSchema = Type.Object(
  {
    return_time: Type.Optional(DateTimeSchema),
    mode: Type.Optional(
      Type.Union([Type.Literal('SHIPPED'), Type.Literal('IN_PERSON')], {
        description: 'The method that the customer used to return the product.',
      }),
    ),
    receipt: Type.Optional(
      Type.Boolean({ description: 'Indicates whether customer has the return receipt.' }),
    ),
    return_confirmation_number: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9:\\-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The confirmation number for the item return.',
      }),
    ),
    returned: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, indicates that the item was returned but the seller refused to accept the return and if `false`, indicates the item was not attempted to return.',
      }),
    ),
  },
  { ref: 'return_details', description: 'The return details for the product.' },
)

export type ReturnDetails = Static<typeof ReturnDetailsSchema>

export const ProductDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The product description.',
      }),
    ),
    product_received: Type.Optional(
      Type.Union([Type.Literal('YES'), Type.Literal('NO'), Type.Literal('RETURNED')], {
        description: 'Indicates whether the product was, or was not, received or returned.',
      }),
    ),
    product_received_time: Type.Optional(DateTimeSchema),
    expected_delivery_date: Type.Optional(DateTimeSchema),
    sub_reasons: Type.Optional(SubReasonsListSchema),
    purchase_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL where the customer purchased the product.',
      }),
    ),
    return_details: Type.Optional(ReturnDetailsSchema),
  },
  { ref: 'product_details', description: 'The product information.' },
)

export type ProductDetails = Static<typeof ProductDetailsSchema>

export const DefinitionsSubReasonsSchema = Type.Union(
  [
    Type.Literal('DAMAGED'),
    Type.Literal('DIFFERENT'),
    Type.Literal('INCOMPLETE'),
    Type.Literal('OTHER'),
  ],
  { ref: 'definitions-sub_reasons', description: 'The sub-reason for the service issue.' },
)

export type DefinitionsSubReasons = Static<typeof DefinitionsSubReasonsSchema>

export const DefinitionsSubReasonsListSchema = Type.Array(DefinitionsSubReasonsSchema, {
  ref: 'definitions-sub_reasons_list',
  minItems: 1,
  maxItems: 10,
  description: 'An array of sub-reasons for the service issue.',
})

export type DefinitionsSubReasonsList = Static<typeof DefinitionsSubReasonsListSchema>

export const ServiceDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The service description.',
      }),
    ),
    service_started: Type.Optional(
      Type.Union([Type.Literal('YES'), Type.Literal('NO'), Type.Literal('CANCELLED')], {
        description: 'Indicates whether the service was started or cancelled.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The customer specified note about the service usage.',
      }),
    ),
    sub_reasons: Type.Optional(DefinitionsSubReasonsListSchema),
    purchase_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL of the merchant or marketplace site where the customer purchased the service.',
      }),
    ),
  },
  { ref: 'service_details', description: 'The service details.' },
)

export type ServiceDetails = Static<typeof ServiceDetailsSchema>

export const CreditNotProcessedSchema = Type.Object(
  {
    issue_type: Type.Optional(
      Type.Union([Type.Literal('PRODUCT'), Type.Literal('SERVICE')], {
        description: 'The issue type.',
      }),
    ),
    expected_refund: Type.Optional(MoneySchema),
    cancellation_details: Type.Optional(CancellationDetailsSchema),
    product_details: Type.Optional(ProductDetailsSchema),
    service_details: Type.Optional(ServiceDetailsSchema),
    agreed_refund_details: Type.Optional(AgreedRefundDetailsSchema),
  },
  { ref: 'credit_not_processed', description: 'The credit not processed details.' },
)

export type CreditNotProcessed = Static<typeof CreditNotProcessedSchema>

export const CanceledRecurringBillingSchema = Type.Object(
  {
    expected_refund: Type.Optional(MoneySchema),
    cancellation_details: Type.Optional(CancellationDetailsSchema),
  },
  { ref: 'canceled_recurring_billing', description: 'The recurring billing canceled details.' },
)

export type CanceledRecurringBilling = Static<typeof CanceledRecurringBillingSchema>

export const BillingDisputesPropertiesSchema = Type.Object(
  {
    duplicate_transaction: Type.Optional(DuplicateTransactionSchema),
    incorrect_transaction_amount: Type.Optional(IncorrectTransactionAmountSchema),
    payment_by_other_means: Type.Optional(PaymentByOtherMeansSchema),
    credit_not_processed: Type.Optional(CreditNotProcessedSchema),
    canceled_recurring_billing: Type.Optional(CanceledRecurringBillingSchema),
  },
  { ref: 'billing_disputes_properties', description: 'The billing issue details.' },
)

export type BillingDisputesProperties = Static<typeof BillingDisputesPropertiesSchema>

export const BuyerEscalationReasonSchema = Type.Any({ ref: 'buyer_escalation_reason' })

export type BuyerEscalationReason = Static<typeof BuyerEscalationReasonSchema>

export const CommunicationDetailsSchema = Type.Object(
  {
    email: Type.Optional(EmailAddressSchema),
    note: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'The merchant provided notes that are visible to both the customer and PayPal.',
      }),
    ),
    time_posted: Type.Optional(DateTimeSchema),
  },
  {
    ref: 'communication_details',
    description:
      'The contact details that a merchant provides to the customer to use to share their evidence documents.',
  },
)

export type CommunicationDetails = Static<typeof CommunicationDetailsSchema>

export const DocumentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-_,\\s]+[.]{1}[A-Za-z]+$',
        minLength: 1,
        maxLength: 2000,
        description: 'The document name.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The downloadable URL for the document for which the client has access.<br/><br/><blockquote><strong>Note:</strong> Document download may require some configuration setup and available as a limited release at this time. For more information, reach out to your PayPal account manager.</blockquote>.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'document',
    description: 'An uploaded document as a binary object that supports a dispute.',
  },
)

export type Document = Static<typeof DocumentSchema>

export const DefinitionsDocumentListSchema = Type.Array(DocumentSchema, {
  ref: 'definitions-document_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of evidence documents.',
})

export type DefinitionsDocumentList = Static<typeof DefinitionsDocumentListSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'definitions-link_description_list',
  minItems: 1,
  maxItems: 10,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const DenyOfferSchema = Type.Object(
  {
    note: Type.String({
      pattern: '^(.|\\r?\\n)*$',
      minLength: 1,
      maxLength: 2000,
      description:
        'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
    }),
  },
  { ref: 'deny_offer', description: 'A customer request to deny the offer made by the merchant.' },
)

export type DenyOffer = Static<typeof DenyOfferSchema>

export const TransactionInfoListSchema = Type.Array(TransactionInfoSchema, {
  ref: 'transaction_info_list',
  minItems: 1,
  maxItems: 1000,
  description: 'An array of transactions for which disputes were created.',
})

export type TransactionInfoList = Static<typeof TransactionInfoListSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('OPEN'),
    Type.Literal('WAITING_FOR_BUYER_RESPONSE'),
    Type.Literal('WAITING_FOR_SELLER_RESPONSE'),
    Type.Literal('UNDER_REVIEW'),
    Type.Literal('RESOLVED'),
    Type.Literal('OTHER'),
  ],
  {
    ref: 'status',
    description:
      'The overall status of the dispute, constant for all the parties involved at anytime during the dispute lifecycle.',
    readOnly: true,
  },
)

export type Status = Static<typeof StatusSchema>

export const FeePolicySchema = Type.Object(
  {},
  {
    ref: 'fee_policy',
    description:
      'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
  },
)

export type FeePolicy = Static<typeof FeePolicySchema>

export const DisputeOutcomeSchema = Type.Object(
  {
    outcome_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOLVED_BUYER_FAVOUR'),
          Type.Literal('RESOLVED_SELLER_FAVOUR'),
          Type.Literal('RESOLVED_WITH_PAYOUT'),
          Type.Literal('CANCELED_BY_BUYER'),
          Type.Literal('ACCEPTED'),
          Type.Literal('DENIED'),
          Type.Literal('NONE'),
        ],
        { description: 'The outcome of a resolved dispute.' },
      ),
    ),
    outcome_reason: Type.Optional(AdjudicationReasonSchema),
    amount_refunded: Type.Optional(MoneySchema),
    asset_refunded: Type.Optional(CryptocurrencySchema),
  },
  { ref: 'dispute_outcome', description: 'The outcome of a dispute.' },
)

export type DisputeOutcome = Static<typeof DisputeOutcomeSchema>

export const MoneyMovementReasonSchema = Type.Union(
  [
    Type.Literal('DISPUTE_SETTLEMENT_FEE'),
    Type.Literal('DISPUTE_SETTLEMENT'),
    Type.Literal('DISPUTE_FEE'),
    Type.Literal('CHARGEBACK_FEE'),
  ],
  {
    ref: 'money_movement_reason',
    description: 'The reason for the money movement.',
    deprecated: true,
  },
)

export type MoneyMovementReason = Static<typeof MoneyMovementReasonSchema>

export const MoneyMovementSchema = Type.Object(
  {
    affected_party: Type.Optional(
      Type.Union(
        [Type.Literal('SELLER'), Type.Literal('BUYER'), Type.Literal('PAYMENT_PROCESSOR')],
        { description: 'The affected party in the money movement.' },
      ),
    ),
    amount: Type.Optional(MoneySchema),
    asset: Type.Optional(CryptocurrencySchema),
    initiated_time: Type.Optional(DateTimeSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('DEBIT'), Type.Literal('CREDIT')], {
        description: 'The type of the money movement.',
      }),
    ),
    reason: Type.Optional(MoneyMovementReasonSchema),
  },
  {
    ref: 'money_movement',
    description: 'The Money movement details with party.',
    deprecated: true,
  },
)

export type MoneyMovement = Static<typeof MoneyMovementSchema>

export const MoneyMovementListSchema = Type.Array(MoneyMovementSchema, {
  ref: 'money_movement_list',
  minItems: 1,
  maxItems: 50,
  description: 'DEPRECATED The Money movement details for the dispute.',
  deprecated: true,
})

export type MoneyMovementList = Static<typeof MoneyMovementListSchema>

export const FundMovementReasonSchema = Type.Union(
  [
    Type.Literal('REVERSED_TRANSACTION_FEE'),
    Type.Literal('DISPUTE_SETTLEMENT'),
    Type.Literal('DISPUTE_FEE'),
    Type.Literal('CHARGEBACK_FEE'),
  ],
  { ref: 'fund_movement_reason', description: 'The reason for the fund movement.' },
)

export type FundMovementReason = Static<typeof FundMovementReasonSchema>

export const FundMovementSchema = Type.Object(
  {
    party: Type.Optional(
      Type.Union(
        [Type.Literal('SELLER'), Type.Literal('BUYER'), Type.Literal('PAYMENT_PROCESSOR')],
        { description: 'The affected party in the money movement.' },
      ),
    ),
    amount: Type.Optional(MoneySchema),
    asset: Type.Optional(CryptocurrencySchema),
    initiated_time: Type.Optional(DateTimeSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('DEBIT'), Type.Literal('CREDIT')], {
        description: 'The type of the money movement.',
      }),
    ),
    reason: Type.Optional(FundMovementReasonSchema),
  },
  {
    ref: 'fund_movement',
    description:
      'This section contains the details about the fund movement of the parties ,time , direction and the reason for it.',
  },
)

export type FundMovement = Static<typeof FundMovementSchema>

export const FundMovementListSchema = Type.Array(FundMovementSchema, {
  ref: 'fund_movement_list',
  minItems: 1,
  maxItems: 50,
  description: 'The movements of fund due to the dispute.',
})

export type FundMovementList = Static<typeof FundMovementListSchema>

export const DisputeChannelSchema = Type.Union(
  [Type.Literal('INTERNAL'), Type.Literal('EXTERNAL'), Type.Literal('ALERT')],
  {
    ref: 'dispute_channel',
    description: 'The channel where the customer created the dispute.',
    readOnly: true,
  },
)

export type DisputeChannel = Static<typeof DisputeChannelSchema>

export const DocumentListSchema = Type.Array(DocumentSchema, {
  ref: 'document_list',
  minItems: 1,
  maxItems: 10,
  description:
    'An array of metadata for the documents which contains any additional info about the message posted.',
  readOnly: true,
})

export type DocumentList = Static<typeof DocumentListSchema>

export const MessageSchema = Type.Object(
  {
    posted_by: Type.Optional(
      Type.Union([Type.Literal('BUYER'), Type.Literal('SELLER'), Type.Literal('ARBITER')], {
        description:
          'Indicates whether the customer, merchant, or dispute arbiter posted the message.',
        readOnly: true,
      }),
    ),
    time_posted: Type.Optional(DateTimeSchema),
    content: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 0,
        maxLength: 2000,
        description: 'The message text.',
      }),
    ),
    documents: Type.Optional(DocumentListSchema),
  },
  { ref: 'message', description: 'A customer- or merchant-posted message for the dispute.' },
)

export type Message = Static<typeof MessageSchema>

export const MessageListSchema = Type.Array(MessageSchema, {
  ref: 'message_list',
  minItems: 1,
  maxItems: 1000,
  description: 'An array of customer- or merchant-posted messages for the dispute.',
})

export type MessageList = Static<typeof MessageListSchema>

export const MerchantContactedOutcomeSchema = Type.Union(
  [Type.Literal('NO_RESPONSE'), Type.Literal('FIXED'), Type.Literal('NOT_FIXED')],
  {
    ref: 'merchant_contacted_outcome',
    description: 'The outcome when the customer has contacted the merchant.',
  },
)

export type MerchantContactedOutcome = Static<typeof MerchantContactedOutcomeSchema>

export const MerchantContactedModeSchema = Type.Union(
  [
    Type.Literal('WEBSITE'),
    Type.Literal('PHONE'),
    Type.Literal('EMAIL'),
    Type.Literal('WRITTEN'),
    Type.Literal('IN_PERSON'),
  ],
  { ref: 'merchant_contacted_mode', description: 'The method used to contact the merchant.' },
)

export type MerchantContactedMode = Static<typeof MerchantContactedModeSchema>

export const MerchandizeDisputePropertiesSchema = Type.Object(
  {
    issue_type: Type.Optional(
      Type.Union([Type.Literal('PRODUCT'), Type.Literal('SERVICE')], {
        description: 'The issue type.',
      }),
    ),
    product_details: Type.Optional(ProductDetailsSchema),
    service_details: Type.Optional(ServiceDetailsSchema),
    cancellation_details: Type.Optional(CancellationDetailsSchema),
    return_shipping_address: Type.Optional(AddressPortableSchema),
  },
  {
    ref: 'merchandize_dispute_properties',
    description: 'The customer-provided merchandise issue details for the dispute.',
  },
)

export type MerchandizeDisputeProperties = Static<typeof MerchandizeDisputePropertiesSchema>

export const DisputeSourceSchema = Type.Union(
  [
    Type.Literal('EMAIL'),
    Type.Literal('WEB'),
    Type.Literal('CHAT'),
    Type.Literal('IVR'),
    Type.Literal('PHONE'),
    Type.Literal('MOBILE_APP'),
    Type.Literal('MOBILE_WEB'),
    Type.Literal('API'),
  ],
  {
    ref: 'dispute_source',
    description: 'The dispute source through which customer initiated the dispute.',
  },
)

export type DisputeSource = Static<typeof DisputeSourceSchema>

export const ExtensionsSchema = Type.Object(
  {
    merchant_contacted: Type.Optional(
      Type.Boolean({ description: 'Indicates that the merchant was contacted.' }),
    ),
    merchant_contacted_outcome: Type.Optional(MerchantContactedOutcomeSchema),
    merchant_contacted_time: Type.Optional(DateTimeSchema),
    merchant_contacted_mode: Type.Optional(MerchantContactedModeSchema),
    buyer_contacted_time: Type.Optional(DateTimeSchema),
    buyer_contacted_channel: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The channel through which the buyer contacted the partner to file a dispute. Partners that allow buyers to create dispute from multiple channels can use this field to help identify which channel was used for each individual dispute.',
      }),
    ),
    billing_dispute_properties: Type.Optional(BillingDisputesPropertiesSchema),
    merchandize_dispute_properties: Type.Optional(MerchandizeDisputePropertiesSchema),
    reported_source: Type.Optional(DisputeSourceSchema),
  },
  {
    ref: 'extensions',
    description:
      'The extended properties for the dispute. Includes additional information for a dispute category, such as billing disputes, the original transaction ID, and the correct amount.',
  },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const TrackingInfoSchema = Type.Object(
  {
    carrier_name: Type.Union(
      [
        Type.Literal('UPS'),
        Type.Literal('USPS'),
        Type.Literal('FEDEX'),
        Type.Literal('AIRBORNE_EXPRESS'),
        Type.Literal('DHL'),
        Type.Literal('AIRSURE'),
        Type.Literal('ROYAL_MAIL'),
        Type.Literal('PARCELFORCE'),
        Type.Literal('SWIFTAIR'),
        Type.Literal('OTHER'),
        Type.Literal('UK_PARCELFORCE'),
        Type.Literal('UK_ROYALMAIL_SPECIAL'),
        Type.Literal('UK_ROYALMAIL_RECORDED'),
        Type.Literal('UK_ROYALMAIL_INT_SIGNED'),
        Type.Literal('UK_ROYALMAIL_AIRSURE'),
        Type.Literal('UK_UPS'),
        Type.Literal('UK_FEDEX'),
        Type.Literal('UK_AIRBORNE_EXPRESS'),
        Type.Literal('UK_DHL'),
        Type.Literal('UK_OTHER'),
        Type.Literal('UK_CANNOT_PROV_TRACK'),
        Type.Literal('UK_CANNOT_PROVIDE_TRACKING'),
        Type.Literal('CA_CANADA_POST'),
        Type.Literal('CA_PUROLATOR'),
        Type.Literal('CA_CANPAR'),
        Type.Literal('CA_LOOMIS'),
        Type.Literal('CA_TNT'),
        Type.Literal('TNT'),
        Type.Literal('CA_OTHER'),
        Type.Literal('CA_CANNOT_PROV_TRACK'),
        Type.Literal('DE_DP_DHL_WITHIN_EUROPE'),
        Type.Literal('DE_DP_DHL_T_AND_T_EXPRESS'),
        Type.Literal('DE_DHL_DP_INTL_SHIPMENTS'),
        Type.Literal('CA_CANNOT_PROVIDE_TRACKING'),
        Type.Literal('DE_GLS'),
        Type.Literal('DE_DPD_DELISTACK'),
        Type.Literal('DE_HERMES'),
        Type.Literal('DE_UPS'),
        Type.Literal('DE_FEDEX'),
        Type.Literal('DE_TNT'),
        Type.Literal('DE_OTHER'),
        Type.Literal('FR_CHRONOPOST'),
        Type.Literal('FR_COLIPOSTE'),
        Type.Literal('FR_DHL'),
        Type.Literal('FR_UPS'),
        Type.Literal('FR_FEDEX'),
        Type.Literal('FR_TNT'),
        Type.Literal('FR_GLS'),
        Type.Literal('FR_OTHER'),
        Type.Literal('IT_POSTE_ITALIA'),
        Type.Literal('IT_DHL'),
        Type.Literal('IT_UPS'),
        Type.Literal('IT_FEDEX'),
        Type.Literal('IT_TNT'),
        Type.Literal('IT_GLS'),
        Type.Literal('IT_OTHER'),
        Type.Literal('AU_AUSTRALIA_POST_EP_PLAT'),
        Type.Literal('AU_AUSTRALIA_POST_EPARCEL'),
        Type.Literal('AU_AUSTRALIA_POST_EMS'),
        Type.Literal('AU_DHL'),
        Type.Literal('AU_STAR_TRACK_EXPRESS'),
        Type.Literal('AU_UPS'),
        Type.Literal('AU_FEDEX'),
        Type.Literal('AU_TNT'),
        Type.Literal('AU_TOLL_IPEC'),
        Type.Literal('AU_OTHER'),
        Type.Literal('FR_SUIVI'),
        Type.Literal('IT_EBOOST_SDA'),
        Type.Literal('ES_CORREOS_DE_ESPANA'),
        Type.Literal('ES_DHL'),
        Type.Literal('ES_UPS'),
        Type.Literal('ES_FEDEX'),
        Type.Literal('ES_TNT'),
        Type.Literal('ES_OTHER'),
        Type.Literal('AT_AUSTRIAN_POST_EMS'),
        Type.Literal('AT_AUSTRIAN_POST_PPRIME'),
        Type.Literal('BE_CHRONOPOST'),
        Type.Literal('BE_TAXIPOST'),
        Type.Literal('CH_SWISS_POST_EXPRES'),
        Type.Literal('CH_SWISS_POST_PRIORITY'),
        Type.Literal('CN_CHINA_POST'),
        Type.Literal('HK_HONGKONG_POST'),
        Type.Literal('IE_AN_POST_SDS_EMS'),
        Type.Literal('IE_AN_POST_SDS_PRIORITY'),
        Type.Literal('IE_AN_POST_REGISTERED'),
        Type.Literal('IE_AN_POST_SWIFTPOST'),
        Type.Literal('IN_INDIAPOST'),
        Type.Literal('JP_JAPANPOST'),
        Type.Literal('KR_KOREA_POST'),
        Type.Literal('NL_TPG'),
        Type.Literal('SG_SINGPOST'),
        Type.Literal('TW_CHUNGHWA_POST'),
        Type.Literal('CN_CHINA_POST_EMS'),
        Type.Literal('CN_FEDEX'),
        Type.Literal('CN_TNT'),
        Type.Literal('CN_UPS'),
        Type.Literal('CN_OTHER'),
        Type.Literal('NL_TNT'),
        Type.Literal('NL_DHL'),
        Type.Literal('NL_UPS'),
        Type.Literal('NL_FEDEX'),
        Type.Literal('NL_KIALA'),
        Type.Literal('BE_KIALA'),
        Type.Literal('PL_POCZTA_POLSKA'),
        Type.Literal('PL_POCZTEX'),
        Type.Literal('PL_GLS'),
        Type.Literal('PL_MASTERLINK'),
        Type.Literal('PL_TNT'),
        Type.Literal('PL_DHL'),
        Type.Literal('PL_UPS'),
        Type.Literal('PL_FEDEX'),
        Type.Literal('JP_SAGAWA_KYUU_BIN'),
        Type.Literal('JP_NITTSU_PELICAN_BIN'),
        Type.Literal('JP_KURO_NEKO_YAMATO_UNYUU'),
        Type.Literal('JP_TNT'),
        Type.Literal('JP_DHL'),
        Type.Literal('JP_UPS'),
        Type.Literal('JP_FEDEX'),
        Type.Literal('NL_PICKUP'),
        Type.Literal('NL_INTANGIBLE'),
        Type.Literal('NL_ABC_MAIL'),
        Type.Literal('HK_FOUR_PX_EXPRESS'),
        Type.Literal('HK_FLYT_EXPRESS'),
        Type.Literal('US_ASCENDIA'),
        Type.Literal('US_ENSENDA'),
        Type.Literal('US_GLOBEGISTICS'),
        Type.Literal('US_ONTRAC'),
        Type.Literal('RRDONNELLEY'),
        Type.Literal('ASENDIA_UK'),
        Type.Literal('UK_COLLECTPLUS'),
        Type.Literal('UK_DPD'),
        Type.Literal('UK_HERMESWORLD'),
        Type.Literal('UK_INTERLINK_EXPRESS'),
        Type.Literal('UK_TNT'),
        Type.Literal('UK_UK_MAIL'),
        Type.Literal('UK_YODEL'),
        Type.Literal('BUYLOGIC'),
        Type.Literal('CN_EMS'),
        Type.Literal('CHINA_POST'),
        Type.Literal('CNEXPS'),
        Type.Literal('CPACKET'),
        Type.Literal('CUCKOOEXPRESS'),
        Type.Literal('CN_EC'),
        Type.Literal('CN_EMPS'),
        Type.Literal('DE_ASENDIA'),
        Type.Literal('UK_DELTEC'),
        Type.Literal('DE_DEUTSCHE'),
        Type.Literal('DE_DPD'),
        Type.Literal('RABEN_GROUP'),
        Type.Literal('GLOBAL_TNT'),
        Type.Literal('ADSONE'),
        Type.Literal('AU_AU_POST'),
        Type.Literal('BONDSCOURIERS'),
        Type.Literal('COURIERS_PLEASE'),
        Type.Literal('DTDC_AU'),
        Type.Literal('AU_FASTWAY'),
        Type.Literal('HUNTER_EXPRESS'),
        Type.Literal('SENDLE'),
        Type.Literal('AUS_TOLL'),
        Type.Literal('TOLL'),
        Type.Literal('UBI_LOGISTICS'),
        Type.Literal('OMNIPARCEL'),
        Type.Literal('QUANTIUM'),
        Type.Literal('CN_SF_EXPRESS'),
        Type.Literal('SEKOLOGISTICS'),
        Type.Literal('HK_TAQBIN'),
        Type.Literal('GB_APC'),
        Type.Literal('CA_CANPAR_COURIER'),
        Type.Literal('GLOBAL_ESTES'),
        Type.Literal('CA_GREYHOUND'),
        Type.Literal('PUROLATOR'),
        Type.Literal('US_RL'),
        Type.Literal('IT_BRT'),
        Type.Literal('DMM_NETWORK'),
        Type.Literal('IT_FERCAM'),
        Type.Literal('HERMES_IT'),
        Type.Literal('IT_POSTE_ITALIANE'),
        Type.Literal('IT_SDA'),
        Type.Literal('IT_SGT'),
        Type.Literal('GLOBAL_SKYNET'),
        Type.Literal('FR_BERT'),
        Type.Literal('FR_COLIS'),
        Type.Literal('FR_GEODIS'),
        Type.Literal('FR_LAPOSTE'),
        Type.Literal('FR_TELIWAY'),
        Type.Literal('DPD_POLAND'),
        Type.Literal('INPOST_PACZKOMATY'),
        Type.Literal('POL_POCZTA'),
        Type.Literal('POL_SIODEMKA'),
        Type.Literal('ESP_CORREOS'),
        Type.Literal('ES_CORREOS'),
        Type.Literal('ESP_NACEX'),
        Type.Literal('ESP_ASM'),
        Type.Literal('ESP_REDUR'),
        Type.Literal('CBL_LOGISTICA'),
        Type.Literal('EKART'),
        Type.Literal('IND_DELHIVERY'),
        Type.Literal('IND_BLUEDART'),
        Type.Literal('IND_DTDC'),
        Type.Literal('IND_PROFESSIONAL_COURIERS'),
        Type.Literal('IND_REDEXPRESS'),
        Type.Literal('IND_XPRESSBEES'),
        Type.Literal('IND_DOTZOT'),
        Type.Literal('THA_KERRY'),
        Type.Literal('SENDIT'),
        Type.Literal('ACOMMERCE'),
        Type.Literal('NINJAVAN_THAI'),
        Type.Literal('NIM_EXPRESS'),
        Type.Literal('THA_THAILAND_POST'),
        Type.Literal('THA_DYNAMIC_LOGISTICS'),
        Type.Literal('ALPHAFAST'),
        Type.Literal('FASTRAK_TH'),
        Type.Literal('EPARCEL_KR'),
        Type.Literal('CJ_KOREA_THAI'),
        Type.Literal('RINCOS'),
        Type.Literal('KOR_KOREA_POST'),
        Type.Literal('KOR_CJ'),
        Type.Literal('KOR_ECARGO'),
        Type.Literal('SREKOREA'),
        Type.Literal('ROCKETPARCEL'),
        Type.Literal('BG_BULGARIAN_POST'),
        Type.Literal('JPN_JAPAN_POST'),
        Type.Literal('JPN_YAMATO'),
        Type.Literal('JPN_SAGAWA'),
        Type.Literal('TUR_PTT'),
        Type.Literal('AUT_AUSTRIAN_POST'),
        Type.Literal('AU_AUSTRIAN_POST'),
        Type.Literal('RUSSIAN_POST'),
        Type.Literal('BEL_DHL'),
        Type.Literal('FR_MONDIAL'),
        Type.Literal('EU_BPOST'),
        Type.Literal('LANDMARK_GLOBAL'),
        Type.Literal('IDN_POS'),
        Type.Literal('IDN_POS_INT'),
        Type.Literal('IDN_JNE'),
        Type.Literal('IDN_PANDU'),
        Type.Literal('RPX'),
        Type.Literal('IDN_TIKI'),
        Type.Literal('IDN_LION_PARCEL'),
        Type.Literal('NINJAVAN_ID'),
        Type.Literal('IDN_WAHANA'),
        Type.Literal('IDN_FIRST_LOGISTICS'),
        Type.Literal('UK_AN_POST'),
        Type.Literal('DPD'),
        Type.Literal('UK_FASTWAY'),
        Type.Literal('UK_NIGHTLINE'),
        Type.Literal('WISELOADS'),
        Type.Literal('GR_ELTA'),
        Type.Literal('GRC_ACS'),
        Type.Literal('GR_GENIKI'),
        Type.Literal('NINJAVAN_PHILIPPINES'),
        Type.Literal('PHL_XEND_EXPRESS'),
        Type.Literal('PHL_LBC'),
        Type.Literal('PHL_JAMEXPRESS'),
        Type.Literal('PHL_AIRSPEED'),
        Type.Literal('PHL_RAF'),
        Type.Literal('DIRECTLOG'),
        Type.Literal('BRA_CORREIOS'),
        Type.Literal('NLD_DHL'),
        Type.Literal('NLD_POSTNL'),
        Type.Literal('NLD_GLS'),
        Type.Literal('NLD_TRANSMISSION'),
        Type.Literal('CORREOS_DE_MEXICO'),
        Type.Literal('MEX_ESTAFETA'),
        Type.Literal('MEX_SENDA'),
        Type.Literal('MEX_REDPACK'),
        Type.Literal('MEX_AEROFLASH'),
        Type.Literal('NATIONWIDE_MY'),
        Type.Literal('MYS_MYS_POST'),
        Type.Literal('MYS_TAQBIN'),
        Type.Literal('MYS_SKYNET'),
        Type.Literal('MYS_CITYLINK'),
        Type.Literal('MYS_AIRPAK'),
        Type.Literal('NINJAVAN_MY'),
        Type.Literal('KANGAROO_MY'),
        Type.Literal('VNM_VIETNAM_POST'),
        Type.Literal('VNPOST_EMS'),
        Type.Literal('PRT_INT_SEUR'),
        Type.Literal('PRT_CTT'),
        Type.Literal('PRT_CHRONOPOST'),
        Type.Literal('PRT_SEUR'),
        Type.Literal('ADICIONAL'),
        Type.Literal('LTU_LIETUVOS'),
        Type.Literal('DPEX'),
        Type.Literal('LWE_HK'),
        Type.Literal('SG_SG_POST'),
        Type.Literal('SG_TAQBIN'),
        Type.Literal('SG_NINJAVAN'),
        Type.Literal('SG_ZALORA'),
        Type.Literal('JET_SHIP'),
        Type.Literal('SG_PARCELPOST'),
        Type.Literal('CHE_SWISS_POST'),
        Type.Literal('ASENDIA_HK'),
        Type.Literal('HUN_MAGYAR'),
        Type.Literal('POSTNORD_LOGISTICS'),
        Type.Literal('SWE_DIRECTLINK'),
        Type.Literal('SWE_POSTNORD'),
        Type.Literal('SWE_DB'),
        Type.Literal('CZE_CESKA'),
        Type.Literal('NZ_NZ_POST'),
        Type.Literal('NZ_COURIER_POST'),
        Type.Literal('FASTWAY_NZ'),
        Type.Literal('TW_TAIWAN_POST'),
        Type.Literal('SPREADEL'),
        Type.Literal('ARE_EMIRATES_POST'),
        Type.Literal('AXL'),
        Type.Literal('CYP_CYPRUS_POST'),
        Type.Literal('HRV_HRVATSKA'),
        Type.Literal('NOR_POSTEN'),
        Type.Literal('RAM'),
        Type.Literal('THECOURIERGUY'),
        Type.Literal('ZA_FASTWAY'),
        Type.Literal('DPE_EXPRESS'),
        Type.Literal('POSTI'),
        Type.Literal('MATKAHUOLTO'),
        Type.Literal('GLOBAL_DHL'),
        Type.Literal('ARG_CORREO'),
        Type.Literal('ARG_OCA'),
        Type.Literal('POST_SERBIA'),
        Type.Literal('BH_POSTA'),
        Type.Literal('CORREOS_CHILE'),
        Type.Literal('APR_72'),
        Type.Literal('CORREOS_DE_COSTA_RICA'),
        Type.Literal('POSTUR_IS'),
        Type.Literal('SPEEDEXCOURIER'),
        Type.Literal('ROU_POSTA'),
        Type.Literal('UKR_NOVA'),
        Type.Literal('UKR_POSHTA'),
        Type.Literal('NGA_NIPOST'),
        Type.Literal('NG_COURIERPLUS'),
        Type.Literal('ESHOPWORLD'),
        Type.Literal('WEBINTERPRET'),
        Type.Literal('HERMES'),
        Type.Literal('ABC_MAIL'),
        Type.Literal('ARAMEX'),
        Type.Literal('YANWEN'),
        Type.Literal('INTERNATIONAL_BRIDGE'),
        Type.Literal('SFC_LOGISTICS'),
        Type.Literal('BQC_EXPRESS'),
        Type.Literal('ONE_WORLD'),
        Type.Literal('IT_REGISTER_MAIL'),
        Type.Literal('WINIT'),
        Type.Literal('CONTINENTAL'),
        Type.Literal('EFS'),
        Type.Literal('PANTOS'),
        Type.Literal('RELAIS_COLIS'),
        Type.Literal('US_DHL_EXPRESS'),
        Type.Literal('US_DHL_PARCEL'),
        Type.Literal('US_DHL_ECOMMERCE'),
        Type.Literal('US_DHL_GLOBALFORWARDING'),
        Type.Literal('UK_DHL_EXPRESS'),
        Type.Literal('UK_DHL_PARCEL'),
        Type.Literal('UK_DHL_GLOBALFORWARDING'),
        Type.Literal('CN_DHL_EXPRESS'),
        Type.Literal('CN_DHL_ECOMMERCE'),
        Type.Literal('CN_DHL_GLOBALFORWARDING'),
        Type.Literal('DE_DHL_EXPRESS'),
        Type.Literal('DE_DHL_PARCEL'),
        Type.Literal('DE_DHL_PACKET'),
        Type.Literal('DE_DHL_ECOMMERCE'),
        Type.Literal('DE_DHL_GLOBALFORWARDING'),
        Type.Literal('DE_DHL_DEUTSCHEPOST'),
        Type.Literal('AU_DHL_EXPRESS'),
        Type.Literal('AU_DHL_ECOMMERCE'),
        Type.Literal('AU_DHL_GLOBALFORWARDING'),
        Type.Literal('HK_DHL_EXPRESS'),
        Type.Literal('HK_DHL_ECOMMERCE'),
        Type.Literal('HK_DHL_GLOBALFORWARDING'),
        Type.Literal('CA_DHL_EXPRESS'),
        Type.Literal('CA_DHL_ECOMMERCE'),
        Type.Literal('CA_DHL_GLOBALFORWARDING'),
        Type.Literal('IT_DHL_EXPRESS'),
        Type.Literal('IT_DHL_ECOMMERCE'),
        Type.Literal('IT_DHL_GLOBALFORWARDING'),
        Type.Literal('FR_DHL_EXPRESS'),
        Type.Literal('FR_DHL_PARCEL'),
        Type.Literal('FR_DHL_GLOBALFORWARDING'),
        Type.Literal('PL_DHL_EXPRESS'),
        Type.Literal('PL_DHL_PARCEL'),
        Type.Literal('PL_DHL_GLOBALFORWARDING'),
        Type.Literal('ABC_PACKAGE'),
        Type.Literal('AN_POST'),
        Type.Literal('APC_OVERNIGHT'),
        Type.Literal('ASM_ES'),
        Type.Literal('AUPOST_CN'),
        Type.Literal('ACOMMMERCE'),
        Type.Literal('ADICIONAL_PT'),
        Type.Literal('AIR_21'),
        Type.Literal('AIRBORNE_EXPRESS_UK'),
        Type.Literal('AIRPAK_MY'),
        Type.Literal('AIRSPEED'),
        Type.Literal('ASENDIA_DE'),
        Type.Literal('ASENDIA_US'),
        Type.Literal('AUSTRALIA_POST'),
        Type.Literal('TOLL_AU'),
        Type.Literal('AUSTRIAN_POST_EXPRESS'),
        Type.Literal('AUSTRIAN_POST'),
        Type.Literal('B_TWO_C_EUROPE'),
        Type.Literal('BERT'),
        Type.Literal('BPOST'),
        Type.Literal('BRT_IT'),
        Type.Literal('BLUEDART'),
        Type.Literal('BONDS_COURIERS'),
        Type.Literal('BPOST_INT'),
        Type.Literal('BULGARIAN_POST'),
        Type.Literal('CJ_LOGISTICS'),
        Type.Literal('CJ_INT_MY'),
        Type.Literal('CJ_MY'),
        Type.Literal('CJ_TH'),
        Type.Literal('CANADA_POST'),
        Type.Literal('CANPAR'),
        Type.Literal('CESKA_CZ'),
        Type.Literal('CHRONOPOST_FR'),
        Type.Literal('CHRONOPOST_PT'),
        Type.Literal('CHUNGHWA_POST'),
        Type.Literal('CITYLINK_MY'),
        Type.Literal('COLIPOSTE'),
        Type.Literal('COLIS'),
        Type.Literal('COLLECTPLUS'),
        Type.Literal('CORREOS_AG'),
        Type.Literal('CORREOS_BR'),
        Type.Literal('CORREOS_CL'),
        Type.Literal('CORREOS_CR'),
        Type.Literal('CORREOS_MX'),
        Type.Literal('CORREOS_ES'),
        Type.Literal('CORREOS_EXPRESS'),
        Type.Literal('COURIERPLUS'),
        Type.Literal('COURIER_POST'),
        Type.Literal('CYPRUS_POST_CYP'),
        Type.Literal('DBSCHENKER_SE'),
        Type.Literal('DHL_ES'),
        Type.Literal('DHL_ACTIVE_TRACING'),
        Type.Literal('DHL_AU'),
        Type.Literal('DHL_BENELUX'),
        Type.Literal('DHL_DEUTSCHE_POST'),
        Type.Literal('DHL_FR'),
        Type.Literal('DHL_GLOBAL_ECOMMERCE'),
        Type.Literal('DHL_HK'),
        Type.Literal('DHL_IT'),
        Type.Literal('DHL_JP'),
        Type.Literal('DHL_NL'),
        Type.Literal('DHL_PACKET'),
        Type.Literal('DHL_PARCEL_NL'),
        Type.Literal('DHL_PARCEL_ES'),
        Type.Literal('DHL_PL'),
        Type.Literal('DHL_SG'),
        Type.Literal('DHL_UK'),
        Type.Literal('DHL_GLOBAL_MAIL_ASIA'),
        Type.Literal('DHL_GLOBAL_MAIL'),
        Type.Literal('DHL_AT'),
        Type.Literal('DPD_DELISTRACK'),
        Type.Literal('DPD_FR'),
        Type.Literal('DPD_DE'),
        Type.Literal('DPD_HK'),
        Type.Literal('DPD_IR'),
        Type.Literal('DPD_LOCAL_REF'),
        Type.Literal('DPD_LOCAL'),
        Type.Literal('DPD_PL'),
        Type.Literal('DPD_RO'),
        Type.Literal('DPD_RU'),
        Type.Literal('DPD_UK'),
        Type.Literal('DTDC_EXPRESS'),
        Type.Literal('DTDC_IN'),
        Type.Literal('DAWN_WING'),
        Type.Literal('DELHIVERY_IN'),
        Type.Literal('DELTEC_DE'),
        Type.Literal('DELTEC_UK'),
        Type.Literal('DEUTSCHE_DE'),
        Type.Literal('DIRECTLINK_SE'),
        Type.Literal('DIRECTLOG_BR'),
        Type.Literal('DOTZOT'),
        Type.Literal('EC_CN'),
        Type.Literal('ELTA_GR'),
        Type.Literal('EMPS_CN'),
        Type.Literal('EMS_CN'),
        Type.Literal('ECARGO'),
        Type.Literal('EMIRATES_POST'),
        Type.Literal('ENSENDA'),
        Type.Literal('ESTAFETA'),
        Type.Literal('ESTES'),
        Type.Literal('FERCAM_IT'),
        Type.Literal('FLYT_EXPRESS'),
        Type.Literal('FASTRACK'),
        Type.Literal('FASTWAY_US'),
        Type.Literal('FASTWAY_ZA'),
        Type.Literal('FASTWAY_UK'),
        Type.Literal('FASTWAY_AU'),
        Type.Literal('FIRST_LOGISITCS'),
        Type.Literal('FOUR_PX_EXPRESS'),
        Type.Literal('GEODIS'),
        Type.Literal('GLS_CZ'),
        Type.Literal('GLS_FR'),
        Type.Literal('GLS_DE'),
        Type.Literal('GLS_IT'),
        Type.Literal('GLS_NL'),
        Type.Literal('GLS_ES'),
        Type.Literal('GLS'),
        Type.Literal('ACS_GR'),
        Type.Literal('GENIKI_GR'),
        Type.Literal('GLOBEGISTICS'),
        Type.Literal('GREYHOUND'),
        Type.Literal('HERMES_DE'),
        Type.Literal('HERMESWORLD_UK'),
        Type.Literal('HK_POST'),
        Type.Literal('HRVATSKA_HR'),
        Type.Literal('HUAHAN_EXPRESS'),
        Type.Literal('IMX'),
        Type.Literal('ITIS'),
        Type.Literal('INDIA_POST'),
        Type.Literal('INTERLINK'),
        Type.Literal('INT_SEUR'),
        Type.Literal('INT_SUER'),
        Type.Literal('ISRAEL_POST'),
        Type.Literal('JNE_IDN'),
        Type.Literal('JAMEXPRESS_PH'),
        Type.Literal('JAPAN_POST'),
        Type.Literal('JP_POST'),
        Type.Literal('JETSHIP_MY'),
        Type.Literal('JETSHIP_SG'),
        Type.Literal('KERRY_EXPRESS_VN'),
        Type.Literal('KERRY_EXPRESS_HK'),
        Type.Literal('KERRY_EXPRESS_TH'),
        Type.Literal('KIALA'),
        Type.Literal('KOREA_POST'),
        Type.Literal('CJ_KR'),
        Type.Literal('LAPOSTE'),
        Type.Literal('LBC_PH'),
        Type.Literal('LIETUVOS_LT'),
        Type.Literal('LION_PARCEL'),
        Type.Literal('LOGISTICSWORLDWIDE_HK'),
        Type.Literal('LOGISTICSWORLDWIDE_KR'),
        Type.Literal('LOGISTICSWORLDWIDE_MY'),
        Type.Literal('LOOMIS'),
        Type.Literal('MONDIAL'),
        Type.Literal('MAGYAR_HU'),
        Type.Literal('MALAYSIA_POST'),
        Type.Literal('MASTERLINK'),
        Type.Literal('AEROFLASH'),
        Type.Literal('REDPACK'),
        Type.Literal('SENDA_MX'),
        Type.Literal('MONDIAL_BE'),
        Type.Literal('MYHERMES'),
        Type.Literal('NACEX_ES'),
        Type.Literal('NATIONWIDE'),
        Type.Literal('NZ_POST'),
        Type.Literal('NIPOST_NG'),
        Type.Literal('NIGHTLINE_UK'),
        Type.Literal('NINJAVAN_PH'),
        Type.Literal('NINJAVAN_SG'),
        Type.Literal('NOVA_POSHTA_INT'),
        Type.Literal('NOVA_POSHTA'),
        Type.Literal('OCA_AR'),
        Type.Literal('ONTRAC'),
        Type.Literal('PTT_POST'),
        Type.Literal('PANDU'),
        Type.Literal('PARCELPOST_SG'),
        Type.Literal('POCZTA_POLSKA'),
        Type.Literal('POCZTEX'),
        Type.Literal('CTT_PT'),
        Type.Literal('SEUR_PT'),
        Type.Literal('POS_ID'),
        Type.Literal('POS_INT'),
        Type.Literal('POSTNL_INT_3_S'),
        Type.Literal('POSTNL'),
        Type.Literal('POSTNL_INT'),
        Type.Literal('POSTNORD_LOGISTICS_DK'),
        Type.Literal('POSTNORD_LOGISTICS_SE'),
        Type.Literal('POSTNORD_LOGISTICS_GLOBAL'),
        Type.Literal('POSTA_RO'),
        Type.Literal('POSTE_ITALIANE'),
        Type.Literal('POSTEN_NORGE'),
        Type.Literal('PROFESSIONAL_COURIERS'),
        Type.Literal('RAF_PH'),
        Type.Literal('RL_US'),
        Type.Literal('RPD_2_MAN'),
        Type.Literal('RPX_ID'),
        Type.Literal('REDEXPRESS'),
        Type.Literal('REDUR_ES'),
        Type.Literal('REGISTER_MAIL_IT'),
        Type.Literal('RELAIS_COLIS_FR'),
        Type.Literal('ROCKET_PARCEL'),
        Type.Literal('SDA_IT'),
        Type.Literal('SF_EXPRESS'),
        Type.Literal('SFC_EXPRESS'),
        Type.Literal('SGT_IT'),
        Type.Literal('SRE_KOREA'),
        Type.Literal('SAGAWA'),
        Type.Literal('SAGAWA_JP'),
        Type.Literal('POST_SERBIA_CS'),
        Type.Literal('SINGPOST'),
        Type.Literal('SIODEMKA'),
        Type.Literal('SKYNET_WORLDWIDE'),
        Type.Literal('SKYNET_MY'),
        Type.Literal('SKYNET_UAE'),
        Type.Literal('SKYNET_UK'),
        Type.Literal('SEUR_ES'),
        Type.Literal('STARTRACK_EXPRESS'),
        Type.Literal('STARTRACK'),
        Type.Literal('SWISS_POST'),
        Type.Literal('TNT_AU'),
        Type.Literal('TNT_CN'),
        Type.Literal('TNT_CLICK_IT'),
        Type.Literal('TNT_FR'),
        Type.Literal('TNT_DE'),
        Type.Literal('TNT_IT'),
        Type.Literal('TNT_JP'),
        Type.Literal('TNT_NL'),
        Type.Literal('TNT_PL'),
        Type.Literal('TNT_ES'),
        Type.Literal('TNT_UK'),
        Type.Literal('TPG'),
        Type.Literal('TAIWAN_POST_TW'),
        Type.Literal('TAQBIN_HK'),
        Type.Literal('TAQBIN_MY'),
        Type.Literal('TAQBIN_SG'),
        Type.Literal('TAXIPOST'),
        Type.Literal('TELIWAY'),
        Type.Literal('THAILAND_POST'),
        Type.Literal('THE_COURIER_GUY'),
        Type.Literal('TIKI_ID'),
        Type.Literal('TOLL_IPEC'),
        Type.Literal('TWO_GO'),
        Type.Literal('TRANSMISSION'),
        Type.Literal('UK_MAIL'),
        Type.Literal('UPS_MI'),
        Type.Literal('VIETNAM_POST'),
        Type.Literal('WAHANA_ID'),
        Type.Literal('XEND_EXPRESS_PH'),
        Type.Literal('XPRESSBEES'),
        Type.Literal('YAMATO'),
        Type.Literal('YANWEN_CN'),
        Type.Literal('YODEL'),
        Type.Literal('UPS_CANADA'),
        Type.Literal('UPS_MAIL_INNOVATIONS'),
        Type.Literal('DE_DELTEC'),
        Type.Literal('DE_INTERNATIONALSEUR'),
        Type.Literal('FR_DPD'),
        Type.Literal('FR_IMX'),
        Type.Literal('IT_IMX'),
        Type.Literal('AU_DTDC'),
        Type.Literal('AU_SENDLE'),
        Type.Literal('AU_SKYNET'),
        Type.Literal('ES_GLS'),
        Type.Literal('ES_INTERNATIONALSEUR'),
        Type.Literal('ES_IMX'),
        Type.Literal('CN_HUAHANEXPRESS'),
        Type.Literal('LOCAL_PICKUP'),
        Type.Literal('HK_DPEX'),
        Type.Literal('HK_KERRYEXPRESS'),
        Type.Literal('HK_LOGISTICSWORLDWIDEEXPRESS'),
        Type.Literal('HK_RPX'),
        Type.Literal('HK_SPREADEL'),
        Type.Literal('IN_SPREADEL'),
        Type.Literal('TH_CJ'),
        Type.Literal('KR_LOGISTICSWORLDWIDE'),
        Type.Literal('AT_DHL'),
        Type.Literal('BE_IMX'),
        Type.Literal('MY_LOGISTICSWORLDWIDE'),
        Type.Literal('MY_JETSHIP'),
        Type.Literal('SG_DHL'),
        Type.Literal('SG_SPREADEL'),
        Type.Literal('POSTAROMANA'),
        Type.Literal('US_PUROLATOR'),
        Type.Literal('US_FASTWAY'),
        Type.Literal('CHRONOPOST'),
        Type.Literal('CORREOS_DE_ESPANA'),
        Type.Literal('DEUTSCHE_POST_DHL'),
        Type.Literal('EBOOST_SDA'),
        Type.Literal('HONGKONG_POST'),
        Type.Literal('INTANGIBLE_DIGITAL_SERVICES'),
        Type.Literal('LA_POSTE'),
        Type.Literal('LA_POSTE_SUIVI'),
        Type.Literal('NEKO_YAMATO_UNYUU'),
        Type.Literal('NITTSU_PELICAN_BIN'),
        Type.Literal('POSTE_ITALIA'),
        Type.Literal('SAGAWA_KYUU_BIN'),
        Type.Literal('STAR_TRACK_EXPRESS'),
        Type.Literal('US_DTDC'),
        Type.Literal('US_STARTRACK'),
        Type.Literal('ISR_ISRAEL_POST'),
        Type.Literal('BE_MONDIAL'),
        Type.Literal('B_2_CEUROPE'),
        Type.Literal('PHL_2_GO'),
        Type.Literal('PHL_AIR_21'),
        Type.Literal('PT_SPANISH_SEUR'),
        Type.Literal('ES_SPANISH_SEUR'),
        Type.Literal('SG_DPEX'),
        Type.Literal('CH_IMX'),
        Type.Literal('DHLG'),
        Type.Literal('RUSTON'),
        Type.Literal('MIKROPAKKET'),
        Type.Literal('XPOST'),
        Type.Literal('PAN_ASIA'),
        Type.Literal('PARCELONE'),
        Type.Literal('SPEEDEE'),
        Type.Literal('VENIPAK'),
        Type.Literal('CROSHOT'),
        Type.Literal('SHREENANDANCOURIER'),
        Type.Literal('EPST_GLBL'),
        Type.Literal('NEWGISTICS'),
        Type.Literal('POST_SLOVENIA'),
        Type.Literal('JERSEY_POST'),
        Type.Literal('WMG'),
        Type.Literal('BOMBINOEXP'),
        Type.Literal('XQ_EXPRESS'),
        Type.Literal('FURDECO'),
        Type.Literal('LEGION_EXPRESS'),
        Type.Literal('YDH_EXPRESS'),
        Type.Literal('LHT_EXPRESS'),
        Type.Literal('SOUTH_AFRICAN_POST_OFFICE'),
        Type.Literal('GRUPO'),
        Type.Literal('SPOTON'),
        Type.Literal('DIMERCO'),
        Type.Literal('INTERPARCEL_UK'),
        Type.Literal('ABCUSTOM'),
        Type.Literal('IND_DELIVREE'),
        Type.Literal('GLOBAL_ABF'),
        Type.Literal('CN_BESTEXPRESS'),
        Type.Literal('DX_SFTP'),
        Type.Literal('PICKUPP_MYS'),
        Type.Literal('XPERT_DELIVERY'),
        Type.Literal('FMX'),
        Type.Literal('HELLMANN'),
        Type.Literal('DHL_REFR'),
        Type.Literal('DHL_HK'),
        Type.Literal('SHIP_IT_ASIA'),
        Type.Literal('KERRY_ECOMMERCE'),
        Type.Literal('GOJEK'),
        Type.Literal('FRETERAPIDO'),
        Type.Literal('YODEL_INTNL'),
        Type.Literal('CFL_LOGISTICS'),
        Type.Literal('PITNEY_BOWES'),
        Type.Literal('ZA_SPECIALISED_FREIGHT'),
        Type.Literal('JANCO'),
        Type.Literal('XPRESSEN_DK'),
        Type.Literal('YTO'),
        Type.Literal('RPD2MAN'),
        Type.Literal('SEUR_SP_API'),
        Type.Literal('DELIVERYONTIME'),
        Type.Literal('WISE_EXPRESS'),
        Type.Literal('JINSUNG'),
        Type.Literal('JTEXPRESS_VN'),
        Type.Literal('CHUKOU1'),
        Type.Literal('TRANS_KARGO'),
        Type.Literal('FEDEX_INTL_MLSERV'),
        Type.Literal('SWISHIP_DE'),
        Type.Literal('IVOY_WEBHOOK'),
        Type.Literal('AIRMEE_WEBHOOK'),
        Type.Literal('VAMOX'),
        Type.Literal('FIRSTMILE'),
        Type.Literal('AMS_GRP'),
        Type.Literal('FASTWAY_IR'),
        Type.Literal('HH_EXP'),
        Type.Literal('HRPARCEL'),
        Type.Literal('MYS_MYPOST_ONLINE'),
        Type.Literal('GESWL'),
        Type.Literal('BLUESTAR'),
        Type.Literal('TIPSA'),
        Type.Literal('CDEK_TR'),
        Type.Literal('KGMHUB'),
        Type.Literal('INTEXPRESS'),
        Type.Literal('DESCARTES'),
        Type.Literal('OVERSE_EXP'),
        Type.Literal('ONECLICK'),
        Type.Literal('ROADRUNNER_FREIGHT'),
        Type.Literal('GLS_CROTIA'),
        Type.Literal('TOURLINE'),
        Type.Literal('MRW_FTP'),
        Type.Literal('BH_WORLDWIDE'),
        Type.Literal('BLUEX'),
        Type.Literal('DYLT'),
        Type.Literal('OCS'),
        Type.Literal('YINGNUO_LOGISTICS'),
        Type.Literal('SIN_GLBL'),
        Type.Literal('TUFFNELLS_REFERENCE'),
        Type.Literal('CJPACKET'),
        Type.Literal('MILKMAN'),
        Type.Literal('FIEGE_NL'),
        Type.Literal('ASIGNA'),
        Type.Literal('ONEWORLDEXPRESS'),
        Type.Literal('LTIANEXP'),
        Type.Literal('KWE_GLOBAL'),
        Type.Literal('CTC_EXPRESS'),
        Type.Literal('LAO_POST'),
        Type.Literal('EU_IMX'),
        Type.Literal('GLS_SLOV'),
        Type.Literal('AMAZON'),
        Type.Literal('MORE_LINK'),
        Type.Literal('JX'),
        Type.Literal('MYS_EMS'),
        Type.Literal('EASY_MAIL'),
        Type.Literal('ADUIEPYLE'),
        Type.Literal('GB_PANTHER'),
        Type.Literal('SG_DETRACK'),
        Type.Literal('EXPRESSSALE'),
        Type.Literal('DICOM'),
        Type.Literal('MATDESPATCH'),
        Type.Literal('TRUNKRS_WEBHOOK'),
        Type.Literal('WESTBANK_COURIER'),
        Type.Literal('MBW'),
        Type.Literal('KHM_CAMBODIA_POST'),
        Type.Literal('FEDEX_CROSSBORDER'),
        Type.Literal('JANIO'),
        Type.Literal('SINOTRANS'),
        Type.Literal('BRT_IT_PARCELID'),
        Type.Literal('A1POST'),
        Type.Literal('DHL_SUPPLY_CHAIN'),
        Type.Literal('TAZMANIAN_FREIGHT'),
        Type.Literal('TOPYOU'),
        Type.Literal('PALEXPRESS'),
        Type.Literal('SAIA_FREIGHT'),
        Type.Literal('CN_WEDO'),
        Type.Literal('FULFILLME'),
        Type.Literal('SG_QXPRESS'),
        Type.Literal('UPS_REFERENCE'),
        Type.Literal('NHANS_SOLUTIONS'),
        Type.Literal('CARIBOU'),
        Type.Literal('LOCUS_WEBHOOK'),
        Type.Literal('DSV'),
        Type.Literal('CN_GOFLY'),
        Type.Literal('COORDINADORA'),
        Type.Literal('P2P_TRC'),
        Type.Literal('ANDREANI'),
        Type.Literal('DIRECTPARCELS'),
        Type.Literal('DOORA'),
        Type.Literal('FEDEX_POLAND'),
        Type.Literal('INTERPARCEL_NZ'),
        Type.Literal('XDP_UK_REFERENCE'),
        Type.Literal('ETOMARS'),
        Type.Literal('CN_JCEX'),
        Type.Literal('IND_ECOM'),
        Type.Literal('FAR_INTERNATIONAL'),
        Type.Literal('ESP_ENVIALIA'),
        Type.Literal('IDEXPRESS'),
        Type.Literal('GANGBAO'),
        Type.Literal('SMSA_EXPRESS'),
        Type.Literal('NEWAY'),
        Type.Literal('DEX_I'),
        Type.Literal('DESIGNERTRANSPORT_WEBHOOK'),
        Type.Literal('BUDBEE_WEBHOOK'),
        Type.Literal('GLS_SLOVEN'),
        Type.Literal('PARCELLED_IN'),
        Type.Literal('COPA_COURIER'),
        Type.Literal('GSI_EXPRESS'),
        Type.Literal('CON_WAY'),
        Type.Literal('BROUWER_TRANSPORT'),
        Type.Literal('TOLL_NZ'),
        Type.Literal('CPEX'),
        Type.Literal('ECHO'),
        Type.Literal('FEDEX_FR'),
        Type.Literal('XDE_WEBHOOK'),
        Type.Literal('TOLOS'),
        Type.Literal('BORDEREXPRESS'),
        Type.Literal('GIAO_HANG'),
        Type.Literal('MAILPLUS_JPN'),
        Type.Literal('GEODIS_ESPACE'),
        Type.Literal('TNT_UK_REFR'),
        Type.Literal('DOORDASH_WEBHOOK'),
        Type.Literal('KEC'),
        Type.Literal('CJ_HK_INTERNATIONAL'),
        Type.Literal('HELTHJEM'),
        Type.Literal('ZA_COURIERIT'),
        Type.Literal('SFB2C'),
        Type.Literal('FREIGHTQUOTE'),
        Type.Literal('FR_EXAPAQ'),
        Type.Literal('LANDMARK_GLOBAL_REFERENCE'),
        Type.Literal('PARCEL2GO'),
        Type.Literal('DELNEXT'),
        Type.Literal('TCK_EXPRESS'),
        Type.Literal('ENDEAVOUR_DELIVERY'),
        Type.Literal('NANJINGWOYUAN'),
        Type.Literal('HEPPNER_FR'),
        Type.Literal('PICKRR'),
        Type.Literal('FONSEN'),
        Type.Literal('APC_OVERNIGHT_CONNUM'),
        Type.Literal('STAR_TRACK_NEXT_FLIGHT'),
        Type.Literal('UPS_FREIGHT'),
        Type.Literal('DAJIN'),
        Type.Literal('POSTA_PLUS'),
        Type.Literal('CEVA'),
        Type.Literal('ORANGE_DS'),
        Type.Literal('ANSERX'),
        Type.Literal('JS_EXPRESS'),
        Type.Literal('PADTF'),
        Type.Literal('GAC'),
        Type.Literal('EZSHIP'),
        Type.Literal('GEIS'),
        Type.Literal('SYPOST'),
        Type.Literal('AMAZON_SHIP_MCF'),
        Type.Literal('SF_EX'),
        Type.Literal('YUSEN'),
        Type.Literal('ESP_MRW'),
        Type.Literal('BRING'),
        Type.Literal('PAGO'),
        Type.Literal('AO_COURIER'),
        Type.Literal('GBA'),
        Type.Literal('DIAMOND_EUROGISTICS'),
        Type.Literal('NEWEGGEXPRESS'),
        Type.Literal('LALAMOVE'),
        Type.Literal('SPEEDCOURIERS_GR'),
        Type.Literal('CORPORATECOURIERS_WEBHOOK'),
        Type.Literal('FORRUN'),
        Type.Literal('PICKUP'),
        Type.Literal('BOND'),
        Type.Literal('ECMS'),
        Type.Literal('INTELIPOST'),
        Type.Literal('SK_POSTA'),
        Type.Literal('FLASHEXPRESS'),
        Type.Literal('FETCHR_WEBHOOK'),
        Type.Literal('CN_STO'),
        Type.Literal('SEKO_SFTP'),
        Type.Literal('THEDELIVERYGROUP'),
        Type.Literal('CELLO_SQUARE'),
        Type.Literal('HOME_DELIVERY_SOLUTIONS'),
        Type.Literal('DPD_HGRY'),
        Type.Literal('KERRYTTC_VN'),
        Type.Literal('TARRIVE'),
        Type.Literal('JOYING_BOX'),
        Type.Literal('COLLIVERY'),
        Type.Literal('TOTAL_EXPRESS'),
        Type.Literal('ZJS_EXPRESS'),
        Type.Literal('STARKEN'),
        Type.Literal('MAINFREIGHT'),
        Type.Literal('IND_FIRSTFLIGHT'),
        Type.Literal('BE_BPOST'),
        Type.Literal('DEMANDSHIP'),
        Type.Literal('CN_DPEX'),
        Type.Literal('ACSWORLDWIDE'),
        Type.Literal('LOGISTERS'),
        Type.Literal('GOGLOBALPOST'),
        Type.Literal('AMSTAN'),
        Type.Literal('OKAYPARCEL'),
        Type.Literal('I_DIKA'),
        Type.Literal('ENVIALIA_REFERENCE'),
        Type.Literal('PAACK_WEBHOOK'),
        Type.Literal('GRAB_WEBHOOK'),
        Type.Literal('PARCELPOINT'),
        Type.Literal('ICUMULUS'),
        Type.Literal('FDSEXPRESS'),
        Type.Literal('DAIGLOBALTRACK'),
        Type.Literal('CNDEXPRESS'),
        Type.Literal('GLOBAL_IPARCEL'),
        Type.Literal('AMAZON_FBA_SWISHIP'),
        Type.Literal('WYNGS'),
        Type.Literal('YURTICI_KARGO'),
        Type.Literal('CN_PAYPAL_PACKAGE'),
        Type.Literal('PARCEL_2_POST'),
        Type.Literal('ZYLLEM'),
        Type.Literal('VIA_EXPRESS'),
        Type.Literal('WIZMO'),
        Type.Literal('TIGFREIGHT'),
        Type.Literal('PIL_LOGISTICS'),
        Type.Literal('ZTO_EXPRESS'),
        Type.Literal('HEPPNER'),
        Type.Literal('GENERAL_OVERNIGHT'),
        Type.Literal('HAPPY2POINT'),
        Type.Literal('ARCO_SPEDIZIONI'),
        Type.Literal('CHITCHATS'),
        Type.Literal('IML'),
        Type.Literal('SMOOTH'),
        Type.Literal('INTEL_VALLEY'),
        Type.Literal('CLE_LOGISTICS'),
        Type.Literal('FIEGE'),
        Type.Literal('MX_CARGO'),
        Type.Literal('ZIINGFINALMILE'),
        Type.Literal('TCS'),
        Type.Literal('DAYTON_FREIGHT'),
        Type.Literal('ROADBULL'),
        Type.Literal('YODEL_DIR'),
        Type.Literal('STONE3PL'),
        Type.Literal('PARCELPAL_WEBHOOK'),
        Type.Literal('DHL_ECOMERCE_ASA'),
        Type.Literal('SIMPLYPOST'),
        Type.Literal('KY_EXPRESS'),
        Type.Literal('SHENZHEN'),
        Type.Literal('UC_EXPRE'),
        Type.Literal('US_LASERSHIP'),
        Type.Literal('DIDADI'),
        Type.Literal('DYNALOGIC'),
        Type.Literal('DBSCHENKER_B2B'),
        Type.Literal('MXE'),
        Type.Literal('PFCEXPRESS'),
        Type.Literal('WHISTL'),
        Type.Literal('CAE_DELIVERS'),
        Type.Literal('WEPOST'),
        Type.Literal('ALLIEDEXPRESS'),
        Type.Literal('SHIPPIT'),
        Type.Literal('DDEXPRESS'),
        Type.Literal('ARAMEX_AU'),
        Type.Literal('TFM'),
        Type.Literal('BNEED'),
        Type.Literal('M_XPRESS'),
        Type.Literal('HK_TGX'),
        Type.Literal('LATVIJAS_PASTS'),
        Type.Literal('HDB_BOX'),
        Type.Literal('VIAEUROPE'),
        Type.Literal('CORREO_UY'),
        Type.Literal('CLEVY_LINKS'),
        Type.Literal('IBEONE'),
        Type.Literal('J_NET'),
        Type.Literal('RCL'),
        Type.Literal('6LS'),
        Type.Literal('CGS_EXPRESS'),
        Type.Literal('BLR_BELPOST'),
        Type.Literal('BIRDSYSTEM'),
        Type.Literal('DOBROPOST'),
        Type.Literal('SAP_EXPRESS'),
        Type.Literal('WEASHIP'),
        Type.Literal('SONICTL'),
        Type.Literal('KWT'),
        Type.Literal('AFLLOG_FTP'),
        Type.Literal('IND_SAFEEXPRESS'),
        Type.Literal('TOPHATTEREXPRESS'),
        Type.Literal('SEINO'),
        Type.Literal('MGLOBAL'),
        Type.Literal('SZENDEX'),
        Type.Literal('AVERITT'),
        Type.Literal('DBSCHENKER_SV'),
        Type.Literal('LEADER'),
        Type.Literal('AO_DEUTSCHLAND'),
        Type.Literal('2EBOX'),
        Type.Literal('EU_FLEET_SOLUTIONS'),
        Type.Literal('SG_SPEEDPOST'),
        Type.Literal('PCFCORP'),
        Type.Literal('AERONET'),
        Type.Literal('LINKBRIDGE'),
        Type.Literal('DE_DEUTSCHE_POST_DHL_WITHIN_EUROPE_TRACKNET'),
        Type.Literal('PRIMAMULTICIPTA'),
        Type.Literal('ISR_POST_DOMESTIC'),
        Type.Literal('COUREX'),
        Type.Literal('ZAJIL_EXPRESS'),
        Type.Literal('BESTWAYPARCEL'),
        Type.Literal('COLLECTCO'),
        Type.Literal('AEX'),
        Type.Literal('JTEXPRESS'),
        Type.Literal('FEDEX_UK'),
        Type.Literal('USHIP'),
        Type.Literal('ROUTIFIC_WEBHOOK'),
        Type.Literal('GLOBAL_EXPRESS'),
        Type.Literal('BRT_IT_SENDER_REF'),
        Type.Literal('GLOBAVEND'),
        Type.Literal('PIXSELL'),
        Type.Literal('SHIPTOR'),
        Type.Literal('CDEK'),
        Type.Literal('VNM_VIETTELPOST'),
        Type.Literal('PHL_AIR21'),
        Type.Literal('PALLET_NETWORK'),
        Type.Literal('CJ_CENTURY'),
        Type.Literal('UK_XDP'),
        Type.Literal('GSO'),
        Type.Literal('VIWO'),
        Type.Literal('SKYBOX'),
        Type.Literal('PAPER_EXPRESS'),
        Type.Literal('KERRYTJ'),
        Type.Literal('NTLOGISTICS_VN'),
        Type.Literal('SDH_SCM'),
        Type.Literal('PALLETWAYS'),
        Type.Literal('NOX_NACHTEXPRESS'),
        Type.Literal('ZINC'),
        Type.Literal('DPE_SOUTH_AFRC'),
        Type.Literal('LOGISTIKA'),
        Type.Literal('CELERITAS'),
        Type.Literal('PRESSIODE'),
        Type.Literal('SHREE_MARUTI'),
        Type.Literal('PARCELINKLOGISTICS'),
        Type.Literal('EFEX'),
        Type.Literal('LOTTE'),
        Type.Literal('LONESTAR'),
        Type.Literal('GB_NORSK'),
        Type.Literal('APRISAEXPRESS'),
        Type.Literal('BEL_RS'),
        Type.Literal('OSM_WORLDWIDE'),
        Type.Literal('SAILPOST'),
        Type.Literal('MAILAMERICAS'),
        Type.Literal('WESTGATE_GL'),
        Type.Literal('DTD_EXPR'),
        Type.Literal('ALFATREX'),
        Type.Literal('THABIT_LOGISTICS'),
        Type.Literal('PROMEDDELIVERY'),
        Type.Literal('PAQUETEXPRESS'),
        Type.Literal('NEWZEALAND_COURIERS'),
        Type.Literal('LIEFERY'),
        Type.Literal('JOOM_LOGIS'),
        Type.Literal('STRECK_TRANSPORT'),
        Type.Literal('HCT_LOGISTICS'),
        Type.Literal('ZA_FASTWAY'),
        Type.Literal('CARRY_FLAP'),
        Type.Literal('PONY_EXPRESS'),
        Type.Literal('US_OLD_DOMINION'),
        Type.Literal('ANICAM_BOX'),
        Type.Literal('ALWAYS_EXPRESS'),
        Type.Literal('WANBEXPRESS'),
        Type.Literal('AUS_STARTRACK'),
        Type.Literal('GBS_BROKER'),
        Type.Literal('STALLIONEXPRESS'),
        Type.Literal('RAIDEREX'),
        Type.Literal('ALLJOY'),
        Type.Literal('SHOPFANS'),
        Type.Literal('KYUNGDONG_PARCEL'),
        Type.Literal('CHAMPION_LOGISTICS'),
        Type.Literal('PICKUPP_SGP'),
        Type.Literal('DEALERSEND'),
        Type.Literal('MORNING_EXPRESS'),
        Type.Literal('NACEX'),
        Type.Literal('THENILE_WEBHOOK'),
        Type.Literal('JOCOM'),
        Type.Literal('HOLISOL'),
        Type.Literal('LBCEXPRESS_FTP'),
        Type.Literal('CSE'),
        Type.Literal('TFORCE_FINALMILE'),
        Type.Literal('KURASI'),
        Type.Literal('GEMWORLDWIDE'),
        Type.Literal('SHIP_GATE'),
        Type.Literal('USF_REDDAWAY'),
        Type.Literal('SHIPTER'),
        Type.Literal('NATIONAL_SAMEDAY'),
        Type.Literal('APG'),
        Type.Literal('CN_BOXC'),
        Type.Literal('YUNEXPRESS'),
        Type.Literal('INTEGRA2_FTP'),
        Type.Literal('CAINIAO'),
        Type.Literal('ECOSCOOTING'),
        Type.Literal('DMS_MATRIX'),
        Type.Literal('MAINWAY'),
        Type.Literal('ASENDIA_USA'),
        Type.Literal('PAPERFLY'),
        Type.Literal('HOUNDEXPRESS'),
        Type.Literal('3JMSLOGISTICS'),
        Type.Literal('EP_BOX'),
        Type.Literal('BOX_BERRY'),
        Type.Literal('LICCARDI_EXPRESS'),
        Type.Literal('PLUS_LOG_UK'),
        Type.Literal('FULFILLA'),
        Type.Literal('SKY_POSTAL'),
        Type.Literal('ASE'),
        Type.Literal('CNWANGTONG'),
        Type.Literal('PITTOHIO'),
        Type.Literal('MAIL_PLUS'),
        Type.Literal('XPO_LOGISTICS'),
        Type.Literal('WNDIRECT'),
        Type.Literal('CLOUDWISH_ASIA'),
        Type.Literal('ZELERIS'),
        Type.Literal('MARA_XPRESS'),
        Type.Literal('GIO_EXPRESS'),
        Type.Literal('OCS_WORLDWIDE'),
        Type.Literal('DESTINY'),
        Type.Literal('ARK_LOGISTICS'),
        Type.Literal('DE_DPD_DELISTRACK'),
        Type.Literal('COMET_TECH'),
        Type.Literal('DHL_PARCEL_RU'),
        Type.Literal('AQUILINE'),
        Type.Literal('PILOT_FREIGHT'),
        Type.Literal('TNT_REFR'),
        Type.Literal('QWINTRY'),
        Type.Literal('DANSKE_FRAGT'),
        Type.Literal('SHREE_ANJANI_COURIER'),
        Type.Literal('CARRIERS'),
        Type.Literal('AIR_CANADA_GLOBAL'),
        Type.Literal('PRESIDENT_TRANS'),
        Type.Literal('STEPFORWARDFS'),
        Type.Literal('ESHIPPING'),
        Type.Literal('SHREETIRUPATI'),
        Type.Literal('HX_EXPRESS'),
        Type.Literal('INDOPAKET'),
        Type.Literal('CN_17POST'),
        Type.Literal('K1_EXPRESS'),
        Type.Literal('CJ_GLS'),
        Type.Literal('MYS_GDEX'),
        Type.Literal('NATIONEX'),
        Type.Literal('CN_EQUICK'),
        Type.Literal('ANJUN'),
        Type.Literal('VIRTRANSPORT'),
        Type.Literal('FARGOOD'),
        Type.Literal('SMG_EXPRESS'),
        Type.Literal('RZYEXPRESS'),
        Type.Literal('SEFL'),
        Type.Literal('HIPSHIPPER'),
        Type.Literal('HDB'),
        Type.Literal('RPXLOGISTICS'),
        Type.Literal('MIKROPAKKET_BE'),
        Type.Literal('KUEHNE'),
        Type.Literal('IT_NEXIVE'),
        Type.Literal('PTS'),
        Type.Literal('ETS_EXPRESS'),
        Type.Literal('SWISS_POST_FTP'),
        Type.Literal('COLIS_PRIVE'),
        Type.Literal('FASTRK_SERV'),
        Type.Literal('4_72'),
        Type.Literal('US_YRC'),
        Type.Literal('CN_YUNDA'),
        Type.Literal('POSTNL_INTL_3S'),
        Type.Literal('AAA_COOPER'),
        Type.Literal('ELIAN_POST'),
        Type.Literal('CUBYN'),
        Type.Literal('SAU_SAUDI_POST'),
        Type.Literal('360LION'),
        Type.Literal('ABXEXPRESS_MY'),
        Type.Literal('NINJAVAN_WB'),
        Type.Literal('ESP_PACKLINK'),
        Type.Literal('IND_JAYONEXPRESS'),
        Type.Literal('GB_ARROW'),
        Type.Literal('ZES_EXPRESS'),
        Type.Literal('IND_GOJAVAS'),
        Type.Literal('ZEPTO_EXPRESS'),
        Type.Literal('SKYNET_ZA'),
        Type.Literal('KPOST'),
        Type.Literal('ZEEK_2_DOOR'),
        Type.Literal('DHL_FREIGHT'),
        Type.Literal('BLUECARE'),
        Type.Literal('BLINKLASTMILE'),
        Type.Literal('POSTA_UKR'),
        Type.Literal('LOGISTYX_TRANSGROUP'),
        Type.Literal('JINDOUYUN'),
        Type.Literal('CHROBINSON'),
        Type.Literal('TRACKON'),
        Type.Literal('CN_POST56'),
        Type.Literal('GB_TUFFNELLS'),
        Type.Literal('COURANT_PLUS'),
        Type.Literal('SCUDEX_EXPRESS'),
        Type.Literal('SHIPENTEGRA'),
        Type.Literal('TRUMPCARD'),
        Type.Literal('CHOIR_EXP'),
        Type.Literal('ETOTAL'),
        Type.Literal('COPE'),
        Type.Literal('SFPLUS_WEBHOOK'),
        Type.Literal('IND_GATI'),
        Type.Literal('HERMES_2MANN_HANDLING'),
        Type.Literal('CN_WISHPOST'),
        Type.Literal('GLOBALTRANZ'),
        Type.Literal('HKD'),
        Type.Literal('UDS'),
        Type.Literal('BJSHOMEDELIVERY'),
        Type.Literal('YAKIT'),
        Type.Literal('LEXSHIP'),
        Type.Literal('OMNIVA'),
        Type.Literal('SUTTON'),
        Type.Literal('COSTMETICSNOW'),
        Type.Literal('PANTHER_REFERENCE'),
        Type.Literal('SFCSERVICE'),
        Type.Literal('PFLOGISTICS'),
        Type.Literal('LTL'),
        Type.Literal('LOOMIS_EXPRESS'),
        Type.Literal('PARKNPARCEL'),
        Type.Literal('SPRING_GDS'),
        Type.Literal('GLS_ITALY'),
        Type.Literal('ECEXPRESS'),
        Type.Literal('LINE'),
        Type.Literal('INTERPARCEL_AU'),
        Type.Literal('GEL_EXPRESS'),
        Type.Literal('AGILITY'),
        Type.Literal('XL_EXPRESS'),
        Type.Literal('ADERONLINE'),
        Type.Literal('DIRECTCOURIERS'),
        Type.Literal('PLANZER'),
        Type.Literal('NOX_NIGHT_TIME_EXPRESS'),
        Type.Literal('SENDING'),
        Type.Literal('HUODULL'),
      ],
      { description: 'The name of the shipment carrier for the transaction for this dispute.' },
    ),
    carrier_name_other: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'The name of carrier in free-form text for unavailable carriers. This field is mandatory when <code>carrier_name</code> is <code>OTHER</code>.',
      }),
    ),
    tracking_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL to track the dispute-related transaction shipment.',
      }),
    ),
    tracking_number: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 255,
      description: 'The number to track the dispute-related transaction shipment.',
    }),
  },
  { ref: 'tracking_info', description: 'The tracking information.' },
)

export type TrackingInfo = Static<typeof TrackingInfoSchema>

export const TrackingInfoListSchema = Type.Array(TrackingInfoSchema, {
  ref: 'tracking_info_list',
  minItems: 1,
  maxItems: 10,
  description:
    'An array of relevant tracking information for the transaction involved in this dispute.',
})

export type TrackingInfoList = Static<typeof TrackingInfoListSchema>

export const RefundIdsSchema = Type.String({
  ref: 'refund_ids',
  minLength: 1,
  maxLength: 255,
  description: 'The ID of the refunded transaction.',
})

export type RefundIds = Static<typeof RefundIdsSchema>

export const RefundIdsListSchema = Type.Array(RefundIdsSchema, {
  ref: 'refund_ids_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of refund IDs for the transaction involved in this dispute.',
})

export type RefundIdsList = Static<typeof RefundIdsListSchema>

export const EvidenceInfoSchema = Type.Object(
  {
    tracking_info: Type.Optional(TrackingInfoListSchema),
    refund_ids: Type.Optional(RefundIdsListSchema),
  },
  { ref: 'evidence_info', description: 'The evidence-related information.' },
)

export type EvidenceInfo = Static<typeof EvidenceInfoSchema>

export const EvidenceSchema = Type.Object(
  {
    evidence_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROOF_OF_FULFILLMENT'),
          Type.Literal('PROOF_OF_REFUND'),
          Type.Literal('PROOF_OF_DELIVERY_SIGNATURE'),
          Type.Literal('PROOF_OF_RECEIPT_COPY'),
          Type.Literal('RETURN_POLICY'),
          Type.Literal('BILLING_AGREEMENT'),
          Type.Literal('PROOF_OF_RESHIPMENT'),
          Type.Literal('ITEM_DESCRIPTION'),
          Type.Literal('POLICE_REPORT'),
          Type.Literal('AFFIDAVIT'),
          Type.Literal('PAID_WITH_OTHER_METHOD'),
          Type.Literal('COPY_OF_CONTRACT'),
          Type.Literal('TERMINAL_ATM_RECEIPT'),
          Type.Literal('PRICE_DIFFERENCE_REASON'),
          Type.Literal('SOURCE_CONVERSION_RATE'),
          Type.Literal('BANK_STATEMENT'),
          Type.Literal('CREDIT_DUE_REASON'),
          Type.Literal('REQUEST_CREDIT_RECEIPT'),
          Type.Literal('PROOF_OF_RETURN'),
          Type.Literal('CREATE'),
          Type.Literal('CHANGE_REASON'),
          Type.Literal('PROOF_OF_REFUND_OUTSIDE_PAYPAL'),
          Type.Literal('RECEIPT_OF_MERCHANDISE'),
          Type.Literal('CUSTOMS_DOCUMENT'),
          Type.Literal('CUSTOMS_FEE_RECEIPT'),
          Type.Literal('INFORMATION_ON_RESOLUTION'),
          Type.Literal('ADDITIONAL_INFORMATION_OF_ITEM'),
          Type.Literal('DETAILS_OF_PURCHASE'),
          Type.Literal('PROOF_OF_SIGNIFICANT_DIFFERENCE'),
          Type.Literal('PROOF_OF_SOFTWARE_OR_SERVICE_NOT_AS_DESCRIBED'),
          Type.Literal('PROOF_OF_CONFISCATION'),
          Type.Literal('PROOF_OF_DAMAGE'),
          Type.Literal('COPY_OF_LAW_ENFORCEMENT_AGENCY_REPORT'),
          Type.Literal('ADDITIONAL_PROOF_OF_SHIPMENT'),
          Type.Literal('PROOF_OF_DENIAL_BY_CARRIER'),
          Type.Literal('THIRDPARTY_PROOF_FOR_DAMAGE_OR_SIGNIFICANT_DIFFERENCE'),
          Type.Literal('VALID_SUPPORTING_DOCUMENT'),
          Type.Literal('LEGIBLE_SUPPORTING_DOCUMENT'),
          Type.Literal('RETURN_TRACKING_INFORMATION'),
          Type.Literal('DELIVERY_RECEIPT'),
          Type.Literal('PROOF_OF_INSTORE_RECEIPT'),
          Type.Literal('ADDITIONAL_TRACKING_INFORMATION'),
          Type.Literal('PROOF_OF_SHIPMENT_POSTAGE'),
          Type.Literal('ONLINE_TRACKING_INFORMATION'),
          Type.Literal('PROOF_OF_INSTORE_REFUND'),
          Type.Literal('PROOF_FOR_SOFTWARE_OR_SERVICE_DELIVERED'),
          Type.Literal('RETURN_ADDRESS_FOR_SHIPPING'),
          Type.Literal('COPY_OF_THE_EPARCEL_MANIFEST'),
          Type.Literal('COPY_OF_SHIPPING_MANIFEST'),
          Type.Literal('APPEAL_AFFIDAVIT'),
          Type.Literal('RECEIPT_OF_REPLACEMENT'),
          Type.Literal('COPY_OF_DRIVERS_LICENSE'),
          Type.Literal('ACCOUNT_CHANGE_INFORMATION'),
          Type.Literal('DELIVERY_ADDRESS'),
          Type.Literal('CONFIRMATION_OF_RESOLUTION'),
          Type.Literal('MERCHANT_RESPONSE'),
          Type.Literal('PERMISSION_DESCRIPTION'),
          Type.Literal('STATUS_OF_MERCHANDISE'),
          Type.Literal('LOST_CARD_DETAILS'),
          Type.Literal('LAST_VALID_TRANSACTION_DETAILS'),
          Type.Literal('ADDITIONAL_PROOF_OF_RETURN'),
          Type.Literal('DECLARATION'),
          Type.Literal('PROOF_OF_MISSING_ITEMS'),
          Type.Literal('PROOF_OF_EMPTY_PACKAGE_OR_DIFFERENT_ITEM'),
          Type.Literal('PROOF_OF_ITEM_NOT_RECEIVED'),
          Type.Literal('ORDER_DETAILS'),
          Type.Literal('LISTING_URL'),
          Type.Literal('SHIPPING_INSURANCE'),
          Type.Literal('BUYER_RESPONSE'),
          Type.Literal('PHOTOS_OF_SHIPPED_ITEM'),
          Type.Literal('OTHER'),
          Type.Literal('CANCELLATION_DETAILS'),
          Type.Literal('MERCHANT_CONTACT_DETAILS'),
          Type.Literal('ITEM_DETAILS'),
          Type.Literal('CORRECT_RECIPIENT_INFORMATION'),
          Type.Literal('EXPLANATION_OF_FUNDS_NOT_DELIVERED'),
        ],
        { description: 'The evidence type.' },
      ),
    ),
    evidence_info: Type.Optional(EvidenceInfoSchema),
    documents: Type.Optional(DefinitionsDocumentListSchema),
    notes: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'Any evidence-related notes.',
      }),
    ),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUESTED_FROM_BUYER'),
          Type.Literal('REQUESTED_FROM_SELLER'),
          Type.Literal('SUBMITTED_BY_BUYER'),
          Type.Literal('SUBMITTED_BY_SELLER'),
          Type.Literal('SUBMITTED_BY_PARTNER'),
        ],
        { description: 'The source of the evidence.', readOnly: true },
      ),
    ),
    date: Type.Optional(DateTimeSchema),
    item_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 1,
        maxLength: 255,
        description:
          'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
      }),
    ),
    item_type: Type.Optional(ItemTypeSchema),
    action_info: Type.Optional(ActionInfoSchema),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
  },
  {
    ref: 'evidence',
    description:
      'A merchant- or customer-submitted evidence document. evidence_info is expected for PROOF_OF_FULFILLMENT,PROOF_OF_REFUND and PROOF_OF_RETURN evidence types. documents and notes can be given for rest of the evidence types.',
  },
)

export type Evidence = Static<typeof EvidenceSchema>

export const EvidenceListSchema = Type.Array(EvidenceSchema, {
  ref: 'evidence_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of evidence documents.',
})

export type EvidenceList = Static<typeof EvidenceListSchema>

export const OfferHistorySchema = Type.Object(
  {
    offer_time: Type.Optional(DateTimeSchema),
    actor: Type.Optional(
      Type.Union([Type.Literal('BUYER'), Type.Literal('SELLER')], {
        description: 'The event-related actor.',
      }),
    ),
    event_type: Type.Optional(
      Type.Union([Type.Literal('PROPOSED'), Type.Literal('ACCEPTED'), Type.Literal('DENIED')], {
        description: 'The type of the history event.',
      }),
    ),
    offer_type: Type.Optional(OfferTypeSchema),
    offer_amount: Type.Optional(MoneySchema),
    notes: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The user submitted notes.',
        readOnly: true,
      }),
    ),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
  },
  { ref: 'offer_history', description: 'The offer history.' },
)

export type OfferHistory = Static<typeof OfferHistorySchema>

export const OfferHistoryListSchema = Type.Array(OfferHistorySchema, {
  ref: 'offer_history_list',
  minItems: 1,
  maxItems: 1000,
  description: 'An array of history information for an offer.',
})

export type OfferHistoryList = Static<typeof OfferHistoryListSchema>

export const OfferSchema = Type.Object(
  {
    buyer_requested_amount: Type.Optional(MoneySchema),
    seller_offered_amount: Type.Optional(MoneySchema),
    offer_type: Type.Optional(OfferTypeSchema),
    history: Type.Optional(OfferHistoryListSchema),
  },
  { ref: 'offer', description: 'The merchant-proposed offer for a dispute.' },
)

export type Offer = Static<typeof OfferSchema>

export const RefundDetailsSchema = Type.Object(
  { allowed_refund_amount: Type.Optional(MoneySchema) },
  { ref: 'refund_details', description: 'The refund details.' },
)

export type RefundDetails = Static<typeof RefundDetailsSchema>

export const SupportingInfoDefinitionsDocumentListSchema = Type.Array(DocumentSchema, {
  ref: 'supporting_info_definitions-document_list',
  minItems: 1,
  maxItems: 100,
  description:
    'An array of metadata for the documents which were uploaded as supporting information for the dispute.',
  readOnly: true,
})

export type SupportingInfoDefinitionsDocumentList = Static<
  typeof SupportingInfoDefinitionsDocumentListSchema
>

export const SupportingInfoSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'Any supporting notes.',
        readOnly: true,
      }),
    ),
    documents: Type.Optional(SupportingInfoDefinitionsDocumentListSchema),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMITTED_BY_BUYER'),
          Type.Literal('SUBMITTED_BY_SELLER'),
          Type.Literal('SUBMITTED_BY_PARTNER'),
        ],
        { description: 'The source of the Information.', readOnly: true },
      ),
    ),
    provided_time: Type.Optional(DateTimeSchema),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
  },
  {
    ref: 'supporting_info',
    description: 'A merchant- or customer-submitted supporting information.',
  },
)

export type SupportingInfo = Static<typeof SupportingInfoSchema>

export const SupportingInfoListSchema = Type.Array(SupportingInfoSchema, {
  ref: 'supporting_info_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of all the supporting information that are associated to this dispute.',
  readOnly: true,
})

export type SupportingInfoList = Static<typeof SupportingInfoListSchema>

export const DisputeSchema = Type.Object(
  {
    dispute_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID of the dispute.',
        readOnly: true,
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    update_time: Type.Optional(DateTimeSchema),
    disputed_transactions: Type.Optional(TransactionInfoListSchema),
    reason: Type.Optional(DisputeReasonSchema),
    status: Type.Optional(StatusSchema),
    dispute_amount: Type.Optional(MoneySchema),
    dispute_asset: Type.Optional(CryptocurrencySchema),
    fee_policy: Type.Optional(FeePolicySchema),
    external_reason_code: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9._-]+$',
        minLength: 1,
        maxLength: 2000,
        description:
          'The code that identifies the reason for the credit card chargeback. Each card issuer follows their own standards for defining reason type, code, and its format. For more details about the external reason code, see the card issue site. Available for only unbranded transactions.',
      }),
    ),
    dispute_outcome: Type.Optional(DisputeOutcomeSchema),
    adjudications: Type.Optional(AdjudicationListSchema),
    money_movements: Type.Optional(MoneyMovementListSchema),
    fund_movements: Type.Optional(FundMovementListSchema),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
    dispute_channel: Type.Optional(DisputeChannelSchema),
    messages: Type.Optional(MessageListSchema),
    extensions: Type.Optional(ExtensionsSchema),
    evidences: Type.Optional(EvidenceListSchema),
    buyer_response_due_date: Type.Optional(DateTimeSchema),
    seller_response_due_date: Type.Optional(DateTimeSchema),
    offer: Type.Optional(OfferSchema),
    refund_details: Type.Optional(RefundDetailsSchema),
    communication_details: Type.Optional(CommunicationDetailsSchema),
    supporting_info: Type.Optional(SupportingInfoListSchema),
    allowed_response_options: Type.Optional(AllowedResponseOptionsSchema),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'dispute', description: 'The dispute details.' },
)

export type Dispute = Static<typeof DisputeSchema>

export const DisputeStateSchema = Type.Union(
  [
    Type.Literal('OPEN_INQUIRIES'),
    Type.Literal('REQUIRED_ACTION'),
    Type.Literal('REQUIRED_OTHER_PARTY_ACTION'),
    Type.Literal('UNDER_PAYPAL_REVIEW'),
    Type.Literal('APPEALABLE'),
    Type.Literal('RESOLVED'),
  ],
  {
    ref: 'dispute_state',
    description:
      'The user specific state of the dispute, could vary between parties during the dispute lifecycle.',
  },
)

export type DisputeState = Static<typeof DisputeStateSchema>

export const DisputeInfoSchema = Type.Object(
  {
    dispute_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-]+$',
        minLength: 1,
        maxLength: 255,
        description: 'The ID of the dispute.',
        readOnly: true,
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    update_time: Type.Optional(DateTimeSchema),
    reason: Type.Optional(DisputeReasonSchema),
    status: Type.Optional(StatusSchema),
    dispute_state: Type.Optional(DisputeStateSchema),
    dispute_amount: Type.Optional(MoneySchema),
    dispute_asset: Type.Optional(CryptocurrencySchema),
    dispute_life_cycle_stage: Type.Optional(DisputeLifecycleStageSchema),
    dispute_channel: Type.Optional(DisputeChannelSchema),
    buyer_response_due_date: Type.Optional(DateTimeSchema),
    seller_response_due_date: Type.Optional(DateTimeSchema),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'dispute_info', description: 'The dispute summary information.' },
)

export type DisputeInfo = Static<typeof DisputeInfoSchema>

export const DisputeInfoListSchema = Type.Array(DisputeInfoSchema, {
  ref: 'dispute_info_list',
  minItems: 1,
  maxItems: 100,
  description:
    'An array of disputes that match the filter criteria. Sorted in latest to earliest creation time order.',
})

export type DisputeInfoList = Static<typeof DisputeInfoListSchema>

export const DisputeSearchSchema = Type.Object(
  {
    items: Type.Optional(DisputeInfoListSchema),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'dispute_search',
    description:
      'An array of disputes. Includes links that enable you to navigate through the response.',
  },
)

export type DisputeSearch = Static<typeof DisputeSearchSchema>

export const ErrorDetails2Schema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details-2',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails2 = Static<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Type.Array(ErrorDetails2Schema, {
  ref: 'error_details_list',
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Static<typeof ErrorDetailsListSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const ErrorSchema = Type.Object(
  {
    name: Type.String({ description: 'The human-readable, unique name of the error.' }),
    message: Type.String({ description: 'The message that describes the error.' }),
    debug_id: Type.String({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    information_link: Type.Optional(
      Type.String({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      }),
    ),
    details: Type.Optional(ErrorDetailsListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'error', description: 'The error details.' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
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
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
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
  },
)

export type Error503 = Static<typeof Error503Schema>

export const ErrorDefaultSchema = Type.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { ref: 'error_default', description: 'The default error response.' },
)

export type ErrorDefault = Static<typeof ErrorDefaultSchema>

export const EscalateSchema = Type.Object(
  {
    note: Type.Optional(
      Type.String({
        pattern: '^(.|\\r?\\n)*$',
        minLength: 1,
        maxLength: 2000,
        description: 'The notes about the escalation of the dispute to a claim.',
      }),
    ),
    buyer_escalation_reason: Type.Optional(BuyerEscalationReasonSchema),
  },
  {
    ref: 'escalate',
    description: 'A merchant request to escalate a dispute, by ID, to a PayPal claim.',
  },
)

export type Escalate = Static<typeof EscalateSchema>

export const EscalateResponseSchema = Type.Object(
  { links: Type.Optional(DefinitionsLinkDescriptionListSchema) },
  { ref: 'escalate_response', description: 'The response for escalate action.' },
)

export type EscalateResponse = Static<typeof EscalateResponseSchema>

export const MakeOfferSchema = Type.Object(
  {
    note: Type.String({
      pattern: '^(.|\\r?\\n)*$',
      minLength: 1,
      maxLength: 2000,
      description: "The merchant's notes about the offer.",
    }),
    offer_amount: Type.Optional(MoneySchema),
    return_shipping_address: Type.Optional(AddressPortableSchema),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
      }),
    ),
    offer_type: OfferTypeSchema,
  },
  { ref: 'make_offer', description: 'A merchant request to make an offer to resolve a dispute.' },
)

export type MakeOffer = Static<typeof MakeOfferSchema>

export const PatchSchema = Type.Object(
  {
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('move'),
        Type.Literal('copy'),
        Type.Literal('test'),
      ],
      { description: 'The operation.' },
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
      }),
    ),
    from: Type.Optional(
      Type.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { ref: 'patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export type Patch = Static<typeof PatchSchema>

export const PatchRequestSchema = Type.Array(PatchSchema, {
  ref: 'patch_request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export type PatchRequest = Static<typeof PatchRequestSchema>

export const RequireEvidenceSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('BUYER_EVIDENCE'), Type.Literal('SELLER_EVIDENCE')], {
      description:
        'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
    }),
  },
  {
    ref: 'require_evidence',
    description:
      'Sandbox only. Updates the state of a dispute, by ID, to either <code>WAITING_FOR_BUYER_RESPONSE</code> or <code>WAITING_FOR_SELLER_RESPONSE</code>. This state change enables either the customer or merchant to submit evidence for the dispute. Specify an <code>action</code> value in the JSON request body to indicate whether the state change enables the customer or merchant to submit evidence.',
  },
)

export type RequireEvidence = Static<typeof RequireEvidenceSchema>

export const SubsequentActionSchema = Type.Object(
  { links: Type.Optional(DefinitionsLinkDescriptionListSchema) },
  { ref: 'subsequent_action', description: 'The subsequent action.' },
)

export type SubsequentAction = Static<typeof SubsequentActionSchema>

export const StartTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({
        pattern:
          '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
        minLength: 20,
        maxLength: 64,
        default: 'Current date and time',
      }),
    ),
  ),
)
export const DisputedTransactionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 255 })),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 50,
          () => 'must be <= 50',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const NextPageTokenParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9+\\/=]+$',
        minLength: 1,
        maxLength: 255,
        default: 'The first page of data',
      }),
    ),
  ),
)
export const DisputeStateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 2000 })),
)
export const UpdateTimeBeforeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const UpdateTimeAfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 })),
)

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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            'evidence-file': Type.Optional(Type.String({ description: 'A file with evidence.' })),
          }),
        ),
      ),
    },
  },
}
