import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptClaimTypeSchema = type(
  "'REFUND' | 'REFUND_WITH_RETURN' | 'PARTIAL_REFUND' | 'REFUND_WITH_RETURN_SHIPMENT_LABEL'",
).describe('The refund type proposed by the merchant for the dispute.')

export type AcceptClaimType = typeof AcceptClaimTypeSchema.infer

export const AcceptClaimTypeListSchema = type(type(AcceptClaimTypeSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('The types of refund the merchant can provide the customer.')

export type AcceptClaimTypeList = typeof AcceptClaimTypeListSchema.infer

export const AcceptClaimResponseOptionsSchema = type({
  'accept_claim_types?': AcceptClaimTypeListSchema,
}).describe('The allowed response options when the merchant is accepting the claim.')

export type AcceptClaimResponseOptions = typeof AcceptClaimResponseOptionsSchema.infer

export const AcceptOfferSchema = type({
  'note?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
    ),
}).describe('A customer request to accept the offer made by the merchant.')

export type AcceptOffer = typeof AcceptOfferSchema.infer

export const AcknowledgementTypeSchema = type(
  "'ITEM_RECEIVED' | 'ITEM_NOT_RECEIVED' | 'DAMAGED' | 'EMPTY_PACKAGE_OR_DIFFERENT' | 'MISSING_ITEMS'",
).describe(
  'The type of acknowledgement allowed for the merchant after the customer has returned the item. The merchant can update whether the item was received and is as expected or if the item was not received.',
)

export type AcknowledgementType = typeof AcknowledgementTypeSchema.infer

export const AcknowledgementTypeListSchema = type(type(AcknowledgementTypeSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('The types of response when the merchant acknowledges a returned item.')

export type AcknowledgementTypeList = typeof AcknowledgementTypeListSchema.infer

export const AcknowledgeReturnItemResponseOptionsSchema = type({
  'acknowledgement_types?': AcknowledgementTypeListSchema,
}).describe(
  'The allowed response options when the seller acknowledges that the buyer has returned an item for the dispute.',
)

export type AcknowledgeReturnItemResponseOptions =
  typeof AcknowledgeReturnItemResponseOptionsSchema.infer

export const ActionInfoSchema = type({
  'action?': type(
    "'ACKNOWLEDGE_RETURN_ITEM' | 'ACCEPT_CLAIM' | 'PROVIDE_EVIDENCE' | 'APPEAL' | 'CANCEL' | 'CHANGE_REASON' | 'ESCALATE'",
  ).describe('The action for which the evidence was requested or submitted.'),
  'response_option?': type('string')
    .and(/^[A-Z_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The response option for the corresponding action. Possible values:<ul><li><a href="/docs/api/customer-disputes/v1/#definition-acknowledgement_type">Acknowledgement Types</a></li><li><a href="/docs/api/customer-disputes/v1/#definition-response-accept_claim_type">Accept Claim types</a></li></ul>.',
    ),
  'mandatory?': type('boolean').describe(
    'Indicates whether the evidence is mandatory for the corresponding action and response option.',
  ),
}).describe(
  'The extended properties for a evidence. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory.',
)

export type ActionInfo = typeof ActionInfoSchema.infer

export const AddressDetailsSchema = type({
  'street_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street number.'),
  'street_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street name. Just `Drury` in `Drury Lane`.'),
  'street_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street type. For example, avenue, boulevard, road, or expressway.'),
  'delivery_service?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The delivery service. Post office box, bag number, or post office name.'),
  'building_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
    ),
  'sub_building?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
    ),
}).describe(
  'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
)

export type AddressDetails = typeof AddressDetailsSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressPortableSchema = type({
  'address_line_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
    ),
  'address_line_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The second line of the address. For example, suite or apartment number.'),
  'address_line_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    ),
  'admin_area_4?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    ),
  'admin_area_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
    ),
  'admin_area_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
  'admin_area_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
    ),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    ),
  country_code: CountryCodeSchema,
  'address_details?': AddressDetailsSchema,
}).describe(
  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
)

export type AddressPortable = typeof AddressPortableSchema.infer

export const AdjudicateSchema = type({
  adjudication_outcome: type("'BUYER_FAVOR' | 'SELLER_FAVOR'").describe(
    'The outcome of the adjudication.',
  ),
}).describe("A request to settle a dispute in either the customer's or merchant's favor.")

export type Adjudicate = typeof AdjudicateSchema.infer

export const AdjudicationTypeSchema = type(
  "'DENY_BUYER' | 'PAYOUT_TO_BUYER' | 'PAYOUT_TO_SELLER' | 'RECOVER_FROM_SELLER'",
).describe('The type of adjudication.')

export type AdjudicationType = typeof AdjudicationTypeSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )

export type DateTime = typeof DateTimeSchema.infer

export const AdjudicationReasonSchema = type
  .enumerated(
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
  )
  .describe('The reason for the adjudication type.')

export type AdjudicationReason = typeof AdjudicationReasonSchema.infer

export const DisputeLifecycleStageSchema = type(
  "'INQUIRY' | 'CHARGEBACK' | 'PRE_ARBITRATION' | 'ARBITRATION'",
).describe('The stage in the dispute lifecycle.')

export type DisputeLifecycleStage = typeof DisputeLifecycleStageSchema.infer

export const AdjudicationSchema = type({
  type: AdjudicationTypeSchema.describe('The type of adjudication.'),
  adjudication_time: DateTimeSchema.describe(
    'The date and time when the adjudication was done, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'reason?': AdjudicationReasonSchema.describe('The reason for the adjudication type.'),
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema.describe(
    'The dispute life cycle stage during the adjudication.',
  ),
}).describe('The Adjudication details for the dispute.')

export type Adjudication = typeof AdjudicationSchema.infer

export const AdjudicationListSchema = type(type(AdjudicationSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('The Teammate Adjudication details for the dispute.')

export type AdjudicationList = typeof AdjudicationListSchema.infer

export const AgreedRefundDetailsSchema = type({
  'merchant_agreed_refund?': type('boolean').describe(
    'Indicates whether merchant has agreed to refund the buyer or not.',
  ),
  'merchant_agreed_refund_time?': DateTimeSchema.describe(
    'The date and time proposed by merchant to provide the refund, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
}).describe('Details of Agreed Refund between customer and merchant.')

export type AgreedRefundDetails = typeof AgreedRefundDetailsSchema.infer

export const OfferTypeSchema = type(
  "'REFUND' | 'REFUND_WITH_RETURN' | 'REFUND_WITH_REPLACEMENT' | 'REPLACEMENT_WITHOUT_REFUND'",
).describe('The merchant-proposed offer type for the dispute.')

export type OfferType = typeof OfferTypeSchema.infer

export const OfferTypeListSchema = type(type(OfferTypeSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('The types of offer the merchant can offer the customer.')

export type OfferTypeList = typeof OfferTypeListSchema.infer

export const MakeOfferResponseOptionsSchema = type({
  'offer_types?': OfferTypeListSchema,
}).describe('The allowed response options when the merchant makes offer to the customer.')

export type MakeOfferResponseOptions = typeof MakeOfferResponseOptionsSchema.infer

export const AllowedResponseOptionsSchema = type({
  'acknowledge_return_item?': AcknowledgeReturnItemResponseOptionsSchema,
  'accept_claim?': AcceptClaimResponseOptionsSchema,
  'make_offer?': MakeOfferResponseOptionsSchema,
}).describe('The allowed response options for the buyer/seller update actions.')

export type AllowedResponseOptions = typeof AllowedResponseOptionsSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Money = typeof MoneySchema.infer

export const CryptocurrencySymbolSchema = type(
  "'BTC' | 'ETH' | 'BCH' | 'LTC' | 'PYUSD' | 'LINK' | 'SOL' | 'MATIC'",
).describe(
  'The cryptocurrency symbol or code ticker options. Assigned by liquidity providers and exchanges.',
)

export type CryptocurrencySymbol = typeof CryptocurrencySymbolSchema.infer

export const CryptocurrencyQuantitySchema = type('string')
  .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'The quantity of a cryptocurrency asset. This is a decimal number with a scale defined for each cryptocurrency by its founders. For example, Bitcoin (BTC) has 8 as its scale, Ethereum (ETH) has 18 as its scale. The PayPal Cryptocurrency platform handles the scale to 8 digits for Bitcoin. including its forks or offshoots, as well as Ethereum.',
  )

export type CryptocurrencyQuantity = typeof CryptocurrencyQuantitySchema.infer

export const CryptocurrencySubunitsQuantitySchema = type('string')
  .and(/^-?[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 81 || ctx.mustBe('at most 81 characters'))
  .describe(
    "The quantity of a cryptocurrency asset in the currency's sub units.<br/>Amount is an integer in a string format.<br/>Floating point should be avoided to avoid precision errors. For example: <li>Bitcoin(BTC) has 8 decimals,</li> so 1 BTC will be represented as 100000000 (1 followed by 8 zeroes). <li>Ethereum(ETH) has 18 decimals,</li> so 1 ETH will be represented as 1000000000000000000 (1 followed by 18 zeroes).",
  )

export type CryptocurrencySubunitsQuantity = typeof CryptocurrencySubunitsQuantitySchema.infer

export const CryptocurrencyDecimalsSchema = type(
  'number.integer >= 0 & number.integer <= 40',
).describe(
  "The number of decimal digits supported by this cryptocurrency. For example, for Bitcoin this value is 8 because there are 10^8 satoshis in one Bitcoin and for Ethereum it's 18 since there are 10^18 wei in one Ether.",
)

export type CryptocurrencyDecimals = typeof CryptocurrencyDecimalsSchema.infer

export const CryptocurrencySchema = type({
  asset_symbol: CryptocurrencySymbolSchema,
  quantity: CryptocurrencyQuantitySchema,
  'quantity_in_subunits?': CryptocurrencySubunitsQuantitySchema,
  'decimals?': CryptocurrencyDecimalsSchema,
}).describe(
  'The details needed to represent a specific cryptocurrency balance, such as its symbol and quantity.',
)

export type Cryptocurrency = typeof CryptocurrencySchema.infer

export const BuyerSchema = type({
  'name?': type('string')
    .and(/^[^~!@#$%^*()_{}:|\t\n\/]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe("The customer's name."),
}).describe(
  "The details for the customer who funds the payment. For example, the customer's first name, last name, and email address.",
)

export type Buyer = typeof BuyerSchema.infer

export const EmailAddressSchema = type('string')
  .and(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type EmailAddress = typeof EmailAddressSchema.infer

export const SellerSchema = type({
  'email?': EmailAddressSchema.describe("The email address for the merchant's PayPal account."),
  'merchant_id?': type('string')
    .and(/^[0-9A-Za-z]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The PayPal account ID for the merchant.'),
  'name?': type('string')
    .and(/^[^~!@#$%^*()_{}:|\t\n\/]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The name of the merchant.'),
}).describe(
  'The details for the merchant who receives the funds and fulfills the order. For example, merchant ID, and contact email address.',
)

export type Seller = typeof SellerSchema.infer

export const DisputeReasonSchema = type(
  "'MERCHANDISE_OR_SERVICE_NOT_RECEIVED' | 'MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED' | 'UNAUTHORISED' | 'CREDIT_NOT_PROCESSED' | 'DUPLICATE_TRANSACTION' | 'INCORRECT_AMOUNT' | 'PAYMENT_BY_OTHER_MEANS' | 'CANCELED_RECURRING_BILLING' | 'PROBLEM_WITH_REMITTANCE' | 'OTHER'",
).describe(
  'The reason for the item-level dispute. For information about the required information for each dispute reason and associated evidence type, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
)

export type DisputeReason = typeof DisputeReasonSchema.infer

export const ItemTypeSchema = type(
  "'PRODUCT' | 'SERVICE' | 'BOOKING' | 'DIGITAL_DOWNLOAD'",
).describe('The type of the item which has the issue.')

export type ItemType = typeof ItemTypeSchema.infer

export const ItemProductDetailsSchema = type('unknown')

export type ItemProductDetails = typeof ItemProductDetailsSchema.infer

export const ItemServiceDetailsSchema = type('unknown')

export type ItemServiceDetails = typeof ItemServiceDetailsSchema.infer

export const ItemBookingDetailsSchema = type('unknown')

export type ItemBookingDetails = typeof ItemBookingDetailsSchema.infer

export const ItemDigitalDownloadDetailsSchema = type('unknown')

export type ItemDigitalDownloadDetails = typeof ItemDigitalDownloadDetailsSchema.infer

export const ItemCancellationDetailsSchema = type('unknown')

export type ItemCancellationDetails = typeof ItemCancellationDetailsSchema.infer

export const ItemAgreedRefundDetailsSchema = type('unknown')

export type ItemAgreedRefundDetails = typeof ItemAgreedRefundDetailsSchema.infer

export const ItemInfoSchema = type({
  'item_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
    ),
  'item_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The item name.'),
  'item_description?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The item description.'),
  'item_quantity?': type('string')
    .and(/^[1-9][0-9]{0,9}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The count of the item in the dispute. Must be a whole number.'),
  'partner_transaction_id?': type('string')
    .and(/^[A-Za-z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The ID of the transaction in the partner system. The partner transaction ID is returned at an item level because the partner might show different transactions for different items in the cart.',
    ),
  'reason?': DisputeReasonSchema,
  'dispute_amount?': MoneySchema.describe('The amount of the item in the dispute.'),
  'notes?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Any notes provided with the item.'),
  'item_type?': ItemTypeSchema,
  'product_details?': ItemProductDetailsSchema,
  'service_details?': ItemServiceDetailsSchema,
  'booking_details?': ItemBookingDetailsSchema,
  'digital_download_details?': ItemDigitalDownloadDetailsSchema,
  'cancellation_details?': ItemCancellationDetailsSchema,
  'agreed_refund_details?': ItemAgreedRefundDetailsSchema,
}).describe('The information for a purchased item in a disputed transaction.')

export type ItemInfo = typeof ItemInfoSchema.infer

export const ItemInfoListSchema = type(type(ItemInfoSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of items that were purchased as part of the transaction.')

export type ItemInfoList = typeof ItemInfoListSchema.infer

export const PaymentProcessorSchema = type('unknown')

export type PaymentProcessor = typeof PaymentProcessorSchema.infer

export const TransactionInfoSchema = type({
  'buyer_transaction_id?': type('string')
    .and(/^[A-Za-z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID, as seen by the customer, for this transaction.'),
  'seller_transaction_id?': type('string')
    .and(/^[A-Za-z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID, as seen by the merchant, for this transaction.'),
  'reference_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID, as seen by the partner, for this transaction.'),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the transaction was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'transaction_status?': type(
    "'COMPLETED' | 'UNCLAIMED' | 'DENIED' | 'FAILED' | 'HELD' | 'PENDING' | 'PARTIALLY_REFUNDED' | 'REFUNDED' | 'REVERSED' | 'CANCELLED'",
  ).describe('The transaction status.'),
  'gross_amount?': MoneySchema.describe('The gross amount of the transaction.'),
  'gross_asset?': CryptocurrencySchema.describe('The gross asset of the transaction.'),
  'invoice_number?': type('string')
    .and(/^[A-Za-z0-9:\-|]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The ID of the invoice for the payment.'),
  'custom?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('A free-text field that is entered by the merchant during checkout.'),
  'buyer?': BuyerSchema,
  'seller?': SellerSchema,
  'items?': ItemInfoListSchema,
  'payment_processor?': PaymentProcessorSchema,
}).describe('The information about the disputed transaction.')

export type TransactionInfo = typeof TransactionInfoSchema.infer

export const DuplicateTransactionSchema = type({
  'received_duplicate?': type('boolean').describe(
    'If `true`, indicates that a duplicate transaction was received.',
  ),
  'original_transaction?': TransactionInfoSchema.describe(
    'The transaction details for the original transaction, when the dispute reason is `DUPLICATE_TRANSACTION`. Currently, contains only the date and amount.',
  ),
}).describe('The duplicate transaction details.')

export type DuplicateTransaction = typeof DuplicateTransactionSchema.infer

export const IncorrectTransactionAmountSchema = type({
  'correct_transaction_amount?': MoneySchema,
  'correct_transaction_asset?': CryptocurrencySchema.describe(
    'The correct asset quantity of the transaction.',
  ),
  'correct_transaction_time?': DateTimeSchema.describe(
    'The date and time when the customer created the transaction, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
}).describe('The incorrect transaction amount details.')

export type IncorrectTransactionAmount = typeof IncorrectTransactionAmountSchema.infer

export const PaymentByOtherMeansSchema = type({
  'charge_different_from_original?': type('boolean').describe(
    'If `true`, indicates that a charge was made that is different from the original charge.',
  ),
  'received_duplicate?': type('boolean').describe(
    'If `true`, indicates that a duplicate transaction was received.',
  ),
  'payment_method?': type(
    "'CASH' | 'CREDIT_CARD' | 'CHECK' | 'PAYPAL' | 'DEBIT_CARD' | 'GIFT_CARD' | 'BANK_TRANSFER'",
  ).describe('The payment method.'),
  'payment_instrument_suffix?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Last 2-4 characters of the payment instrument. For payment_method CHECK, payment_instrument_suffix entered must be of minimum length 2-4 characters. For payment_method CREDIT_CARD, DEBIT_CARD, GIFT_CARD, BANK_TRANSFER, payment_instrument_suffix entered must be of length 4.',
    ),
}).describe('The payment by other means details.')

export type PaymentByOtherMeans = typeof PaymentByOtherMeansSchema.infer

export const CancellationDetailsSchema = type({
  'cancellation_date?': DateTimeSchema.describe(
    'The date and time of the cancellation, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'cancellation_number?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The cancellation number.'),
  'cancelled?': type('boolean').describe('Indicates whether the dispute was canceled.'),
  'cancellation_mode?': type(
    "'CANCELLED_PAYPAL_BILLING_AGREEMENT' | 'WEBSITE' | 'PHONE' | 'EMAIL' | 'WRITTEN' | 'IN_PERSON'",
  ).describe('Indicates the mode used for order cancellation.'),
}).describe('The cancellation details.')

export type CancellationDetails = typeof CancellationDetailsSchema.infer

export const SubReasonsSchema = type(
  "'DAMAGED' | 'DIFFERENT' | 'MISSING_PARTS' | 'OTHER'",
).describe('The sub-reason for the product issue.')

export type SubReasons = typeof SubReasonsSchema.infer

export const SubReasonsListSchema = type(type(SubReasonsSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('An array of sub-reasons for the product issue.')

export type SubReasonsList = typeof SubReasonsListSchema.infer

export const ReturnDetailsSchema = type({
  'return_time?': DateTimeSchema.describe(
    'The date and time when the product was returned, [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'mode?': type("'SHIPPED' | 'IN_PERSON'").describe(
    'The method that the customer used to return the product.',
  ),
  'receipt?': type('boolean').describe('Indicates whether customer has the return receipt.'),
  'return_confirmation_number?': type('string')
    .and(/^[A-Za-z0-9:\-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The confirmation number for the item return.'),
  'returned?': type('boolean').describe(
    'If `true`, indicates that the item was returned but the seller refused to accept the return and if `false`, indicates the item was not attempted to return.',
  ),
}).describe('The return details for the product.')

export type ReturnDetails = typeof ReturnDetailsSchema.infer

export const ProductDetailsSchema = type({
  'description?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The product description.'),
  'product_received?': type("'YES' | 'NO' | 'RETURNED'").describe(
    'Indicates whether the product was, or was not, received or returned.',
  ),
  'product_received_time?': DateTimeSchema.describe(
    'The date and time when product was delivered.',
  ),
  'expected_delivery_date?': DateTimeSchema.describe(
    'The expected delivery date and time of the product.',
  ),
  'sub_reasons?': SubReasonsListSchema,
  'purchase_url?': type('string.url').describe('The URL where the customer purchased the product.'),
  'return_details?': ReturnDetailsSchema,
}).describe('The product information.')

export type ProductDetails = typeof ProductDetailsSchema.infer

export const DefinitionsSubReasonsSchema = type(
  "'DAMAGED' | 'DIFFERENT' | 'INCOMPLETE' | 'OTHER'",
).describe('The sub-reason for the service issue.')

export type DefinitionsSubReasons = typeof DefinitionsSubReasonsSchema.infer

export const DefinitionsSubReasonsListSchema = type(type(DefinitionsSubReasonsSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('An array of sub-reasons for the service issue.')

export type DefinitionsSubReasonsList = typeof DefinitionsSubReasonsListSchema.infer

export const ServiceDetailsSchema = type({
  'description?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The service description.'),
  'service_started?': type("'YES' | 'NO' | 'CANCELLED'").describe(
    'Indicates whether the service was started or cancelled.',
  ),
  'note?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The customer specified note about the service usage.'),
  'sub_reasons?': DefinitionsSubReasonsListSchema,
  'purchase_url?': type('string.url').describe(
    'The URL of the merchant or marketplace site where the customer purchased the service.',
  ),
}).describe('The service details.')

export type ServiceDetails = typeof ServiceDetailsSchema.infer

export const CreditNotProcessedSchema = type({
  'issue_type?': type("'PRODUCT' | 'SERVICE'").describe('The issue type.'),
  'expected_refund?': MoneySchema,
  'cancellation_details?': CancellationDetailsSchema,
  'product_details?': ProductDetailsSchema,
  'service_details?': ServiceDetailsSchema,
  'agreed_refund_details?': AgreedRefundDetailsSchema,
}).describe('The credit not processed details.')

export type CreditNotProcessed = typeof CreditNotProcessedSchema.infer

export const CanceledRecurringBillingSchema = type({
  'expected_refund?': MoneySchema,
  'cancellation_details?': CancellationDetailsSchema,
}).describe('The recurring billing canceled details.')

export type CanceledRecurringBilling = typeof CanceledRecurringBillingSchema.infer

export const BillingDisputesPropertiesSchema = type({
  'duplicate_transaction?': DuplicateTransactionSchema,
  'incorrect_transaction_amount?': IncorrectTransactionAmountSchema,
  'payment_by_other_means?': PaymentByOtherMeansSchema,
  'credit_not_processed?': CreditNotProcessedSchema,
  'canceled_recurring_billing?': CanceledRecurringBillingSchema,
}).describe('The billing issue details.')

export type BillingDisputesProperties = typeof BillingDisputesPropertiesSchema.infer

export const BuyerEscalationReasonSchema = type('unknown')

export type BuyerEscalationReason = typeof BuyerEscalationReasonSchema.infer

export const CommunicationDetailsSchema = type({
  'email?': EmailAddressSchema.describe(
    'The email address that is provided by the merchant where the customer can share the evidences.',
  ),
  'note?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The merchant provided notes that are visible to both the customer and PayPal.'),
  'time_posted?': DateTimeSchema.describe(
    'The date and time when the contact details were posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
}).describe(
  'The contact details that a merchant provides to the customer to use to share their evidence documents.',
)

export type CommunicationDetails = typeof CommunicationDetailsSchema.infer

export const DocumentSchema = type({
  'name?': type('string')
    .and(/^[A-Za-z0-9-_,\s]+[.]{1}[A-Za-z]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The document name.'),
  'url?': type('string.url').describe(
    'The downloadable URL for the document for which the client has access.<br/><br/><blockquote><strong>Note:</strong> Document download may require some configuration setup and available as a limited release at this time. For more information, reach out to your PayPal account manager.</blockquote>.',
  ),
}).describe('An uploaded document as a binary object that supports a dispute.')

export type Document = typeof DocumentSchema.infer

export const DefinitionsDocumentListSchema = type(type(DocumentSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of evidence documents.')

export type DefinitionsDocumentList = typeof DefinitionsDocumentListSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
  )

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const DenyOfferSchema = type({
  note: type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
    ),
}).describe('A customer request to deny the offer made by the merchant.')

export type DenyOffer = typeof DenyOfferSchema.infer

export const TransactionInfoListSchema = type(type(TransactionInfoSchema).array())
  .and(type('1 <= unknown[] <= 1000'))
  .describe('An array of transactions for which disputes were created.')

export type TransactionInfoList = typeof TransactionInfoListSchema.infer

export const StatusSchema = type(
  "'OPEN' | 'WAITING_FOR_BUYER_RESPONSE' | 'WAITING_FOR_SELLER_RESPONSE' | 'UNDER_REVIEW' | 'RESOLVED' | 'OTHER'",
).describe(
  'The overall status of the dispute, constant for all the parties involved at anytime during the dispute lifecycle.',
)

export type Status = typeof StatusSchema.infer

export const FeePolicySchema = type({}).describe(
  'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
)

export type FeePolicy = typeof FeePolicySchema.infer

export const DisputeOutcomeSchema = type({
  'outcome_code?': type(
    "'RESOLVED_BUYER_FAVOUR' | 'RESOLVED_SELLER_FAVOUR' | 'RESOLVED_WITH_PAYOUT' | 'CANCELED_BY_BUYER' | 'ACCEPTED' | 'DENIED' | 'NONE'",
  ).describe('The outcome of a resolved dispute.'),
  'outcome_reason?': AdjudicationReasonSchema.describe(
    'The justification for the adjudication outcome.',
  ),
  'amount_refunded?': MoneySchema.describe(
    'The amount that either the merchant or PayPal refunds the customer.',
  ),
  'asset_refunded?': CryptocurrencySchema.describe(
    'The asset that either the merchant or PayPal refunds the customer.',
  ),
}).describe('The outcome of a dispute.')

export type DisputeOutcome = typeof DisputeOutcomeSchema.infer

export const MoneyMovementReasonSchema = type(
  "'DISPUTE_SETTLEMENT_FEE' | 'DISPUTE_SETTLEMENT' | 'DISPUTE_FEE' | 'CHARGEBACK_FEE'",
).describe('The reason for the money movement.')

export type MoneyMovementReason = typeof MoneyMovementReasonSchema.infer

export const MoneyMovementSchema = type({
  'affected_party?': type("'SELLER' | 'BUYER' | 'PAYMENT_PROCESSOR'").describe(
    'The affected party in the money movement.',
  ),
  'amount?': MoneySchema.describe('The amount transferred as part of the money movement.'),
  'asset?': CryptocurrencySchema.describe('The asset transferred as part of the money movement.'),
  'initiated_time?': DateTimeSchema.describe(
    'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'type?': type("'DEBIT' | 'CREDIT'").describe('The type of the money movement.'),
  'reason?': MoneyMovementReasonSchema.describe('The reason for the money movement.'),
}).describe('The Money movement details with party.')

export type MoneyMovement = typeof MoneyMovementSchema.infer

export const MoneyMovementListSchema = type(type(MoneyMovementSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('DEPRECATED The Money movement details for the dispute.')

export type MoneyMovementList = typeof MoneyMovementListSchema.infer

export const FundMovementReasonSchema = type(
  "'REVERSED_TRANSACTION_FEE' | 'DISPUTE_SETTLEMENT' | 'DISPUTE_FEE' | 'CHARGEBACK_FEE'",
).describe('The reason for the fund movement.')

export type FundMovementReason = typeof FundMovementReasonSchema.infer

export const FundMovementSchema = type({
  'party?': type("'SELLER' | 'BUYER' | 'PAYMENT_PROCESSOR'").describe(
    'The affected party in the money movement.',
  ),
  'amount?': MoneySchema.describe('The amount transferred as part of the money movement.'),
  'asset?': CryptocurrencySchema.describe('The asset transferred as part of the money movement.'),
  'initiated_time?': DateTimeSchema.describe(
    'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'type?': type("'DEBIT' | 'CREDIT'").describe('The type of the money movement.'),
  'reason?': FundMovementReasonSchema.describe('The reason for the fund movement.'),
}).describe(
  'This section contains the details about the fund movement of the parties ,time , direction and the reason for it.',
)

export type FundMovement = typeof FundMovementSchema.infer

export const FundMovementListSchema = type(type(FundMovementSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('The movements of fund due to the dispute.')

export type FundMovementList = typeof FundMovementListSchema.infer

export const DisputeChannelSchema = type("'INTERNAL' | 'EXTERNAL' | 'ALERT'").describe(
  'The channel where the customer created the dispute.',
)

export type DisputeChannel = typeof DisputeChannelSchema.infer

export const DocumentListSchema = type(type(DocumentSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe(
    'An array of metadata for the documents which contains any additional info about the message posted.',
  )

export type DocumentList = typeof DocumentListSchema.infer

export const MessageSchema = type({
  'posted_by?': type("'BUYER' | 'SELLER' | 'ARBITER'").describe(
    'Indicates whether the customer, merchant, or dispute arbiter posted the message.',
  ),
  'time_posted?': DateTimeSchema.describe(
    'The date and time when the message was posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'content?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The message text.'),
  'documents?': DocumentListSchema,
}).describe('A customer- or merchant-posted message for the dispute.')

export type Message = typeof MessageSchema.infer

export const MessageListSchema = type(type(MessageSchema).array())
  .and(type('1 <= unknown[] <= 1000'))
  .describe('An array of customer- or merchant-posted messages for the dispute.')

export type MessageList = typeof MessageListSchema.infer

export const MerchantContactedOutcomeSchema = type(
  "'NO_RESPONSE' | 'FIXED' | 'NOT_FIXED'",
).describe('The outcome when the customer has contacted the merchant.')

export type MerchantContactedOutcome = typeof MerchantContactedOutcomeSchema.infer

export const MerchantContactedModeSchema = type(
  "'WEBSITE' | 'PHONE' | 'EMAIL' | 'WRITTEN' | 'IN_PERSON'",
).describe('The method used to contact the merchant.')

export type MerchantContactedMode = typeof MerchantContactedModeSchema.infer

export const MerchandizeDisputePropertiesSchema = type({
  'issue_type?': type("'PRODUCT' | 'SERVICE'").describe('The issue type.'),
  'product_details?': ProductDetailsSchema,
  'service_details?': ServiceDetailsSchema,
  'cancellation_details?': CancellationDetailsSchema,
  'return_shipping_address?': AddressPortableSchema.describe(
    'The return address for the item. Required when the customer must return an item to the merchant for the <a href="/docs/integration/direct/customer-disputes/integration-guide/#merchandise_or_service_not_as_described"><code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code></a> dispute reason.',
  ),
}).describe('The customer-provided merchandise issue details for the dispute.')

export type MerchandizeDisputeProperties = typeof MerchandizeDisputePropertiesSchema.infer

export const DisputeSourceSchema = type(
  "'EMAIL' | 'WEB' | 'CHAT' | 'IVR' | 'PHONE' | 'MOBILE_APP' | 'MOBILE_WEB' | 'API'",
).describe('The dispute source through which customer initiated the dispute.')

export type DisputeSource = typeof DisputeSourceSchema.infer

export const ExtensionsSchema = type({
  'merchant_contacted?': type('boolean').describe('Indicates that the merchant was contacted.'),
  'merchant_contacted_outcome?': MerchantContactedOutcomeSchema,
  'merchant_contacted_time?': DateTimeSchema.describe(
    'The date and time when merchant was contacted.',
  ),
  'merchant_contacted_mode?': MerchantContactedModeSchema.describe(
    'The method used to contact the merchant.',
  ),
  'buyer_contacted_time?': DateTimeSchema.describe(
    'The date and time when the buyer contacted the partner to file a dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'buyer_contacted_channel?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The channel through which the buyer contacted the partner to file a dispute. Partners that allow buyers to create dispute from multiple channels can use this field to help identify which channel was used for each individual dispute.',
    ),
  'billing_dispute_properties?': BillingDisputesPropertiesSchema,
  'merchandize_dispute_properties?': MerchandizeDisputePropertiesSchema,
  'reported_source?': DisputeSourceSchema,
}).describe(
  'The extended properties for the dispute. Includes additional information for a dispute category, such as billing disputes, the original transaction ID, and the correct amount.',
)

export type Extensions = typeof ExtensionsSchema.infer

export const TrackingInfoSchema = type({
  carrier_name: type
    .enumerated(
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
    )
    .describe('The name of the shipment carrier for the transaction for this dispute.'),
  'carrier_name_other?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The name of carrier in free-form text for unavailable carriers. This field is mandatory when <code>carrier_name</code> is <code>OTHER</code>.',
    ),
  'tracking_url?': type('string.url').describe(
    'The URL to track the dispute-related transaction shipment.',
  ),
  tracking_number: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The number to track the dispute-related transaction shipment.'),
}).describe('The tracking information.')

export type TrackingInfo = typeof TrackingInfoSchema.infer

export const TrackingInfoListSchema = type(type(TrackingInfoSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe(
    'An array of relevant tracking information for the transaction involved in this dispute.',
  )

export type TrackingInfoList = typeof TrackingInfoListSchema.infer

export const RefundIdsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('The ID of the refunded transaction.')

export type RefundIds = typeof RefundIdsSchema.infer

export const RefundIdsListSchema = type(type(RefundIdsSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of refund IDs for the transaction involved in this dispute.')

export type RefundIdsList = typeof RefundIdsListSchema.infer

export const EvidenceInfoSchema = type({
  'tracking_info?': TrackingInfoListSchema,
  'refund_ids?': RefundIdsListSchema,
}).describe('The evidence-related information.')

export type EvidenceInfo = typeof EvidenceInfoSchema.infer

export const EvidenceSchema = type({
  'evidence_type?': type
    .enumerated(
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
    )
    .describe('The evidence type.'),
  'evidence_info?': EvidenceInfoSchema,
  'documents?': DefinitionsDocumentListSchema,
  'notes?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Any evidence-related notes.'),
  'source?': type(
    "'REQUESTED_FROM_BUYER' | 'REQUESTED_FROM_SELLER' | 'SUBMITTED_BY_BUYER' | 'SUBMITTED_BY_SELLER' | 'SUBMITTED_BY_PARTNER'",
  ).describe('The source of the evidence.'),
  'date?': DateTimeSchema.describe(
    'The date and time when the evidence was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'item_id?': type('string')
    .and(/^[A-Za-z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
    ),
  'item_type?': ItemTypeSchema.describe(
    'The item type for which the evidence is requested or submitted.',
  ),
  'action_info?': ActionInfoSchema.describe(
    'The action details for the information. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory for the corresponding action.',
  ),
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema.describe(
    'The dispute life cycle stage for the evidence.',
  ),
}).describe(
  'A merchant- or customer-submitted evidence document. evidence_info is expected for PROOF_OF_FULFILLMENT,PROOF_OF_REFUND and PROOF_OF_RETURN evidence types. documents and notes can be given for rest of the evidence types.',
)

export type Evidence = typeof EvidenceSchema.infer

export const EvidenceListSchema = type(type(EvidenceSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of evidence documents.')

export type EvidenceList = typeof EvidenceListSchema.infer

export const OfferHistorySchema = type({
  'offer_time?': DateTimeSchema.describe(
    'The date and time when the event occurred, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'actor?': type("'BUYER' | 'SELLER'").describe('The event-related actor.'),
  'event_type?': type("'PROPOSED' | 'ACCEPTED' | 'DENIED'").describe(
    'The type of the history event.',
  ),
  'offer_type?': OfferTypeSchema,
  'offer_amount?': MoneySchema.describe('The offer amount.'),
  'notes?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The user submitted notes.'),
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema.describe(
    'The dispute life cycle stage during the offer event.',
  ),
}).describe('The offer history.')

export type OfferHistory = typeof OfferHistorySchema.infer

export const OfferHistoryListSchema = type(type(OfferHistorySchema).array())
  .and(type('1 <= unknown[] <= 1000'))
  .describe('An array of history information for an offer.')

export type OfferHistoryList = typeof OfferHistoryListSchema.infer

export const OfferSchema = type({
  'buyer_requested_amount?': MoneySchema.describe(
    'The customer-requested refund for this dispute.',
  ),
  'seller_offered_amount?': MoneySchema.describe('The merchant-offered refund for this dispute.'),
  'offer_type?': OfferTypeSchema,
  'history?': OfferHistoryListSchema,
}).describe('The merchant-proposed offer for a dispute.')

export type Offer = typeof OfferSchema.infer

export const RefundDetailsSchema = type({
  'allowed_refund_amount?': MoneySchema.describe('The maximum refundable amount.'),
}).describe('The refund details.')

export type RefundDetails = typeof RefundDetailsSchema.infer

export const SupportingInfoDefinitionsDocumentListSchema = type(type(DocumentSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe(
    'An array of metadata for the documents which were uploaded as supporting information for the dispute.',
  )

export type SupportingInfoDefinitionsDocumentList =
  typeof SupportingInfoDefinitionsDocumentListSchema.infer

export const SupportingInfoSchema = type({
  'notes?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Any supporting notes.'),
  'documents?': SupportingInfoDefinitionsDocumentListSchema,
  'source?': type("'SUBMITTED_BY_BUYER' | 'SUBMITTED_BY_SELLER' | 'SUBMITTED_BY_PARTNER'").describe(
    'The source of the Information.',
  ),
  'provided_time?': DateTimeSchema.describe(
    'The date and time when the information was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema.describe(
    'The dispute life cycle stage for the supporting info.',
  ),
}).describe('A merchant- or customer-submitted supporting information.')

export type SupportingInfo = typeof SupportingInfoSchema.infer

export const SupportingInfoListSchema = type(type(SupportingInfoSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of all the supporting information that are associated to this dispute.')

export type SupportingInfoList = typeof SupportingInfoListSchema.infer

export const DisputeSchema = type({
  'dispute_id?': type('string')
    .and(/^[A-Za-z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID of the dispute.'),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'update_time?': DateTimeSchema.describe(
    'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'disputed_transactions?': TransactionInfoListSchema,
  'reason?': DisputeReasonSchema,
  'status?': StatusSchema,
  'dispute_amount?': MoneySchema.describe(
    'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
  ),
  'dispute_asset?': CryptocurrencySchema.describe(
    'The asset in the transaction that the customer disputed.',
  ),
  'fee_policy?': FeePolicySchema.describe(
    'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
  ),
  'external_reason_code?': type('string')
    .and(/^[A-Za-z0-9._-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The code that identifies the reason for the credit card chargeback. Each card issuer follows their own standards for defining reason type, code, and its format. For more details about the external reason code, see the card issue site. Available for only unbranded transactions.',
    ),
  'dispute_outcome?': DisputeOutcomeSchema,
  'adjudications?': AdjudicationListSchema,
  'money_movements?': MoneyMovementListSchema,
  'fund_movements?': FundMovementListSchema,
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema,
  'dispute_channel?': DisputeChannelSchema,
  'messages?': MessageListSchema,
  'extensions?': ExtensionsSchema,
  'evidences?': EvidenceListSchema,
  'buyer_response_due_date?': DateTimeSchema.describe(
    "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
  ),
  'seller_response_due_date?': DateTimeSchema.describe(
    "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
  ),
  'offer?': OfferSchema,
  'refund_details?': RefundDetailsSchema,
  'communication_details?': CommunicationDetailsSchema,
  'supporting_info?': SupportingInfoListSchema,
  'allowed_response_options?': AllowedResponseOptionsSchema,
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The dispute details.')

export type Dispute = typeof DisputeSchema.infer

export const DisputeStateSchema = type(
  "'OPEN_INQUIRIES' | 'REQUIRED_ACTION' | 'REQUIRED_OTHER_PARTY_ACTION' | 'UNDER_PAYPAL_REVIEW' | 'APPEALABLE' | 'RESOLVED'",
).describe(
  'The user specific state of the dispute, could vary between parties during the dispute lifecycle.',
)

export type DisputeState = typeof DisputeStateSchema.infer

export const DisputeInfoSchema = type({
  'dispute_id?': type('string')
    .and(/^[A-Za-z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID of the dispute.'),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'update_time?': DateTimeSchema.describe(
    'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
  ),
  'reason?': DisputeReasonSchema,
  'status?': StatusSchema,
  'dispute_state?': DisputeStateSchema,
  'dispute_amount?': MoneySchema.describe(
    'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
  ),
  'dispute_asset?': CryptocurrencySchema.describe(
    'The asset in the transaction that the customer disputed.',
  ),
  'dispute_life_cycle_stage?': DisputeLifecycleStageSchema,
  'dispute_channel?': DisputeChannelSchema,
  'buyer_response_due_date?': DateTimeSchema.describe(
    "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
  ),
  'seller_response_due_date?': DateTimeSchema.describe(
    "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
  ),
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The dispute summary information.')

export type DisputeInfo = typeof DisputeInfoSchema.infer

export const DisputeInfoListSchema = type(type(DisputeInfoSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe(
    'An array of disputes that match the filter criteria. Sorted in latest to earliest creation time order.',
  )

export type DisputeInfoList = typeof DisputeInfoListSchema.infer

export const DisputeSearchSchema = type({
  'items?': DisputeInfoListSchema,
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe(
  'An array of disputes. Includes links that enable you to navigate through the response.',
)

export type DisputeSearch = typeof DisputeSearchSchema.infer

export const ErrorDetails2Schema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': type('string').describe(
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  ),
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails2 = typeof ErrorDetails2Schema.infer

export const ErrorDetailsListSchema = type(ErrorDetails2Schema)
  .array()
  .describe('An array of additional details about the error.')

export type ErrorDetailsList = typeof ErrorDetailsListSchema.infer

export const LinkDescriptionListSchema = type(LinkDescriptionSchema)
  .array()
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const ErrorSchema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  message: type('string').describe('The message that describes the error.'),
  debug_id: type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'information_link?': type('string').describe(
    'The information link, or URI, that shows detailed information about this error for the developer.',
  ),
  'details?': ErrorDetailsListSchema,
  'links?': LinkDescriptionListSchema,
}).describe('The error details.')

export type Error = typeof ErrorSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'").describe(
  'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
)

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('Request is not well-formed, syntactically incorrect, or violates schema.')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
)

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The client is not authorized to access this resource, although it may have valid credentials. ',
)

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
)

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('The server has detected a conflict while processing this request.')

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe("The server does not support the request payload's media type.")

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
)

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
)

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
)

export type Error503 = typeof Error503Schema.infer

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const EscalateSchema = type({
  'note?': type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The notes about the escalation of the dispute to a claim.'),
  'buyer_escalation_reason?': BuyerEscalationReasonSchema,
}).describe('A merchant request to escalate a dispute, by ID, to a PayPal claim.')

export type Escalate = typeof EscalateSchema.infer

export const EscalateResponseSchema = type({
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The response for escalate action.')

export type EscalateResponse = typeof EscalateResponseSchema.infer

export const MakeOfferSchema = type({
  note: type('string')
    .and(/^(.|\r?\n)*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe("The merchant's notes about the offer."),
  'offer_amount?': MoneySchema.describe('The amount proposed to resolve the dispute.'),
  'return_shipping_address?': AddressPortableSchema.describe(
    'The return address for the item. Required when the customer must return an item to the merchant for the <code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code> dispute reason, especially if the refund amount is less than the dispute amount.',
  ),
  'invoice_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
    ),
  offer_type: OfferTypeSchema,
}).describe('A merchant request to make an offer to resolve a dispute.')

export type MakeOffer = typeof MakeOfferSchema.infer

export const PatchSchema = type({
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe('The operation.'),
  'path?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
  ),
  'value?': type('unknown').describe(
    'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
  ),
  'from?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
  ),
}).describe('The JSON patch object to apply partial updates to resources.')

export type Patch = typeof PatchSchema.infer

export const PatchRequestSchema = type(PatchSchema)
  .array()
  .describe('An array of JSON patch objects to apply partial updates to resources.')

export type PatchRequest = typeof PatchRequestSchema.infer

export const RequireEvidenceSchema = type({
  action: type("'BUYER_EVIDENCE' | 'SELLER_EVIDENCE'").describe(
    'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
  ),
}).describe(
  'Sandbox only. Updates the state of a dispute, by ID, to either <code>WAITING_FOR_BUYER_RESPONSE</code> or <code>WAITING_FOR_SELLER_RESPONSE</code>. This state change enables either the customer or merchant to submit evidence for the dispute. Specify an <code>action</code> value in the JSON request body to indicate whether the state change enables the customer or merchant to submit evidence.',
)

export type RequireEvidence = typeof RequireEvidenceSchema.infer

export const SubsequentActionSchema = type({
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The subsequent action.')

export type SubsequentAction = typeof SubsequentActionSchema.infer

export const StartTimeParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const DisputedTransactionIdParamsSchema = type('string')
  .and(/^[0-9A-Z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 50')
export const NextPageTokenParamsSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
export const DisputeStateParamsSchema = type('string')
  .and(/^[0-9A-Z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
export const UpdateTimeBeforeParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const UpdateTimeAfterParamsSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
export const IdParamsSchema = type('string')
  .and(/^[A-Za-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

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
      schema: type({ 'evidence-file?': type('File').describe('A file with evidence.') }),
    },
  },
}

export const getV1CustomerDisputesHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'disputed_transaction_id?': type('string')
        .and(/^[0-9A-Z_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next_page_token?': type('string')
        .and(/^[A-Za-z0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'dispute_state?': type('string')
        .and(/^[0-9A-Z_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'update_time_before?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'update_time_after?': type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': DisputeSearchSchema['~standard'] },
})

export const getV1CustomerDisputesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: { '~standard': DisputeSchema['~standard'] },
})

export const patchV1CustomerDisputesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PatchSchema).array(),
      )
      .describe('An array of JSON patch objects to apply partial updates to resources.')[
      '~standard'
    ],
  },
  json: { '~standard': PatchRequestSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdProvideEvidenceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'evidence-file?': type('File').describe('A file with evidence.') })[
      '~standard'
    ],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdAppealHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'evidence-file?': type('File').describe('A file with evidence.') })[
      '~standard'
    ],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdAcceptClaimHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'accept-claim-document?': type('File').describe('A file with evidence.') })[
      '~standard'
    ],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdAdjudicateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': AdjudicateSchema['~standard'] },
  json: { '~standard': AdjudicateSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdRequireEvidenceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': RequireEvidenceSchema['~standard'] },
  json: { '~standard': RequireEvidenceSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdEscalateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': EscalateSchema['~standard'] },
  json: { '~standard': EscalateSchema['~standard'] },
  response: { '~standard': EscalateResponseSchema['~standard'] },
})

export const postV1CustomerDisputesIdSendMessageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'message_document?': type('File').describe(
        'A file that contains any additional info about the message posted.',
      ),
    })['~standard'],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdMakeOfferHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': MakeOfferSchema['~standard'] },
  json: { '~standard': MakeOfferSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdAcceptOfferHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': AcceptOfferSchema['~standard'] },
  json: { '~standard': AcceptOfferSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdDenyOfferHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: { '~standard': DenyOfferSchema['~standard'] },
  json: { '~standard': DenyOfferSchema['~standard'] },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdAcknowledgeReturnItemHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'acknowledgement_document?': type('File').describe('A file with evidence.'),
    })['~standard'],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})

export const postV1CustomerDisputesIdProvideSupportingInfoHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'supporting document?': type('File').describe('A file with evidence.') })[
      '~standard'
    ],
  },
  response: { '~standard': SubsequentActionSchema['~standard'] },
})
