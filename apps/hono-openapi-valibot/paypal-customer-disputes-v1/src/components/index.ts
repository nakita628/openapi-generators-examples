import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptClaimTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'REFUND',
      'REFUND_WITH_RETURN',
      'PARTIAL_REFUND',
      'REFUND_WITH_RETURN_SHIPMENT_LABEL',
    ]),
    v.description('The refund type proposed by the merchant for the dispute.'),
  ),
  v.metadata({ ref: 'accept_claim_type' }),
)

export type AcceptClaimType = v.InferOutput<typeof AcceptClaimTypeSchema>

export const AcceptClaimTypeListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AcceptClaimTypeSchema), v.minLength(1), v.maxLength(10)),
    v.description('The types of refund the merchant can provide the customer.'),
  ),
  v.metadata({ ref: 'accept_claim_type_list' }),
)

export type AcceptClaimTypeList = v.InferOutput<typeof AcceptClaimTypeListSchema>

export const AcceptClaimResponseOptionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ accept_claim_types: AcceptClaimTypeListSchema })),
    v.description('The allowed response options when the merchant is accepting the claim.'),
  ),
  v.metadata({ ref: 'accept_claim_response_options' }),
)

export type AcceptClaimResponseOptions = v.InferOutput<typeof AcceptClaimResponseOptionsSchema>

export const AcceptOfferSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
          ),
        ),
      }),
    ),
    v.description('A customer request to accept the offer made by the merchant.'),
  ),
  v.metadata({ ref: 'accept_offer' }),
)

export type AcceptOffer = v.InferOutput<typeof AcceptOfferSchema>

export const AcknowledgementTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ITEM_RECEIVED',
      'ITEM_NOT_RECEIVED',
      'DAMAGED',
      'EMPTY_PACKAGE_OR_DIFFERENT',
      'MISSING_ITEMS',
    ]),
    v.description(
      'The type of acknowledgement allowed for the merchant after the customer has returned the item. The merchant can update whether the item was received and is as expected or if the item was not received.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'acknowledgement_type' }),
)

export type AcknowledgementType = v.InferOutput<typeof AcknowledgementTypeSchema>

export const AcknowledgementTypeListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AcknowledgementTypeSchema), v.minLength(1), v.maxLength(10)),
    v.description('The types of response when the merchant acknowledges a returned item.'),
  ),
  v.metadata({ ref: 'acknowledgement_type_list' }),
)

export type AcknowledgementTypeList = v.InferOutput<typeof AcknowledgementTypeListSchema>

export const AcknowledgeReturnItemResponseOptionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ acknowledgement_types: AcknowledgementTypeListSchema })),
    v.description(
      'The allowed response options when the seller acknowledges that the buyer has returned an item for the dispute.',
    ),
  ),
  v.metadata({ ref: 'acknowledge_return_item_response_options' }),
)

export type AcknowledgeReturnItemResponseOptions = v.InferOutput<
  typeof AcknowledgeReturnItemResponseOptionsSchema
>

export const ActionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.picklist([
            'ACKNOWLEDGE_RETURN_ITEM',
            'ACCEPT_CLAIM',
            'PROVIDE_EVIDENCE',
            'APPEAL',
            'CANCEL',
            'CHANGE_REASON',
            'ESCALATE',
          ]),
          v.description('The action for which the evidence was requested or submitted.'),
        ),
        response_option: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The response option for the corresponding action. Possible values:<ul><li><a href="/docs/api/customer-disputes/v1/#definition-acknowledgement_type">Acknowledgement Types</a></li><li><a href="/docs/api/customer-disputes/v1/#definition-response-accept_claim_type">Accept Claim types</a></li></ul>.',
          ),
        ),
        mandatory: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the evidence is mandatory for the corresponding action and response option.',
          ),
        ),
      }),
    ),
    v.description(
      'The extended properties for a evidence. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory.',
    ),
  ),
  v.metadata({ ref: 'action_info' }),
)

export type ActionInfo = v.InferOutput<typeof ActionInfoSchema>

export const AddressDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        street_number: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street number.'),
        ),
        street_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street name. Just `Drury` in `Drury Lane`.'),
        ),
        street_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street type. For example, avenue, boulevard, road, or expressway.'),
        ),
        delivery_service: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The delivery service. Post office box, bag number, or post office name.'),
        ),
        building_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
          ),
        ),
        sub_building: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
          ),
        ),
      }),
    ),
    v.description(
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
    ),
  ),
  v.metadata({ ref: 'address_details' }),
)

export type AddressDetails = v.InferOutput<typeof AddressDetailsSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressPortableSchema = v.pipe(
  v.pipe(
    v.object({
      address_line_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
          ),
        ),
      ),
      address_line_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('The second line of the address. For example, suite or apartment number.'),
        ),
      ),
      address_line_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
          ),
        ),
      ),
      admin_area_4: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
          ),
        ),
      ),
      admin_area_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
          ),
        ),
      ),
      admin_area_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(120)),
          v.description('A city, town, or village. Smaller than `admin_area_level_1`.'),
        ),
      ),
      admin_area_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
          ),
        ),
      ),
      postal_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(60)),
          v.description(
            'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        ),
      ),
      country_code: CountryCodeSchema,
      address_details: v.optional(AddressDetailsSchema),
    }),
    v.description(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  ),
  v.metadata({ ref: 'address_portable' }),
)

export type AddressPortable = v.InferOutput<typeof AddressPortableSchema>

export const AdjudicateSchema = v.pipe(
  v.pipe(
    v.object({
      adjudication_outcome: v.pipe(
        v.picklist(['BUYER_FAVOR', 'SELLER_FAVOR']),
        v.description('The outcome of the adjudication.'),
      ),
    }),
    v.description("A request to settle a dispute in either the customer's or merchant's favor."),
  ),
  v.metadata({ ref: 'adjudicate' }),
)

export type Adjudicate = v.InferOutput<typeof AdjudicateSchema>

export const AdjudicationTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['DENY_BUYER', 'PAYOUT_TO_BUYER', 'PAYOUT_TO_SELLER', 'RECOVER_FROM_SELLER']),
    v.description('The type of adjudication.'),
  ),
  v.metadata({ ref: 'adjudication_type' }),
)

export type AdjudicationType = v.InferOutput<typeof AdjudicationTypeSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    v.description(
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'date_time' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AdjudicationReasonSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The reason for the adjudication type.'),
  ),
  v.metadata({ ref: 'adjudication_reason' }),
)

export type AdjudicationReason = v.InferOutput<typeof AdjudicationReasonSchema>

export const DisputeLifecycleStageSchema = v.pipe(
  v.pipe(
    v.picklist(['INQUIRY', 'CHARGEBACK', 'PRE_ARBITRATION', 'ARBITRATION']),
    v.description('The stage in the dispute lifecycle.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'dispute_lifecycle_stage' }),
)

export type DisputeLifecycleStage = v.InferOutput<typeof DisputeLifecycleStageSchema>

export const AdjudicationSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(AdjudicationTypeSchema, v.description('The type of adjudication.')),
      adjudication_time: v.pipe(
        DateTimeSchema,
        v.description(
          'The date and time when the adjudication was done, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
      ),
      reason: v.optional(
        v.pipe(AdjudicationReasonSchema, v.description('The reason for the adjudication type.')),
      ),
      dispute_life_cycle_stage: v.optional(
        v.pipe(
          DisputeLifecycleStageSchema,
          v.description('The dispute life cycle stage during the adjudication.'),
        ),
      ),
    }),
    v.description('The Adjudication details for the dispute.'),
  ),
  v.metadata({ ref: 'adjudication' }),
)

export type Adjudication = v.InferOutput<typeof AdjudicationSchema>

export const AdjudicationListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AdjudicationSchema), v.minLength(1), v.maxLength(10)),
    v.description('The Teammate Adjudication details for the dispute.'),
  ),
  v.metadata({ ref: 'adjudication_list' }),
)

export type AdjudicationList = v.InferOutput<typeof AdjudicationListSchema>

export const AgreedRefundDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        merchant_agreed_refund: v.pipe(
          v.boolean(),
          v.description('Indicates whether merchant has agreed to refund the buyer or not.'),
        ),
        merchant_agreed_refund_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time proposed by merchant to provide the refund, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      }),
    ),
    v.description('Details of Agreed Refund between customer and merchant.'),
  ),
  v.metadata({ ref: 'agreed_refund_details' }),
)

export type AgreedRefundDetails = v.InferOutput<typeof AgreedRefundDetailsSchema>

export const OfferTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'REFUND',
      'REFUND_WITH_RETURN',
      'REFUND_WITH_REPLACEMENT',
      'REPLACEMENT_WITHOUT_REFUND',
    ]),
    v.description('The merchant-proposed offer type for the dispute.'),
  ),
  v.metadata({ ref: 'offer_type' }),
)

export type OfferType = v.InferOutput<typeof OfferTypeSchema>

export const OfferTypeListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(OfferTypeSchema), v.minLength(1), v.maxLength(10)),
    v.description('The types of offer the merchant can offer the customer.'),
  ),
  v.metadata({ ref: 'offer_type_list' }),
)

export type OfferTypeList = v.InferOutput<typeof OfferTypeListSchema>

export const MakeOfferResponseOptionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ offer_types: OfferTypeListSchema })),
    v.description('The allowed response options when the merchant makes offer to the customer.'),
  ),
  v.metadata({ ref: 'make_offer_response_options' }),
)

export type MakeOfferResponseOptions = v.InferOutput<typeof MakeOfferResponseOptionsSchema>

export const AllowedResponseOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acknowledge_return_item: AcknowledgeReturnItemResponseOptionsSchema,
        accept_claim: AcceptClaimResponseOptionsSchema,
        make_offer: MakeOfferResponseOptionsSchema,
      }),
    ),
    v.description('The allowed response options for the buyer/seller update actions.'),
  ),
  v.metadata({ ref: 'allowed_response_options' }),
)

export type AllowedResponseOptions = v.InferOutput<typeof AllowedResponseOptionsSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
    ),
  ),
  v.metadata({ ref: 'currency_code' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: CurrencyCodeSchema,
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/), v.maxCodePoints(32)),
        v.description(
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
        ),
      ),
    }),
    v.description(
      'The currency and amount for a financial transaction, such as a balance or payment due.',
    ),
  ),
  v.metadata({ ref: 'money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const CryptocurrencySymbolSchema = v.pipe(
  v.pipe(
    v.picklist(['BTC', 'ETH', 'BCH', 'LTC', 'PYUSD', 'LINK', 'SOL', 'MATIC']),
    v.description(
      'The cryptocurrency symbol or code ticker options. Assigned by liquidity providers and exchanges.',
    ),
  ),
  v.metadata({ ref: 'cryptocurrency_symbol' }),
)

export type CryptocurrencySymbol = v.InferOutput<typeof CryptocurrencySymbolSchema>

export const CryptocurrencyQuantitySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
      v.minCodePoints(1),
      v.maxCodePoints(40),
    ),
    v.description(
      'The quantity of a cryptocurrency asset. This is a decimal number with a scale defined for each cryptocurrency by its founders. For example, Bitcoin (BTC) has 8 as its scale, Ethereum (ETH) has 18 as its scale. The PayPal Cryptocurrency platform handles the scale to 8 digits for Bitcoin. including its forks or offshoots, as well as Ethereum.',
    ),
  ),
  v.metadata({ ref: 'cryptocurrency_quantity' }),
)

export type CryptocurrencyQuantity = v.InferOutput<typeof CryptocurrencyQuantitySchema>

export const CryptocurrencySubunitsQuantitySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^-?[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(81)),
    v.description(
      "The quantity of a cryptocurrency asset in the currency's sub units.<br/>Amount is an integer in a string format.<br/>Floating point should be avoided to avoid precision errors. For example: <li>Bitcoin(BTC) has 8 decimals,</li> so 1 BTC will be represented as 100000000 (1 followed by 8 zeroes). <li>Ethereum(ETH) has 18 decimals,</li> so 1 ETH will be represented as 1000000000000000000 (1 followed by 18 zeroes).",
    ),
  ),
  v.metadata({ ref: 'cryptocurrency_subunits_quantity' }),
)

export type CryptocurrencySubunitsQuantity = v.InferOutput<
  typeof CryptocurrencySubunitsQuantitySchema
>

export const CryptocurrencyDecimalsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40)),
    v.description(
      "The number of decimal digits supported by this cryptocurrency. For example, for Bitcoin this value is 8 because there are 10^8 satoshis in one Bitcoin and for Ethereum it's 18 since there are 10^18 wei in one Ether.",
    ),
  ),
  v.metadata({ ref: 'cryptocurrency_decimals' }),
)

export type CryptocurrencyDecimals = v.InferOutput<typeof CryptocurrencyDecimalsSchema>

export const CryptocurrencySchema = v.pipe(
  v.pipe(
    v.object({
      asset_symbol: CryptocurrencySymbolSchema,
      quantity: CryptocurrencyQuantitySchema,
      quantity_in_subunits: v.optional(CryptocurrencySubunitsQuantitySchema),
      decimals: v.optional(CryptocurrencyDecimalsSchema),
    }),
    v.description(
      'The details needed to represent a specific cryptocurrency balance, such as its symbol and quantity.',
    ),
  ),
  v.metadata({ ref: 'cryptocurrency' }),
)

export type Cryptocurrency = v.InferOutput<typeof CryptocurrencySchema>

export const BuyerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^~!@#$%^*()_{}:|\t\n\/]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          v.description("The customer's name."),
        ),
      }),
    ),
    v.description(
      "The details for the customer who funds the payment. For example, the customer's first name, last name, and email address.",
    ),
  ),
  v.metadata({ ref: 'buyer' }),
)

export type Buyer = v.InferOutput<typeof BuyerSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email_address' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const SellerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          EmailAddressSchema,
          v.description("The email address for the merchant's PayPal account."),
        ),
        merchant_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The PayPal account ID for the merchant.'),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^~!@#$%^*()_{}:|\t\n\/]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          v.description('The name of the merchant.'),
        ),
      }),
    ),
    v.description(
      'The details for the merchant who receives the funds and fulfills the order. For example, merchant ID, and contact email address.',
    ),
  ),
  v.metadata({ ref: 'seller' }),
)

export type Seller = v.InferOutput<typeof SellerSchema>

export const DisputeReasonSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The reason for the item-level dispute. For information about the required information for each dispute reason and associated evidence type, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
    ),
  ),
  v.metadata({ ref: 'dispute_reason' }),
)

export type DisputeReason = v.InferOutput<typeof DisputeReasonSchema>

export const ItemTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['PRODUCT', 'SERVICE', 'BOOKING', 'DIGITAL_DOWNLOAD']),
    v.description('The type of the item which has the issue.'),
  ),
  v.metadata({ ref: 'item_type' }),
)

export type ItemType = v.InferOutput<typeof ItemTypeSchema>

export const ItemProductDetailsSchema = v.pipe(v.any(), v.metadata({ ref: 'item_product_details' }))

export type ItemProductDetails = v.InferOutput<typeof ItemProductDetailsSchema>

export const ItemServiceDetailsSchema = v.pipe(v.any(), v.metadata({ ref: 'item_service_details' }))

export type ItemServiceDetails = v.InferOutput<typeof ItemServiceDetailsSchema>

export const ItemBookingDetailsSchema = v.pipe(v.any(), v.metadata({ ref: 'item_booking_details' }))

export type ItemBookingDetails = v.InferOutput<typeof ItemBookingDetailsSchema>

export const ItemDigitalDownloadDetailsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'item_digital_download_details' }),
)

export type ItemDigitalDownloadDetails = v.InferOutput<typeof ItemDigitalDownloadDetailsSchema>

export const ItemCancellationDetailsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'item_cancellation_details' }),
)

export type ItemCancellationDetails = v.InferOutput<typeof ItemCancellationDetailsSchema>

export const ItemAgreedRefundDetailsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'item_agreed_refund_details' }),
)

export type ItemAgreedRefundDetails = v.InferOutput<typeof ItemAgreedRefundDetailsSchema>

export const ItemInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
          ),
        ),
        item_name: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The item name.'),
        ),
        item_description: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The item description.'),
        ),
        item_quantity: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,9}$/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description('The count of the item in the dispute. Must be a whole number.'),
        ),
        partner_transaction_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The ID of the transaction in the partner system. The partner transaction ID is returned at an item level because the partner might show different transactions for different items in the cart.',
          ),
        ),
        reason: DisputeReasonSchema,
        dispute_amount: v.pipe(
          MoneySchema,
          v.description('The amount of the item in the dispute.'),
          v.metadata({ readOnly: true }),
        ),
        notes: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('Any notes provided with the item.'),
        ),
        item_type: ItemTypeSchema,
        product_details: ItemProductDetailsSchema,
        service_details: ItemServiceDetailsSchema,
        booking_details: ItemBookingDetailsSchema,
        digital_download_details: ItemDigitalDownloadDetailsSchema,
        cancellation_details: ItemCancellationDetailsSchema,
        agreed_refund_details: ItemAgreedRefundDetailsSchema,
      }),
    ),
    v.description('The information for a purchased item in a disputed transaction.'),
  ),
  v.metadata({ ref: 'item_info' }),
)

export type ItemInfo = v.InferOutput<typeof ItemInfoSchema>

export const ItemInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ItemInfoSchema), v.minLength(1), v.maxLength(100)),
    v.description('An array of items that were purchased as part of the transaction.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'item_info_list' }),
)

export type ItemInfoList = v.InferOutput<typeof ItemInfoListSchema>

export const PaymentProcessorSchema = v.pipe(v.any(), v.metadata({ ref: 'payment_processor' }))

export type PaymentProcessor = v.InferOutput<typeof PaymentProcessorSchema>

export const TransactionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_transaction_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID, as seen by the customer, for this transaction.'),
        ),
        seller_transaction_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID, as seen by the merchant, for this transaction.'),
        ),
        reference_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID, as seen by the partner, for this transaction.'),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the transaction was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
        ),
        transaction_status: v.pipe(
          v.picklist([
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
          ]),
          v.description('The transaction status.'),
        ),
        gross_amount: v.pipe(MoneySchema, v.description('The gross amount of the transaction.')),
        gross_asset: v.pipe(
          CryptocurrencySchema,
          v.description('The gross asset of the transaction.'),
        ),
        invoice_number: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9:\-|]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description('The ID of the invoice for the payment.'),
        ),
        custom: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('A free-text field that is entered by the merchant during checkout.'),
        ),
        buyer: BuyerSchema,
        seller: SellerSchema,
        items: ItemInfoListSchema,
        payment_processor: PaymentProcessorSchema,
      }),
    ),
    v.description('The information about the disputed transaction.'),
  ),
  v.metadata({ ref: 'transaction_info' }),
)

export type TransactionInfo = v.InferOutput<typeof TransactionInfoSchema>

export const DuplicateTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        received_duplicate: v.pipe(
          v.boolean(),
          v.description('If `true`, indicates that a duplicate transaction was received.'),
        ),
        original_transaction: v.pipe(
          TransactionInfoSchema,
          v.description(
            'The transaction details for the original transaction, when the dispute reason is `DUPLICATE_TRANSACTION`. Currently, contains only the date and amount.',
          ),
        ),
      }),
    ),
    v.description('The duplicate transaction details.'),
  ),
  v.metadata({ ref: 'duplicate_transaction' }),
)

export type DuplicateTransaction = v.InferOutput<typeof DuplicateTransactionSchema>

export const IncorrectTransactionAmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correct_transaction_amount: MoneySchema,
        correct_transaction_asset: v.pipe(
          CryptocurrencySchema,
          v.description('The correct asset quantity of the transaction.'),
        ),
        correct_transaction_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the customer created the transaction, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      }),
    ),
    v.description('The incorrect transaction amount details.'),
  ),
  v.metadata({ ref: 'incorrect_transaction_amount' }),
)

export type IncorrectTransactionAmount = v.InferOutput<typeof IncorrectTransactionAmountSchema>

export const PaymentByOtherMeansSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charge_different_from_original: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, indicates that a charge was made that is different from the original charge.',
          ),
        ),
        received_duplicate: v.pipe(
          v.boolean(),
          v.description('If `true`, indicates that a duplicate transaction was received.'),
        ),
        payment_method: v.pipe(
          v.picklist([
            'CASH',
            'CREDIT_CARD',
            'CHECK',
            'PAYPAL',
            'DEBIT_CARD',
            'GIFT_CARD',
            'BANK_TRANSFER',
          ]),
          v.description('The payment method.'),
        ),
        payment_instrument_suffix: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description(
            'Last 2-4 characters of the payment instrument. For payment_method CHECK, payment_instrument_suffix entered must be of minimum length 2-4 characters. For payment_method CREDIT_CARD, DEBIT_CARD, GIFT_CARD, BANK_TRANSFER, payment_instrument_suffix entered must be of length 4.',
          ),
        ),
      }),
    ),
    v.description('The payment by other means details.'),
  ),
  v.metadata({ ref: 'payment_by_other_means' }),
)

export type PaymentByOtherMeans = v.InferOutput<typeof PaymentByOtherMeansSchema>

export const CancellationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cancellation_date: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time of the cancellation, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        cancellation_number: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The cancellation number.'),
        ),
        cancelled: v.pipe(
          v.boolean(),
          v.description('Indicates whether the dispute was canceled.'),
        ),
        cancellation_mode: v.pipe(
          v.picklist([
            'CANCELLED_PAYPAL_BILLING_AGREEMENT',
            'WEBSITE',
            'PHONE',
            'EMAIL',
            'WRITTEN',
            'IN_PERSON',
          ]),
          v.description('Indicates the mode used for order cancellation.'),
        ),
      }),
    ),
    v.description('The cancellation details.'),
  ),
  v.metadata({ ref: 'cancellation_details' }),
)

export type CancellationDetails = v.InferOutput<typeof CancellationDetailsSchema>

export const SubReasonsSchema = v.pipe(
  v.pipe(
    v.picklist(['DAMAGED', 'DIFFERENT', 'MISSING_PARTS', 'OTHER']),
    v.description('The sub-reason for the product issue.'),
  ),
  v.metadata({ ref: 'sub_reasons' }),
)

export type SubReasons = v.InferOutput<typeof SubReasonsSchema>

export const SubReasonsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SubReasonsSchema), v.minLength(1), v.maxLength(10)),
    v.description('An array of sub-reasons for the product issue.'),
  ),
  v.metadata({ ref: 'sub_reasons_list' }),
)

export type SubReasonsList = v.InferOutput<typeof SubReasonsListSchema>

export const ReturnDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        return_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the product was returned, [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        mode: v.pipe(
          v.picklist(['SHIPPED', 'IN_PERSON']),
          v.description('The method that the customer used to return the product.'),
        ),
        receipt: v.pipe(
          v.boolean(),
          v.description('Indicates whether customer has the return receipt.'),
        ),
        return_confirmation_number: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9:\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The confirmation number for the item return.'),
        ),
        returned: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, indicates that the item was returned but the seller refused to accept the return and if `false`, indicates the item was not attempted to return.',
          ),
        ),
      }),
    ),
    v.description('The return details for the product.'),
  ),
  v.metadata({ ref: 'return_details' }),
)

export type ReturnDetails = v.InferOutput<typeof ReturnDetailsSchema>

export const ProductDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The product description.'),
        ),
        product_received: v.pipe(
          v.picklist(['YES', 'NO', 'RETURNED']),
          v.description('Indicates whether the product was, or was not, received or returned.'),
        ),
        product_received_time: v.pipe(
          DateTimeSchema,
          v.description('The date and time when product was delivered.'),
        ),
        expected_delivery_date: v.pipe(
          DateTimeSchema,
          v.description('The expected delivery date and time of the product.'),
        ),
        sub_reasons: SubReasonsListSchema,
        purchase_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The URL where the customer purchased the product.'),
        ),
        return_details: ReturnDetailsSchema,
      }),
    ),
    v.description('The product information.'),
  ),
  v.metadata({ ref: 'product_details' }),
)

export type ProductDetails = v.InferOutput<typeof ProductDetailsSchema>

export const DefinitionsSubReasonsSchema = v.pipe(
  v.pipe(
    v.picklist(['DAMAGED', 'DIFFERENT', 'INCOMPLETE', 'OTHER']),
    v.description('The sub-reason for the service issue.'),
  ),
  v.metadata({ ref: 'definitions-sub_reasons' }),
)

export type DefinitionsSubReasons = v.InferOutput<typeof DefinitionsSubReasonsSchema>

export const DefinitionsSubReasonsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DefinitionsSubReasonsSchema), v.minLength(1), v.maxLength(10)),
    v.description('An array of sub-reasons for the service issue.'),
  ),
  v.metadata({ ref: 'definitions-sub_reasons_list' }),
)

export type DefinitionsSubReasonsList = v.InferOutput<typeof DefinitionsSubReasonsListSchema>

export const ServiceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The service description.'),
        ),
        service_started: v.pipe(
          v.picklist(['YES', 'NO', 'CANCELLED']),
          v.description('Indicates whether the service was started or cancelled.'),
        ),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The customer specified note about the service usage.'),
        ),
        sub_reasons: DefinitionsSubReasonsListSchema,
        purchase_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The URL of the merchant or marketplace site where the customer purchased the service.',
          ),
        ),
      }),
    ),
    v.description('The service details.'),
  ),
  v.metadata({ ref: 'service_details' }),
)

export type ServiceDetails = v.InferOutput<typeof ServiceDetailsSchema>

export const CreditNotProcessedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issue_type: v.pipe(v.picklist(['PRODUCT', 'SERVICE']), v.description('The issue type.')),
        expected_refund: MoneySchema,
        cancellation_details: CancellationDetailsSchema,
        product_details: ProductDetailsSchema,
        service_details: ServiceDetailsSchema,
        agreed_refund_details: AgreedRefundDetailsSchema,
      }),
    ),
    v.description('The credit not processed details.'),
  ),
  v.metadata({ ref: 'credit_not_processed' }),
)

export type CreditNotProcessed = v.InferOutput<typeof CreditNotProcessedSchema>

export const CanceledRecurringBillingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ expected_refund: MoneySchema, cancellation_details: CancellationDetailsSchema }),
    ),
    v.description('The recurring billing canceled details.'),
  ),
  v.metadata({ ref: 'canceled_recurring_billing' }),
)

export type CanceledRecurringBilling = v.InferOutput<typeof CanceledRecurringBillingSchema>

export const BillingDisputesPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duplicate_transaction: DuplicateTransactionSchema,
        incorrect_transaction_amount: IncorrectTransactionAmountSchema,
        payment_by_other_means: PaymentByOtherMeansSchema,
        credit_not_processed: CreditNotProcessedSchema,
        canceled_recurring_billing: CanceledRecurringBillingSchema,
      }),
    ),
    v.description('The billing issue details.'),
  ),
  v.metadata({ ref: 'billing_disputes_properties' }),
)

export type BillingDisputesProperties = v.InferOutput<typeof BillingDisputesPropertiesSchema>

export const BuyerEscalationReasonSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'buyer_escalation_reason' }),
)

export type BuyerEscalationReason = v.InferOutput<typeof BuyerEscalationReasonSchema>

export const CommunicationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          EmailAddressSchema,
          v.description(
            'The email address that is provided by the merchant where the customer can share the evidences.',
          ),
        ),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'The merchant provided notes that are visible to both the customer and PayPal.',
          ),
        ),
        time_posted: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the contact details were posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The contact details that a merchant provides to the customer to use to share their evidence documents.',
    ),
  ),
  v.metadata({ ref: 'communication_details' }),
)

export type CommunicationDetails = v.InferOutput<typeof CommunicationDetailsSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-_,\s]+[.]{1}[A-Za-z]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          v.description('The document name.'),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The downloadable URL for the document for which the client has access.<br/><br/><blockquote><strong>Note:</strong> Document download may require some configuration setup and available as a limited release at this time. For more information, reach out to your PayPal account manager.</blockquote>.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An uploaded document as a binary object that supports a dispute.'),
  ),
  v.metadata({ ref: 'document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DefinitionsDocumentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DocumentSchema), v.minLength(1), v.maxLength(100)),
    v.description('An array of evidence documents.'),
  ),
  v.metadata({ ref: 'definitions-document_list' }),
)

export type DefinitionsDocumentList = v.InferOutput<typeof DefinitionsDocumentListSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.string(),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.string(),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const DefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(10)),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links/).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'definitions-link_description_list' }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const DenyOfferSchema = v.pipe(
  v.pipe(
    v.object({
      note: v.pipe(
        v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
        ),
      ),
    }),
    v.description('A customer request to deny the offer made by the merchant.'),
  ),
  v.metadata({ ref: 'deny_offer' }),
)

export type DenyOffer = v.InferOutput<typeof DenyOfferSchema>

export const TransactionInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TransactionInfoSchema), v.minLength(1), v.maxLength(1000)),
    v.description('An array of transactions for which disputes were created.'),
  ),
  v.metadata({ ref: 'transaction_info_list' }),
)

export type TransactionInfoList = v.InferOutput<typeof TransactionInfoListSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'OPEN',
      'WAITING_FOR_BUYER_RESPONSE',
      'WAITING_FOR_SELLER_RESPONSE',
      'UNDER_REVIEW',
      'RESOLVED',
      'OTHER',
    ]),
    v.description(
      'The overall status of the dispute, constant for all the parties involved at anytime during the dispute lifecycle.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const FeePolicySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
    ),
  ),
  v.metadata({ ref: 'fee_policy' }),
)

export type FeePolicy = v.InferOutput<typeof FeePolicySchema>

export const DisputeOutcomeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outcome_code: v.pipe(
          v.picklist([
            'RESOLVED_BUYER_FAVOUR',
            'RESOLVED_SELLER_FAVOUR',
            'RESOLVED_WITH_PAYOUT',
            'CANCELED_BY_BUYER',
            'ACCEPTED',
            'DENIED',
            'NONE',
          ]),
          v.description('The outcome of a resolved dispute.'),
        ),
        outcome_reason: v.pipe(
          AdjudicationReasonSchema,
          v.description('The justification for the adjudication outcome.'),
        ),
        amount_refunded: v.pipe(
          MoneySchema,
          v.description('The amount that either the merchant or PayPal refunds the customer.'),
        ),
        asset_refunded: v.pipe(
          CryptocurrencySchema,
          v.description('The asset that either the merchant or PayPal refunds the customer.'),
        ),
      }),
    ),
    v.description('The outcome of a dispute.'),
  ),
  v.metadata({ ref: 'dispute_outcome' }),
)

export type DisputeOutcome = v.InferOutput<typeof DisputeOutcomeSchema>

export const MoneyMovementReasonSchema = v.pipe(
  v.pipe(
    v.picklist(['DISPUTE_SETTLEMENT_FEE', 'DISPUTE_SETTLEMENT', 'DISPUTE_FEE', 'CHARGEBACK_FEE']),
    v.description('The reason for the money movement.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'money_movement_reason' }),
)

export type MoneyMovementReason = v.InferOutput<typeof MoneyMovementReasonSchema>

export const MoneyMovementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affected_party: v.pipe(
          v.picklist(['SELLER', 'BUYER', 'PAYMENT_PROCESSOR']),
          v.description('The affected party in the money movement.'),
        ),
        amount: v.pipe(
          MoneySchema,
          v.description('The amount transferred as part of the money movement.'),
        ),
        asset: v.pipe(
          CryptocurrencySchema,
          v.description('The asset transferred as part of the money movement.'),
        ),
        initiated_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        type: v.pipe(
          v.picklist(['DEBIT', 'CREDIT']),
          v.description('The type of the money movement.'),
        ),
        reason: v.pipe(
          MoneyMovementReasonSchema,
          v.description('The reason for the money movement.'),
        ),
      }),
    ),
    v.description('The Money movement details with party.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'money_movement' }),
)

export type MoneyMovement = v.InferOutput<typeof MoneyMovementSchema>

export const MoneyMovementListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(MoneyMovementSchema), v.minLength(1), v.maxLength(50)),
    v.description('DEPRECATED The Money movement details for the dispute.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'money_movement_list' }),
)

export type MoneyMovementList = v.InferOutput<typeof MoneyMovementListSchema>

export const FundMovementReasonSchema = v.pipe(
  v.pipe(
    v.picklist(['REVERSED_TRANSACTION_FEE', 'DISPUTE_SETTLEMENT', 'DISPUTE_FEE', 'CHARGEBACK_FEE']),
    v.description('The reason for the fund movement.'),
  ),
  v.metadata({ ref: 'fund_movement_reason' }),
)

export type FundMovementReason = v.InferOutput<typeof FundMovementReasonSchema>

export const FundMovementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        party: v.pipe(
          v.picklist(['SELLER', 'BUYER', 'PAYMENT_PROCESSOR']),
          v.description('The affected party in the money movement.'),
        ),
        amount: v.pipe(
          MoneySchema,
          v.description('The amount transferred as part of the money movement.'),
        ),
        asset: v.pipe(
          CryptocurrencySchema,
          v.description('The asset transferred as part of the money movement.'),
        ),
        initiated_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the money movement was initiated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        type: v.pipe(
          v.picklist(['DEBIT', 'CREDIT']),
          v.description('The type of the money movement.'),
        ),
        reason: v.pipe(
          FundMovementReasonSchema,
          v.description('The reason for the fund movement.'),
        ),
      }),
    ),
    v.description(
      'This section contains the details about the fund movement of the parties ,time , direction and the reason for it.',
    ),
  ),
  v.metadata({ ref: 'fund_movement' }),
)

export type FundMovement = v.InferOutput<typeof FundMovementSchema>

export const FundMovementListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FundMovementSchema), v.minLength(1), v.maxLength(50)),
    v.description('The movements of fund due to the dispute.'),
  ),
  v.metadata({ ref: 'fund_movement_list' }),
)

export type FundMovementList = v.InferOutput<typeof FundMovementListSchema>

export const DisputeChannelSchema = v.pipe(
  v.pipe(
    v.picklist(['INTERNAL', 'EXTERNAL', 'ALERT']),
    v.description('The channel where the customer created the dispute.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'dispute_channel' }),
)

export type DisputeChannel = v.InferOutput<typeof DisputeChannelSchema>

export const DocumentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DocumentSchema), v.minLength(1), v.maxLength(10)),
    v.description(
      'An array of metadata for the documents which contains any additional info about the message posted.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'document_list' }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        posted_by: v.pipe(
          v.picklist(['BUYER', 'SELLER', 'ARBITER']),
          v.description(
            'Indicates whether the customer, merchant, or dispute arbiter posted the message.',
          ),
          v.metadata({ readOnly: true }),
        ),
        time_posted: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the message was posted, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        content: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(0), v.maxCodePoints(2000)),
          v.description('The message text.'),
        ),
        documents: DocumentListSchema,
      }),
    ),
    v.description('A customer- or merchant-posted message for the dispute.'),
  ),
  v.metadata({ ref: 'message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(MessageSchema), v.minLength(1), v.maxLength(1000)),
    v.description('An array of customer- or merchant-posted messages for the dispute.'),
  ),
  v.metadata({ ref: 'message_list' }),
)

export type MessageList = v.InferOutput<typeof MessageListSchema>

export const MerchantContactedOutcomeSchema = v.pipe(
  v.pipe(
    v.picklist(['NO_RESPONSE', 'FIXED', 'NOT_FIXED']),
    v.description('The outcome when the customer has contacted the merchant.'),
  ),
  v.metadata({ ref: 'merchant_contacted_outcome' }),
)

export type MerchantContactedOutcome = v.InferOutput<typeof MerchantContactedOutcomeSchema>

export const MerchantContactedModeSchema = v.pipe(
  v.pipe(
    v.picklist(['WEBSITE', 'PHONE', 'EMAIL', 'WRITTEN', 'IN_PERSON']),
    v.description('The method used to contact the merchant.'),
  ),
  v.metadata({ ref: 'merchant_contacted_mode' }),
)

export type MerchantContactedMode = v.InferOutput<typeof MerchantContactedModeSchema>

export const MerchandizeDisputePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issue_type: v.pipe(v.picklist(['PRODUCT', 'SERVICE']), v.description('The issue type.')),
        product_details: ProductDetailsSchema,
        service_details: ServiceDetailsSchema,
        cancellation_details: CancellationDetailsSchema,
        return_shipping_address: v.pipe(
          AddressPortableSchema,
          v.description(
            'The return address for the item. Required when the customer must return an item to the merchant for the <a href="/docs/integration/direct/customer-disputes/integration-guide/#merchandise_or_service_not_as_described"><code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code></a> dispute reason.',
          ),
        ),
      }),
    ),
    v.description('The customer-provided merchandise issue details for the dispute.'),
  ),
  v.metadata({ ref: 'merchandize_dispute_properties' }),
)

export type MerchandizeDisputeProperties = v.InferOutput<typeof MerchandizeDisputePropertiesSchema>

export const DisputeSourceSchema = v.pipe(
  v.pipe(
    v.picklist(['EMAIL', 'WEB', 'CHAT', 'IVR', 'PHONE', 'MOBILE_APP', 'MOBILE_WEB', 'API']),
    v.description('The dispute source through which customer initiated the dispute.'),
  ),
  v.metadata({ ref: 'dispute_source' }),
)

export type DisputeSource = v.InferOutput<typeof DisputeSourceSchema>

export const ExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        merchant_contacted: v.pipe(
          v.boolean(),
          v.description('Indicates that the merchant was contacted.'),
        ),
        merchant_contacted_outcome: MerchantContactedOutcomeSchema,
        merchant_contacted_time: v.pipe(
          DateTimeSchema,
          v.description('The date and time when merchant was contacted.'),
        ),
        merchant_contacted_mode: v.pipe(
          MerchantContactedModeSchema,
          v.description('The method used to contact the merchant.'),
        ),
        buyer_contacted_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the buyer contacted the partner to file a dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
        ),
        buyer_contacted_channel: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The channel through which the buyer contacted the partner to file a dispute. Partners that allow buyers to create dispute from multiple channels can use this field to help identify which channel was used for each individual dispute.',
          ),
        ),
        billing_dispute_properties: BillingDisputesPropertiesSchema,
        merchandize_dispute_properties: MerchandizeDisputePropertiesSchema,
        reported_source: DisputeSourceSchema,
      }),
    ),
    v.description(
      'The extended properties for the dispute. Includes additional information for a dispute category, such as billing disputes, the original transaction ID, and the correct amount.',
    ),
  ),
  v.metadata({ ref: 'extensions' }),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const TrackingInfoSchema = v.pipe(
  v.pipe(
    v.object({
      carrier_name: v.pipe(
        v.picklist([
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
        ]),
        v.description('The name of the shipment carrier for the transaction for this dispute.'),
      ),
      carrier_name_other: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'The name of carrier in free-form text for unavailable carriers. This field is mandatory when <code>carrier_name</code> is <code>OTHER</code>.',
          ),
        ),
      ),
      tracking_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The URL to track the dispute-related transaction shipment.'),
        ),
      ),
      tracking_number: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The number to track the dispute-related transaction shipment.'),
      ),
    }),
    v.description('The tracking information.'),
  ),
  v.metadata({ ref: 'tracking_info' }),
)

export type TrackingInfo = v.InferOutput<typeof TrackingInfoSchema>

export const TrackingInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TrackingInfoSchema), v.minLength(1), v.maxLength(10)),
    v.description(
      'An array of relevant tracking information for the transaction involved in this dispute.',
    ),
  ),
  v.metadata({ ref: 'tracking_info_list' }),
)

export type TrackingInfoList = v.InferOutput<typeof TrackingInfoListSchema>

export const RefundIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('The ID of the refunded transaction.'),
  ),
  v.metadata({ ref: 'refund_ids' }),
)

export type RefundIds = v.InferOutput<typeof RefundIdsSchema>

export const RefundIdsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(RefundIdsSchema), v.minLength(1), v.maxLength(100)),
    v.description('An array of refund IDs for the transaction involved in this dispute.'),
  ),
  v.metadata({ ref: 'refund_ids_list' }),
)

export type RefundIdsList = v.InferOutput<typeof RefundIdsListSchema>

export const EvidenceInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tracking_info: TrackingInfoListSchema, refund_ids: RefundIdsListSchema })),
    v.description('The evidence-related information.'),
  ),
  v.metadata({ ref: 'evidence_info' }),
)

export type EvidenceInfo = v.InferOutput<typeof EvidenceInfoSchema>

export const EvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidence_type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The evidence type.'),
        ),
        evidence_info: EvidenceInfoSchema,
        documents: DefinitionsDocumentListSchema,
        notes: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('Any evidence-related notes.'),
        ),
        source: v.pipe(
          v.picklist([
            'REQUESTED_FROM_BUYER',
            'REQUESTED_FROM_SELLER',
            'SUBMITTED_BY_BUYER',
            'SUBMITTED_BY_SELLER',
            'SUBMITTED_BY_PARTNER',
          ]),
          v.description('The source of the evidence.'),
          v.metadata({ readOnly: true }),
        ),
        date: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the evidence was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        item_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The item ID. If the merchant provides multiple pieces of evidence and the transaction has multiple item IDs, the merchant can use this value to associate a piece of evidence with an item ID.',
          ),
        ),
        item_type: v.pipe(
          ItemTypeSchema,
          v.description('The item type for which the evidence is requested or submitted.'),
          v.metadata({ readOnly: true }),
        ),
        action_info: v.pipe(
          ActionInfoSchema,
          v.description(
            'The action details for the information. Includes additional information such as the action for which the evidence was requested/submitted, and whether the evidence is mandatory for the corresponding action.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dispute_life_cycle_stage: v.pipe(
          DisputeLifecycleStageSchema,
          v.description('The dispute life cycle stage for the evidence.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A merchant- or customer-submitted evidence document. evidence_info is expected for PROOF_OF_FULFILLMENT,PROOF_OF_REFUND and PROOF_OF_RETURN evidence types. documents and notes can be given for rest of the evidence types.',
    ),
  ),
  v.metadata({ ref: 'evidence' }),
)

export type Evidence = v.InferOutput<typeof EvidenceSchema>

export const EvidenceListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(EvidenceSchema), v.minLength(1), v.maxLength(100)),
    v.description('An array of evidence documents.'),
  ),
  v.metadata({ ref: 'evidence_list' }),
)

export type EvidenceList = v.InferOutput<typeof EvidenceListSchema>

export const OfferHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offer_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the event occurred, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        actor: v.pipe(v.picklist(['BUYER', 'SELLER']), v.description('The event-related actor.')),
        event_type: v.pipe(
          v.picklist(['PROPOSED', 'ACCEPTED', 'DENIED']),
          v.description('The type of the history event.'),
        ),
        offer_type: OfferTypeSchema,
        offer_amount: v.pipe(MoneySchema, v.description('The offer amount.')),
        notes: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The user submitted notes.'),
          v.metadata({ readOnly: true }),
        ),
        dispute_life_cycle_stage: v.pipe(
          DisputeLifecycleStageSchema,
          v.description('The dispute life cycle stage during the offer event.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The offer history.'),
  ),
  v.metadata({ ref: 'offer_history' }),
)

export type OfferHistory = v.InferOutput<typeof OfferHistorySchema>

export const OfferHistoryListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(OfferHistorySchema), v.minLength(1), v.maxLength(1000)),
    v.description('An array of history information for an offer.'),
  ),
  v.metadata({ ref: 'offer_history_list' }),
)

export type OfferHistoryList = v.InferOutput<typeof OfferHistoryListSchema>

export const OfferSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_requested_amount: v.pipe(
          MoneySchema,
          v.description('The customer-requested refund for this dispute.'),
        ),
        seller_offered_amount: v.pipe(
          MoneySchema,
          v.description('The merchant-offered refund for this dispute.'),
        ),
        offer_type: OfferTypeSchema,
        history: OfferHistoryListSchema,
      }),
    ),
    v.description('The merchant-proposed offer for a dispute.'),
  ),
  v.metadata({ ref: 'offer' }),
)

export type Offer = v.InferOutput<typeof OfferSchema>

export const RefundDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowed_refund_amount: v.pipe(MoneySchema, v.description('The maximum refundable amount.')),
      }),
    ),
    v.description('The refund details.'),
  ),
  v.metadata({ ref: 'refund_details' }),
)

export type RefundDetails = v.InferOutput<typeof RefundDetailsSchema>

export const SupportingInfoDefinitionsDocumentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DocumentSchema), v.minLength(1), v.maxLength(100)),
    v.description(
      'An array of metadata for the documents which were uploaded as supporting information for the dispute.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'supporting_info_definitions-document_list' }),
)

export type SupportingInfoDefinitionsDocumentList = v.InferOutput<
  typeof SupportingInfoDefinitionsDocumentListSchema
>

export const SupportingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notes: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('Any supporting notes.'),
          v.metadata({ readOnly: true }),
        ),
        documents: SupportingInfoDefinitionsDocumentListSchema,
        source: v.pipe(
          v.picklist(['SUBMITTED_BY_BUYER', 'SUBMITTED_BY_SELLER', 'SUBMITTED_BY_PARTNER']),
          v.description('The source of the Information.'),
          v.metadata({ readOnly: true }),
        ),
        provided_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the information was received, in [Internet date and time format](http://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        dispute_life_cycle_stage: v.pipe(
          DisputeLifecycleStageSchema,
          v.description('The dispute life cycle stage for the supporting info.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A merchant- or customer-submitted supporting information.'),
  ),
  v.metadata({ ref: 'supporting_info' }),
)

export type SupportingInfo = v.InferOutput<typeof SupportingInfoSchema>

export const SupportingInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SupportingInfoSchema), v.minLength(1), v.maxLength(100)),
    v.description(
      'An array of all the supporting information that are associated to this dispute.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'supporting_info_list' }),
)

export type SupportingInfoList = v.InferOutput<typeof SupportingInfoListSchema>

export const DisputeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dispute_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the dispute.'),
          v.metadata({ readOnly: true }),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        update_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        disputed_transactions: TransactionInfoListSchema,
        reason: DisputeReasonSchema,
        status: v.pipe(StatusSchema, v.metadata({ readOnly: true })),
        dispute_amount: v.pipe(
          MoneySchema,
          v.description(
            'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
          ),
        ),
        dispute_asset: v.pipe(
          CryptocurrencySchema,
          v.description('The asset in the transaction that the customer disputed.'),
        ),
        fee_policy: v.pipe(
          FeePolicySchema,
          v.description(
            'Policy that determines whether the fee needs to be charged, retained or returned while moving the money as part of dispute process.',
          ),
          v.metadata({ readOnly: true }),
        ),
        external_reason_code: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9._-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2000),
          ),
          v.description(
            'The code that identifies the reason for the credit card chargeback. Each card issuer follows their own standards for defining reason type, code, and its format. For more details about the external reason code, see the card issue site. Available for only unbranded transactions.',
          ),
        ),
        dispute_outcome: v.pipe(DisputeOutcomeSchema, v.metadata({ readOnly: true })),
        adjudications: AdjudicationListSchema,
        money_movements: MoneyMovementListSchema,
        fund_movements: FundMovementListSchema,
        dispute_life_cycle_stage: v.pipe(
          DisputeLifecycleStageSchema,
          v.metadata({ readOnly: true }),
        ),
        dispute_channel: DisputeChannelSchema,
        messages: MessageListSchema,
        extensions: ExtensionsSchema,
        evidences: EvidenceListSchema,
        buyer_response_due_date: v.pipe(
          DateTimeSchema,
          v.description(
            "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
          ),
          v.metadata({ readOnly: true }),
        ),
        seller_response_due_date: v.pipe(
          DateTimeSchema,
          v.description(
            "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
          ),
          v.metadata({ readOnly: true }),
        ),
        offer: v.pipe(OfferSchema, v.metadata({ readOnly: true })),
        refund_details: v.pipe(RefundDetailsSchema, v.metadata({ readOnly: true })),
        communication_details: CommunicationDetailsSchema,
        supporting_info: SupportingInfoListSchema,
        allowed_response_options: v.pipe(
          AllowedResponseOptionsSchema,
          v.metadata({ readOnly: true }),
        ),
        links: DefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The dispute details.'),
  ),
  v.metadata({ ref: 'dispute' }),
)

export type Dispute = v.InferOutput<typeof DisputeSchema>

export const DisputeStateSchema = v.pipe(
  v.pipe(
    v.picklist([
      'OPEN_INQUIRIES',
      'REQUIRED_ACTION',
      'REQUIRED_OTHER_PARTY_ACTION',
      'UNDER_PAYPAL_REVIEW',
      'APPEALABLE',
      'RESOLVED',
    ]),
    v.description(
      'The user specific state of the dispute, could vary between parties during the dispute lifecycle.',
    ),
  ),
  v.metadata({ ref: 'dispute_state' }),
)

export type DisputeState = v.InferOutput<typeof DisputeStateSchema>

export const DisputeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dispute_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the dispute.'),
          v.metadata({ readOnly: true }),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the dispute was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        update_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the dispute was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        reason: DisputeReasonSchema,
        status: v.pipe(StatusSchema, v.metadata({ readOnly: true })),
        dispute_state: v.pipe(DisputeStateSchema, v.metadata({ readOnly: true })),
        dispute_amount: v.pipe(
          MoneySchema,
          v.description(
            'The amount in the transaction that the customer originally disputed. Because customers can sometimes dispute only part of the payment, the disputed amount might be different from the total gross or net amount of the original transaction.',
          ),
        ),
        dispute_asset: v.pipe(
          CryptocurrencySchema,
          v.description('The asset in the transaction that the customer disputed.'),
        ),
        dispute_life_cycle_stage: v.pipe(
          DisputeLifecycleStageSchema,
          v.metadata({ readOnly: true }),
        ),
        dispute_channel: v.pipe(DisputeChannelSchema, v.metadata({ readOnly: true })),
        buyer_response_due_date: v.pipe(
          DateTimeSchema,
          v.description(
            "The date and time by when the customer must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the customer does not respond by this date and time, the dispute is closed in the merchant's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
          ),
          v.metadata({ readOnly: true }),
        ),
        seller_response_due_date: v.pipe(
          DateTimeSchema,
          v.description(
            "The date and time by when the merchant must respond to the dispute, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). If the merchant does not respond by this date and time, the dispute is closed in the customer's favor. For example, *`yyyy`*-*`MM`*-*`dd`*`T`*`HH`*:*`mm`*:*`ss`*.*`SSS`*`Z`.",
          ),
          v.metadata({ readOnly: true }),
        ),
        links: DefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The dispute summary information.'),
  ),
  v.metadata({ ref: 'dispute_info' }),
)

export type DisputeInfo = v.InferOutput<typeof DisputeInfoSchema>

export const DisputeInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DisputeInfoSchema), v.minLength(1), v.maxLength(100)),
    v.description(
      'An array of disputes that match the filter criteria. Sorted in latest to earliest creation time order.',
    ),
  ),
  v.metadata({ ref: 'dispute_info_list' }),
)

export type DisputeInfoList = v.InferOutput<typeof DisputeInfoListSchema>

export const DisputeSearchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ items: DisputeInfoListSchema, links: DefinitionsLinkDescriptionListSchema }),
    ),
    v.description(
      'An array of disputes. Includes links that enable you to navigate through the response.',
    ),
  ),
  v.metadata({ ref: 'dispute_search' }),
)

export type DisputeSearch = v.InferOutput<typeof DisputeSearchSchema>

export const ErrorDetails2Schema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.pipe(
        v.optional(v.string(), 'body'),
        v.description(
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        ),
      ),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details-2' }),
)

export type ErrorDetails2 = v.InferOutput<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = v.pipe(
  v.pipe(
    v.array(ErrorDetails2Schema),
    v.description('An array of additional details about the error.'),
  ),
  v.metadata({ ref: 'error_details_list' }),
)

export type ErrorDetailsList = v.InferOutput<typeof ErrorDetailsListSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.array(LinkDescriptionSchema),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The human-readable, unique name of the error.')),
      message: v.pipe(v.string(), v.description('The message that describes the error.')),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      information_link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The information link, or URI, that shows detailed information about this error for the developer.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      details: v.optional(ErrorDetailsListSchema),
      links: v.optional(LinkDescriptionListSchema),
    }),
    v.description('The error details.'),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.optional(ErrorLocationSchema),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INVALID_REQUEST'),
        message: v.literal(
          'Request is not well-formed, syntactically incorrect, or violates schema.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('AUTHENTICATION_FAILURE'),
        message: v.literal(
          'Authentication failed due to missing authorization header, or invalid authentication credentials.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
    ),
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('NOT_AUTHORIZED'),
        message: v.literal('Authorization failed due to insufficient permissions.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The client is not authorized to access this resource, although it may have valid credentials. ',
    ),
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_NOT_FOUND'),
        message: v.literal('The specified resource does not exist.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
    ),
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_CONFLICT'),
        message: v.literal('The server has detected a conflict while processing this request.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('The server has detected a conflict while processing this request.'),
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
        message: v.literal("The server does not support the request payload's media type."),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description("The server does not support the request payload's media type."),
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNPROCESSABLE_ENTITY'),
        message: v.literal(
          'The requested action could not be performed, semantically incorrect, or failed business validation.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
    ),
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INTERNAL_SERVER_ERROR'),
        message: v.literal('An internal server error occurred.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('SERVICE_UNAVAILABLE'),
        message: v.literal('Service Unavailable.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    ),
    v.metadata({
      examples: [
        {
          name: 'SERVICE_UNAVAILABLE',
          message: 'Service Unavailable.',
          debug_id: '90957fca61718',
          information_link:
            'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const EscalateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The notes about the escalation of the dispute to a claim.'),
        ),
        buyer_escalation_reason: BuyerEscalationReasonSchema,
      }),
    ),
    v.description('A merchant request to escalate a dispute, by ID, to a PayPal claim.'),
  ),
  v.metadata({ ref: 'escalate' }),
)

export type Escalate = v.InferOutput<typeof EscalateSchema>

export const EscalateResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ links: DefinitionsLinkDescriptionListSchema })),
    v.description('The response for escalate action.'),
  ),
  v.metadata({ ref: 'escalate_response' }),
)

export type EscalateResponse = v.InferOutput<typeof EscalateResponseSchema>

export const MakeOfferSchema = v.pipe(
  v.pipe(
    v.object({
      note: v.pipe(
        v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description("The merchant's notes about the offer."),
      ),
      offer_amount: v.optional(
        v.pipe(MoneySchema, v.description('The amount proposed to resolve the dispute.')),
      ),
      return_shipping_address: v.optional(
        v.pipe(
          AddressPortableSchema,
          v.description(
            'The return address for the item. Required when the customer must return an item to the merchant for the <code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code> dispute reason, especially if the refund amount is less than the dispute amount.',
          ),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
          ),
        ),
      ),
      offer_type: OfferTypeSchema,
    }),
    v.description('A merchant request to make an offer to resolve a dispute.'),
  ),
  v.metadata({ ref: 'make_offer' }),
)

export type MakeOffer = v.InferOutput<typeof MakeOfferSchema>

export const PatchSchema = v.pipe(
  v.pipe(
    v.object({
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('The operation.'),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc69021">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
          ),
        ),
      ),
    }),
    v.description('The JSON patch object to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchRequestSchema = v.pipe(
  v.pipe(
    v.array(PatchSchema),
    v.description('An array of JSON patch objects to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch_request' }),
)

export type PatchRequest = v.InferOutput<typeof PatchRequestSchema>

export const RequireEvidenceSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.picklist(['BUYER_EVIDENCE', 'SELLER_EVIDENCE']),
        v.description(
          'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
        ),
      ),
    }),
    v.description(
      'Sandbox only. Updates the state of a dispute, by ID, to either <code>WAITING_FOR_BUYER_RESPONSE</code> or <code>WAITING_FOR_SELLER_RESPONSE</code>. This state change enables either the customer or merchant to submit evidence for the dispute. Specify an <code>action</code> value in the JSON request body to indicate whether the state change enables the customer or merchant to submit evidence.',
    ),
  ),
  v.metadata({ ref: 'require_evidence' }),
)

export type RequireEvidence = v.InferOutput<typeof RequireEvidenceSchema>

export const SubsequentActionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ links: DefinitionsLinkDescriptionListSchema })),
    v.description('The subsequent action.'),
  ),
  v.metadata({ ref: 'subsequent_action' }),
)

export type SubsequentAction = v.InferOutput<typeof SubsequentActionSchema>

export const StartTimeParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    'Current date and time',
  ),
)
export const DisputedTransactionIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const NextPageTokenParamsSchema = resolver(
  v.optional(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    'The first page of data',
  ),
)
export const DisputeStateParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
)
export const UpdateTimeBeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const UpdateTimeAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(64),
  ),
)
export const IdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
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
        v.partial(
          v.object({ 'evidence-file': v.pipe(v.file(), v.description('A file with evidence.')) }),
        ),
      ),
    },
  },
}
