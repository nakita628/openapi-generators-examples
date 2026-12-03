import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountIdSchema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe('The account identifier for a PayPal account.')
  .configure({ ref: 'account_id' })

export type AccountId = typeof AccountIdSchema.infer

export const CardTypeSchema = type("'CREDIT' | 'DEBIT' | 'PREPAID' | 'STORE' | 'UNKNOWN'")
  .describe('Type of card. i.e Credit, Debit and so on.')
  .configure({ ref: 'card_type' })

export type CardType = typeof CardTypeSchema.infer

export const CardBrandSchema = type
  .enumerated(
    'VISA',
    'MASTERCARD',
    'DISCOVER',
    'AMEX',
    'SOLO',
    'JCB',
    'STAR',
    'DELTA',
    'SWITCH',
    'MAESTRO',
    'CB_NATIONALE',
    'CONFIGOGA',
    'CONFIDIS',
    'ELECTRON',
    'CETELEM',
    'CHINA_UNION_PAY',
    'DINERS',
    'ELO',
    'HIPER',
    'HIPERCARD',
    'RUPAY',
    'GE',
    'SYNCHRONY',
    'EFTPOS',
    'UNKNOWN',
  )
  .describe('The card network or brand. Applies to credit, debit, gift, and payment cards.')
  .configure({ ref: 'card_brand' })

export type CardBrand = typeof CardBrandSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code' })

export type CountryCode = typeof CountryCodeSchema.infer

export const ApplePayPaymentTokenResponseSchema = type({
  'card?': type({
    'name?': type('string')
      .and(/^.{1,300}$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe("The card holder's name as it appears on the card."),
    'last_digits?': type('string')
      .and(/^[0-9]{2,4}$/)
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
      .describe('The last digits of the payment card.'),
    'type?': CardTypeSchema.describe('The payment card type.'),
    'brand?': CardBrandSchema.describe(
      'The card brand or network. Typically used in the response.',
    ),
    'billing_address?': type({
      'address_line_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
        ),
      'address_line_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('The second line of the address, for example, a suite or apartment number.'),
      'admin_area_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
      'admin_area_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
        ),
      'postal_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
        ),
      country_code: CountryCodeSchema,
    }).describe(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  }).describe('The payment card to be used to fund a payment. Can be a credit or debit card.'),
})
  .describe('A resource representing a response for Apple Pay.')
  .configure({ ref: 'apple_pay_payment_token_response' })

export type ApplePayPaymentTokenResponse = typeof ApplePayPaymentTokenResponseSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )
  .configure({ ref: 'currency_code' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
})
  .describe(
    'The currency and amount for a financial transaction, such as a balance or payment due.',
  )
  .configure({ ref: 'money' })

export type Money = typeof MoneySchema.infer

export const PricingSchemeSchema = type({
  'price?': MoneySchema.describe(
    'The price the customer will be charged based on the pricing model',
  ),
  pricing_model: type("'FIXED' | 'VARIABLE' | 'AUTO_RELOAD'").describe(
    'The pricing model for the billing cycle.',
  ),
  'reload_threshold_amount?': MoneySchema.describe(
    'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
  ),
})
  .describe('The pricing scheme details.')
  .configure({ ref: 'pricing_scheme' })

export type PricingScheme = typeof PricingSchemeSchema.infer

export const FrequencySchema = type('unknown').configure({ ref: 'frequency' })

export type Frequency = typeof FrequencySchema.infer

export const DateNoTimeSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
  .describe(
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  )
  .configure({ ref: 'date_no_time' })

export type DateNoTime = typeof DateNoTimeSchema.infer

export const BillingCycleSchema = type({
  tenure_type: type("'REGULAR' | 'TRIAL'").describe(
    'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
  ),
  'pricing_scheme?': PricingSchemeSchema.describe(
    'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
  ),
  'frequency?': FrequencySchema.describe('The frequency details for this billing cycle.'),
  'total_cycles?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 999',
  ).describe(
    'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
  ),
  'sequence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 3',
  ).describe(
    'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  ),
  'start_date?': DateNoTimeSchema.describe(
    'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
  ),
})
  .describe(
    'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  )
  .configure({ ref: 'billing_cycle' })

export type BillingCycle = typeof BillingCycleSchema.infer

export const BillingCycleListSchema = type(type(BillingCycleSchema).array())
  .and(type('1 <= unknown[] <= 3'))
  .describe(
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  )
  .configure({ ref: 'billing_cycle_list' })

export type BillingCycleList = typeof BillingCycleListSchema.infer

export const CountryCode2Schema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code-2' })

export type CountryCode2 = typeof CountryCode2Schema.infer

export const ProductsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('This value provides the category of the BIN.')
  .configure({ ref: 'products' })

export type Products = typeof ProductsSchema.infer

export const ProductsListSchema = type(type(ProductsSchema).array())
  .and(type('1 <= unknown[] <= 256'))
  .describe(
    'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
  )
  .configure({ ref: 'products_list' })

export type ProductsList = typeof ProductsListSchema.infer

export const BinDetailsSchema = type({
  'bin?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
    ),
  'issuing_bank?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The issuer of the card instrument.'),
  'bin_country_code?': CountryCode2Schema.describe(
    'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
  ),
  'products?': ProductsListSchema,
})
  .describe('Bank Identification Number (BIN) details used to fund a payment.')
  .configure({ ref: 'bin_details' })

export type BinDetails = typeof BinDetailsSchema.infer

export const DateYearMonthSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])$/)
  .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
  .describe(
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  )
  .configure({ ref: 'date_year_month' })

export type DateYearMonth = typeof DateYearMonthSchema.infer

export const CardVerificationStatusSchema = type("'VERIFIED' | 'FAILED'")
  .describe('Verification status of Card.')
  .configure({ ref: 'card_verification_status' })

export type CardVerificationStatus = typeof CardVerificationStatusSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )
  .configure({ ref: 'date_time' })

export type DateTime = typeof DateTimeSchema.infer

export const CardVerificationDetailsSchema = type({
  'network_transaction_id?': type('string')
    .and(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
    ),
  'date?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
    ),
  'network?': CardBrandSchema.describe(
    "DEPRECATED. This field is DEPRECATED. Please find the network data in the 'network' field under the 'network_transaction_reference' object instead of the 'verification' object.",
  ),
  'time?': DateTimeSchema.describe(
    "DEPRECATED. This field is DEPRECATED. Please find the time data in the 'time' field under the 'network_transaction_reference' object instead of the 'verification' object.",
  ),
  'amount?': MoneySchema.describe('The amount used for card verification.'),
  'processor_response?': type({
    'avs_code?': type
      .enumerated(
        'A',
        'B',
        'C',
        'D',
        'E',
        'F',
        'G',
        'I',
        'M',
        'N',
        'P',
        'R',
        'S',
        'U',
        'W',
        'X',
        'Y',
        'Z',
        'Null',
        '0',
        '1',
        '2',
        '3',
        '4',
      )
      .describe(
        'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
      ),
    'cvv_code?': type(
      "'E' | 'I' | 'M' | 'N' | 'P' | 'S' | 'U' | 'X' | 'All others' | '0' | '1' | '2' | '3' | '4'",
    ).describe(
      'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
    ),
  }).describe(
    'The processor response information for payment requests, such as direct credit card transactions.',
  ),
  'three_d_secure?': type('unknown').describe(
    "DEPRECATED. This field is DEPRECATED. Please find the 3D secure authentication data in the 'three_d_secure' object under the 'authentication_result' object instead of the 'verification' object.",
  ),
})
  .describe('Card Verification details including the authorization details and 3D SECURE details.')
  .configure({ ref: 'card_verification_details' })

export type CardVerificationDetails = typeof CardVerificationDetailsSchema.infer

export const NetworkTransactionReferenceEntitySchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
    .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    ),
  'date?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
    ),
  'network?': CardBrandSchema.describe(
    'Name of the card network through which the transaction was routed.',
  ),
  'time?': DateTimeSchema.describe('The date and time when the instrument was verified.'),
})
  .describe('Previous network transaction reference including id and network.')
  .configure({ ref: 'network_transaction_reference_entity' })

export type NetworkTransactionReferenceEntity = typeof NetworkTransactionReferenceEntitySchema.infer

export const NetworkTransactionReferenceResponseSchema =
  NetworkTransactionReferenceEntitySchema.describe(
    'Previous network transaction reference including id in response.',
  ).configure({ ref: 'network_transaction_reference_response' })

export type NetworkTransactionReferenceResponse =
  typeof NetworkTransactionReferenceResponseSchema.infer

export const ParesStatusSchema = type("'Y' | 'N' | 'U' | 'A' | 'C' | 'R' | 'D' | 'I'")
  .describe("Transactions status result identifier. The outcome of the issuer's authentication.")
  .configure({ ref: 'pares_status' })

export type ParesStatus = typeof ParesStatusSchema.infer

export const EnrolledSchema = type("'Y' | 'N' | 'U' | 'B'")
  .describe('Status of Authentication eligibility.')
  .configure({ ref: 'enrolled' })

export type Enrolled = typeof EnrolledSchema.infer

export const ThreeDSecureAuthenticationResponseSchema = type({
  'authentication_status?': ParesStatusSchema.describe(
    "The outcome of the issuer's authentication.",
  ),
  'enrollment_status?': EnrolledSchema.describe('Status of authentication eligibility.'),
})
  .describe('Results of 3D Secure Authentication.')
  .configure({ ref: 'three_d_secure_authentication_response' })

export type ThreeDSecureAuthenticationResponse =
  typeof ThreeDSecureAuthenticationResponseSchema.infer

export const ThreeDSecureAuthenticationResponse2Schema = type(
  ThreeDSecureAuthenticationResponseSchema,
)
  .and(
    type({
      'authentication_id?': type('string')
        .and(/^[0-9a-zA-Z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The externally received 3ds authentication id, to be returned in card detokenization response.',
        ),
    }),
  )
  .describe('Results of 3D Secure Authentication.')
  .configure({ ref: 'three_d_secure_authentication_response-2' })

export type ThreeDSecureAuthenticationResponse2 =
  typeof ThreeDSecureAuthenticationResponse2Schema.infer

export const CardResponseEntitySchema = type({
  'name?': type('string')
    .and(/^[A-Za-z ]+$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'last_digits?': type('string')
    .and(/[0-9]{2,}/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
  'brand?': CardBrandSchema.describe('The card brand or network. Typically used in the response.'),
  'expiry?': DateYearMonthSchema.describe(
    'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'billing_address?': type({
    'address_line_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
      ),
    'address_line_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe('The second line of the address, for example, a suite or apartment number.'),
    'admin_area_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
      .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
    'admin_area_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
      ),
    'postal_code?': type('string')
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
      .describe(
        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      ),
    country_code: CountryCodeSchema,
    'id?': type('string')
      .and(/^[0-9A-Za-z-_]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
      .describe('The resource ID of the address.'),
  }).describe('Address request details.'),
  'verification_status?': CardVerificationStatusSchema.describe('Card Verification status.'),
  'verification?': CardVerificationDetailsSchema,
  'network_transaction_reference?': NetworkTransactionReferenceResponseSchema,
  'authentication_result?': type({
    'three_d_secure?': ThreeDSecureAuthenticationResponse2Schema,
  }).describe('Results of Authentication such as 3D Secure.'),
  'bin_details?': BinDetailsSchema.describe(
    'Bank Identification Number (BIN) details used to fund a payment.',
  ),
  'type?': CardTypeSchema.describe('The payment card type.'),
})
  .describe('Full representation of a Card Payment Token.')
  .configure({ ref: 'card_response_entity' })

export type CardResponseEntity = typeof CardResponseEntitySchema.infer

export const NetworkTokenEntitySchema = type('unknown').configure({ ref: 'network_token_entity' })

export type NetworkTokenEntity = typeof NetworkTokenEntitySchema.infer

export const CardResponseSchema = type(CardResponseEntitySchema)
  .and(type({ 'network_token?': NetworkTokenEntitySchema }))
  .describe('Full representation of a Card Payment Token including network token.')
  .configure({ ref: 'card_response' })

export type CardResponse = typeof CardResponseSchema.infer

export const CardVerificationMethodSchema = type("'SCA_WHEN_REQUIRED' | 'SCA_ALWAYS'")
  .describe('The verification method of the card.')
  .configure({ ref: 'card_verification_method' })

export type CardVerificationMethod = typeof CardVerificationMethodSchema.infer

export const MerchantPartnerCustomerIdSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .describe('The unique ID for a customer generated by PayPal.')
  .configure({ ref: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = typeof MerchantPartnerCustomerIdSchema.infer

export const CustomerSchema = type({
  'id?': MerchantPartnerCustomerIdSchema.describe(
    "The unique ID for a customer in merchant's or partner's system of records.",
  ),
  'merchant_customer_id?': type('string')
    .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
    ),
})
  .describe(
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  )
  .configure({ ref: 'customer' })

export type Customer = typeof CustomerSchema.infer

export const VaultIdSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .describe('The PayPal-generated ID for the vault token.')
  .configure({ ref: 'vault_id' })

export type VaultId = typeof VaultIdSchema.infer

export const WalletBaseSchema = type({
  'description?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
    ),
  'usage_pattern?': type(
    "'IMMEDIATE' | 'DEFERRED' | 'RECURRING_PREPAID' | 'RECURRING_POSTPAID' | 'THRESHOLD_PREPAID' | 'THRESHOLD_POSTPAID' | 'UNSCHEDULED_POSTPAID' | 'UNSCHEDULED_PREPAID' | 'SUBSCRIPTION_PREPAID' | 'SUBSCRIPTION_POSTPAID' | 'INSTALLMENT_POSTPAID' | 'INSTALLMENT_PREPAID'",
  ).describe('Expected business/charge model for the billing agreement.'),
  'shipping?': type({
    'name?': type({
      'full_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("When the party is a person, the party's full name."),
    }).describe('The name of the party.'),
    'phone_number?': type({
      country_code: type('string')
        .and(/^[0-9]{1,3}?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
        .describe(
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      national_number: type('string')
        .and(/^[0-9]{1,14}?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
        .describe(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
    }).describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
    'type?': type(
      "'SHIPPING' | 'PICKUP_IN_PERSON' | 'PICKUP_IN_STORE' | 'PICKUP_FROM_PERSON'",
    ).describe(
      'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
    ),
    'address?': type({
      'address_line_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
        ),
      'address_line_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('The second line of the address, for example, a suite or apartment number.'),
      'admin_area_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
      'admin_area_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
        ),
      'postal_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
        ),
      country_code: CountryCodeSchema,
    }).describe(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  }).describe('The shipping details.'),
  'permit_multiple_payment_tokens?': type('boolean').describe(
    'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
  ),
  'usage_type?': type("'MERCHANT' | 'PLATFORM'").describe(
    'The usage type associated with a digital wallet payment token.',
  ),
  'customer_type?': type("'CONSUMER' | 'BUSINESS'").describe(
    'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
  ),
})
  .describe(
    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  )
  .configure({ ref: 'wallet_base' })

export type WalletBase = typeof WalletBaseSchema.infer

export const EmailSchema = type('string')
  .and(
    /(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )
  .configure({ ref: 'email' })

export type Email = typeof EmailSchema.infer

export const PayerBaseSchema = type({
  'email_address?': EmailSchema.describe('The email address of the payer.'),
  'payer_id?': AccountIdSchema.describe('The PayPal-assigned ID for the payer.'),
})
  .describe(
    'The customer who approves and pays for the order. The customer is also known as the payer.',
  )
  .configure({ ref: 'payer_base' })

export type PayerBase = typeof PayerBaseSchema.infer

export const PhoneTypeSchema = type("'FAX' | 'HOME' | 'MOBILE' | 'OTHER' | 'PAGER'")
  .describe('The phone type.')
  .configure({ ref: 'phone_type' })

export type PhoneType = typeof PhoneTypeSchema.infer

export const PhoneWithTypeSchema = type({
  'phone_type?': PhoneTypeSchema,
  phone_number: type({
    national_number: type('string')
      .and(/^[0-9]{1,14}?$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
      .describe(
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      ),
  }).describe(
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  ),
})
  .describe('The phone information.')
  .configure({ ref: 'phone_with_type' })

export type PhoneWithType = typeof PhoneWithTypeSchema.infer

export const PhoneSchema = type({
  country_code: type('string')
    .and(/^[0-9]{1,3}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  'extension_number?': type('string')
    .and(/^[0-9]{1,15}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The extension number.'),
})
  .describe(
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  )
  .configure({ ref: 'phone' })

export type Phone = typeof PhoneSchema.infer

export const PaypalWalletResponseSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              WalletBaseSchema.describe(
                'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
              ),
            ).and(
              type('unknown').describe(
                'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
              ),
            ),
          ).and(
            type('unknown').describe(
              'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
            ),
          ),
        ).and(PayerBaseSchema),
      ).and(
        type({
          'name?': type({
            'given_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe("When the party is a person, the party's given, or first, name."),
            'surname?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe(
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              ),
          }).describe('The name of the party.'),
          'phone?': PhoneWithTypeSchema.describe(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
          'address?': type({
            'address_line_1?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              ),
            'address_line_2?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The second line of the address, for example, a suite or apartment number.',
              ),
            'admin_area_2?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
              )
              .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
            'admin_area_1?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              ),
            'postal_code?': type('string')
              .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
              .describe(
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              ),
            country_code: CountryCodeSchema,
          }).describe(
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          ),
        }),
      ),
    ).and(
      type({}).describe(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
  ).and(
    type({
      'account_id?': AccountIdSchema.describe('The account identifier for a PayPal account.'),
      'phone_number?': PhoneSchema.describe(
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      ),
    }),
  ),
)
  .and(type({}).describe('Full representation of a PayPal Payment Token.'))
  .configure({ ref: 'paypal_wallet_response' })

export type PaypalWalletResponse = typeof PaypalWalletResponseSchema.infer

export const VenmoResponseSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              WalletBaseSchema.describe(
                'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
              ),
            ).and(
              type('unknown').describe(
                'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
              ),
            ),
          ).and(
            type('unknown').describe(
              'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
            ),
          ),
        ).and(PayerBaseSchema),
      ).and(
        type({
          'name?': type({
            'given_name?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe("When the party is a person, the party's given, or first, name."),
            'surname?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe(
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              ),
          }).describe('The name of the party.'),
          'phone?': PhoneWithTypeSchema.describe(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
          'address?': type({
            'address_line_1?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              ),
            'address_line_2?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The second line of the address, for example, a suite or apartment number.',
              ),
            'admin_area_2?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
              )
              .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
            'admin_area_1?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe(
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              ),
            'postal_code?': type('string')
              .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
              .describe(
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              ),
            country_code: CountryCodeSchema,
          }).describe(
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          ),
        }),
      ),
    ).and(
      type({}).describe(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
    ),
  ).and(
    type({
      'user_name?': type('string')
        .and(/^[-a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The Venmo username, as chosen by the user.'),
    }),
  ),
)
  .and(type({}).describe('Full representation of a Venmo Payment Token.'))
  .configure({ ref: 'venmo_response' })

export type VenmoResponse = typeof VenmoResponseSchema.infer

export const PaymentSourceSchema = type({
  'card?': CardResponseSchema,
  'paypal?': PaypalWalletResponseSchema,
  'venmo?': VenmoResponseSchema,
  'apple_pay?': ApplePayPaymentTokenResponseSchema,
})
  .describe('The vaulted payment method details.')
  .configure({ ref: 'payment_source' })

export type PaymentSource = typeof PaymentSourceSchema.infer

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
})
  .describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')
  .configure({ ref: 'link_description' })

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('An array of related [HATEOAS links](/api/rest/responses/#hateoas).')
  .configure({ ref: 'link_description_list' })

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const PaymentTokenResponseSchema = type({
  'id?': VaultIdSchema.describe('The PayPal-generated ID for the vault token.'),
  'customer?': CustomerSchema.describe("Customer in merchant's or partner's system of records."),
  'payment_source?': PaymentSourceSchema,
  'links?': LinkDescriptionListSchema,
})
  .describe('Full representation of a saved payment token.')
  .configure({ ref: 'payment_token_response' })

export type PaymentTokenResponse = typeof PaymentTokenResponseSchema.infer

export const PaymentTokenResponseListSchema = type(type(PaymentTokenResponseSchema).array())
  .and(type('0 <= unknown[] <= 64'))
  .configure({ ref: 'payment_token_response_list' })

export type PaymentTokenResponseList = typeof PaymentTokenResponseListSchema.infer

export const CustomerVaultPaymentTokensResponseSchema = type({
  'total_items?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Total number of items.',
  ),
  'total_pages?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Total number of pages.',
  ),
  'customer?': type({
    'id?': MerchantPartnerCustomerIdSchema.describe(
      "The unique ID for a customer in merchant's or partner's system of records.",
    ),
    'merchant_customer_id?': type('string')
      .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe(
        'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      ),
  }).describe(
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  ),
  'payment_tokens?': PaymentTokenResponseListSchema,
  'links?': LinkDescriptionListSchema,
})
  .describe('Collection of payment tokens saved for a given customer.')
  .configure({ ref: 'customer_vault_payment_tokens_response' })

export type CustomerVaultPaymentTokensResponse =
  typeof CustomerVaultPaymentTokensResponseSchema.infer

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 4'))
  .describe(
    'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
  )
  .configure({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const NetworkTransactionReferenceRequestSchema = type('unknown').configure({
  ref: 'network_transaction_reference_request',
})

export type NetworkTransactionReferenceRequest =
  typeof NetworkTransactionReferenceRequestSchema.infer

export const TokenIdRequestSchema = type({
  id: type('string')
    .and(/^[0-9A-Za-z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The PayPal-generated ID for the token.'),
  type: type("'SETUP_TOKEN'").describe('The tokenization method that generated the ID.'),
})
  .describe('The Tokenized Payment Source representing a Request to Vault a Token.')
  .configure({ ref: 'token_id_request' })

export type TokenIdRequest = typeof TokenIdRequestSchema.infer

export const DefinitionsPaymentSourceSchema = type({
  'card?': type({
    'name?': type('string')
      .and(/^.{1,300}$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe("The card holder's name as it appears on the card."),
    'number?': type('string')
      .and(/^[0-9]{13,19}$/)
      .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
      .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
      .describe('The primary account number (PAN) for the payment card.'),
    'expiry?': DateYearMonthSchema.describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
    'security_code?': type('string')
      .and(/^[0-9]{3,4}$/)
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
      .describe(
        'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
      ),
    'brand?': CardBrandSchema.describe(
      'The card brand or network. Typically used in the response.',
    ),
    'billing_address?': type({
      'address_line_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
        ),
      'address_line_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('The second line of the address, for example, a suite or apartment number.'),
      'admin_area_2?': type('string')
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
      'admin_area_1?': type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
        ),
      'postal_code?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
        ),
      country_code: CountryCodeSchema,
    }).describe(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
    'network_transaction_reference?': NetworkTransactionReferenceRequestSchema,
  }).describe('A Resource representing a request to vault a Card.'),
  'token?': TokenIdRequestSchema,
})
  .describe('The payment method to vault with the instrument details.')
  .configure({ ref: 'definitions-payment_source' })

export type DefinitionsPaymentSource = typeof DefinitionsPaymentSourceSchema.infer

export const ErrorDetails2Schema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': type('string').describe(
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  ),
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'links?': DefinitionsLinkDescriptionListSchema,
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
})
  .describe('The error details. Required for client-side `4XX` errors.')
  .configure({ ref: 'error_details-2' })

export type ErrorDetails2 = typeof ErrorDetails2Schema.infer

export const ErrorDetailsListSchema = type(ErrorDetails2Schema)
  .array()
  .describe('An array of additional details about the error.')
  .configure({ ref: 'error_details_list' })

export type ErrorDetailsList = typeof ErrorDetailsListSchema.infer

export const ErrorDefinitionsLinkDescriptionListSchema = type(LinkDescriptionSchema)
  .array()
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')
  .configure({ ref: 'error_definitions-link_description_list' })

export type ErrorDefinitionsLinkDescriptionList =
  typeof ErrorDefinitionsLinkDescriptionListSchema.infer

export const ErrorSchema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  message: type('string').describe('The message that describes the error.'),
  debug_id: type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'details?': ErrorDetailsListSchema,
  'links?': ErrorDefinitionsLinkDescriptionListSchema,
})
  .describe('The error details.')
  .configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'")
  .describe('The location of the field that caused the error. Value is `body`, `path`, or `query`.')
  .configure({ ref: 'error_location' })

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
})
  .describe('The error details. Required for client-side `4XX` errors.')
  .configure({ ref: 'error_details' })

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
})
  .describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')
  .configure({ ref: 'error_link_description' })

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
})
  .describe('Request is not well-formed, syntactically incorrect, or violates schema.')
  .configure({ ref: 'error_400' })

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
})
  .describe(
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  )
  .configure({ ref: 'error_401' })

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
})
  .describe(
    'The client is not authorized to access this resource, although it may have valid credentials. ',
  )
  .configure({ ref: 'error_403' })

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
})
  .describe(
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  )
  .configure({ ref: 'error_404' })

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
})
  .describe('The server has detected a conflict while processing this request.')
  .configure({ ref: 'error_409' })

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
})
  .describe("The server does not support the request payload's media type.")
  .configure({ ref: 'error_415' })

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
})
  .describe(
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  )
  .configure({ ref: 'error_422' })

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
})
  .describe(
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  )
  .configure({ ref: 'error_500' })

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
})
  .describe(
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  )
  .configure({ ref: 'error_503' })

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
  .configure({ ref: 'error_default' })

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  )
  .configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const VaultInstructionSchema = type("'ON_CREATE_PAYMENT_TOKENS' | 'ON_PAYER_APPROVAL'")
  .describe('Vault Instruction on action to be performed after a successful payer approval.')
  .configure({ ref: 'vault_instruction' })

export type VaultInstruction = typeof VaultInstructionSchema.infer

export const ExperienceContextSchema = type({
  'brand_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    ),
  'locale?': LanguageSchema.describe(
    'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
  ),
  'return_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
    ),
  'cancel_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
    ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'The shipping preference. This only applies to PayPal payment source.',
  ),
  'vault_instruction?': VaultInstructionSchema.describe(
    'Vault Instruction on action to be performed after a successful payer approval.',
  ),
})
  .describe('Customizes the Vault creation flow experience for your customers.')
  .configure({ ref: 'experience_context' })

export type ExperienceContext = typeof ExperienceContextSchema.infer

export const OneTimeChargesSchema = type({
  'setup_fee?': MoneySchema.describe('The setup fee for the recurring plan.'),
  'shipping_amount?': MoneySchema.describe('The shipping amount due at the time of checkout.'),
  'taxes?': MoneySchema.describe('The taxes due at the time of checkout.'),
  'product_price?': MoneySchema.describe(
    'The product price for any one-time product purchased at the time of checkout.',
  ),
  'subtotal?': MoneySchema.describe(
    'The subtotal at the time of checkout. This is calculated by using the formula x + y + z where x is first-recurring-charge, y is setup-fee and z is item-price.',
  ),
  total_amount: MoneySchema.describe(
    'The total amount at the time of checkout. This is calculated by using the formula x + y + z where x is subtotal, y is shipping-amount and z is taxes.',
  ),
})
  .describe('The one-time charge info at the time of checkout.')
  .configure({ ref: 'one_time_charges' })

export type OneTimeCharges = typeof OneTimeChargesSchema.infer

export const PaymentTokenRequestSchema = type({
  'customer?': type({
    'id?': MerchantPartnerCustomerIdSchema.describe(
      "The unique ID for a customer in merchant's or partner's system of records.",
    ),
    'merchant_customer_id?': type('string')
      .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe(
        'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      ),
  }).describe(
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  ),
  payment_source: DefinitionsPaymentSourceSchema,
})
  .describe('Payment Token Request where the `source` defines the type of instrument to be stored.')
  .configure({ ref: 'payment_token_request' })

export type PaymentTokenRequest = typeof PaymentTokenRequestSchema.infer

export const PaymentTokenStatusSchema = type(
  "'CREATED' | 'PAYER_ACTION_REQUIRED' | 'APPROVED' | 'VAULTED' | 'TOKENIZED'",
)
  .describe('The status of the payment token.')
  .configure({ ref: 'payment_token_status' })

export type PaymentTokenStatus = typeof PaymentTokenStatusSchema.infer

export const ProductOverrideSchema = type('unknown').configure({ ref: 'product_override' })

export type ProductOverride = typeof ProductOverrideSchema.infer

export const PlanSchema = type({
  billing_cycles: BillingCycleListSchema,
  'product?': ProductOverrideSchema.describe(
    'Product details associated with any one-time product purchase.',
  ),
  one_time_charges: OneTimeChargesSchema.describe(
    'Price and currency for any one-time charges due at plan signup.',
  ),
  'name?': type('string')
    .and(/^[A-Za-z0-9() +',.:-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('Name of the recurring plan.'),
})
  .describe('The merchant level Recurring Billing plan metadata for the Billing Agreement.')
  .configure({ ref: 'plan' })

export type Plan = typeof PlanSchema.infer

export const PaypalWalletRequestSchema = type(WalletBaseSchema)
  .and(type({ 'billing_plan?': PlanSchema, 'experience_context?': ExperienceContextSchema }))
  .describe('A resource representing a request to vault PayPal Wallet.')
  .configure({ ref: 'paypal_wallet_request' })

export type PaypalWalletRequest = typeof PaypalWalletRequestSchema.infer

export const VenmoRequestSchema = type(
  type(WalletBaseSchema).and(
    type({
      'experience_context?': type({
        'brand_name?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
          ),
        'shipping_preference?': type(
          "'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'",
        ).describe('The shipping preference. This only applies to PayPal payment source.'),
        'vault_instruction?': VaultInstructionSchema.describe(
          'Vault Instruction on action to be performed after a successful payer approval.',
        ),
      }).describe('Customizes the Vault creation flow experience for your customers.'),
    }),
  ),
)
  .and(type({}).describe('A resource representing a request to vault Venmo.'))
  .configure({ ref: 'venmo_request' })

export type VenmoRequest = typeof VenmoRequestSchema.infer

export const SetupTokenRequestSchema = type({
  'customer?': type({
    'id?': MerchantPartnerCustomerIdSchema.describe(
      "The unique ID for a customer in merchant's or partner's system of records.",
    ),
    'merchant_customer_id?': type('string')
      .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe(
        'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      ),
  }).describe(
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  ),
  payment_source: type({
    'card?': type({
      'name?': type('string')
        .and(/^.{1,300}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("The card holder's name as it appears on the card."),
      'number?': type('string')
        .and(/^[0-9]{13,19}$/)
        .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
        .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
        .describe('The primary account number (PAN) for the payment card.'),
      'expiry?': DateYearMonthSchema.describe(
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      ),
      'security_code?': type('string')
        .and(/^[0-9]{3,4}$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
        ),
      'brand?': CardBrandSchema.describe(
        'The card brand or network. Typically used in the response.',
      ),
      'billing_address?': type({
        'address_line_1?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          ),
        'address_line_2?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The second line of the address, for example, a suite or apartment number.'),
        'admin_area_2?': type('string')
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
        'admin_area_1?': type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          ),
        'postal_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe(
            'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        country_code: CountryCodeSchema,
      }).describe(
        'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      ),
      'verification_method?': CardVerificationMethodSchema.describe(
        'The API caller can opt in to verify the payment token through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
      ),
      'experience_context?': type({
        'brand_name?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
          ),
        'locale?': LanguageSchema.describe(
          'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
        ),
        'return_url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
          ),
        'cancel_url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
          ),
        'vault_instruction?': VaultInstructionSchema.describe(
          'Vault Instruction on action to be performed after a successful payer approval.',
        ),
      }).describe('Customizes the Vault creation flow experience for your customers.'),
      'network_transaction_reference?': NetworkTransactionReferenceRequestSchema,
    }).describe('A Resource representing a request to vault a Card.'),
    'paypal?': PaypalWalletRequestSchema,
    'venmo?': VenmoRequestSchema,
    'token?': TokenIdRequestSchema,
  }).describe('The payment method to vault with the instrument details.'),
})
  .describe('Setup Token Request where the `source` defines the type of instrument to be stored.')
  .configure({ ref: 'setup_token_request' })

export type SetupTokenRequest = typeof SetupTokenRequestSchema.infer

export const SetupTokenResponseSchema = type({
  'id?': VaultIdSchema.describe('The PayPal-generated ID for the vault token.'),
  'customer?': type({
    'id?': MerchantPartnerCustomerIdSchema.describe(
      "The unique ID for a customer in merchant's or partner's system of records.",
    ),
    'merchant_customer_id?': type('string')
      .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe(
        'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      ),
  }).describe(
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  ),
  'status?': PaymentTokenStatusSchema.describe('The status of the payment token.'),
  'payment_source?': type({
    'card?': type(type(CardResponseEntitySchema).and(type({}))).and(
      type({}).describe('Full representation of a Card Payment Token including network token.'),
    ),
    'paypal?': PaypalWalletResponseSchema,
    'venmo?': VenmoResponseSchema,
  }).describe('The setup payment method details.'),
  'links?': LinkDescriptionListSchema,
})
  .describe('Minimal representation of a cached setup token.')
  .configure({ ref: 'setup_token_response' })

export type SetupTokenResponse = typeof SetupTokenResponseSchema.infer

export const PaypalRequestIdParamsSchema = resolver(
  type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters')),
)
export const CustomerIdParamsSchema = resolver(
  type('string')
    .and(/^[0-9a-zA-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
)
export const PageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 5'),
)
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 10'),
)
export const TotalRequiredParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IdParamsSchema = resolver(
  type('string')
    .and(/^[0-9a-zA-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/vault/payment-tokens/readwrite':
          'Manage payment instruments',
        'https://uri.paypal.com/services/vault/payment-tokens/read':
          'Permission to only read from vault',
        'https://uri.paypal.com/services/vault/customers/read':
          'Permission to read customer information.',
        'https://uri.paypal.com/services/vault/customers/readwrite':
          'Permission to create/update customer information.',
      },
    },
  },
}
