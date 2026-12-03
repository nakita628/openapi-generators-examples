import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description('The account identifier for a PayPal account.'),
  ),
  v.metadata({ ref: 'account_id' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const CardTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN']),
    v.description('Type of card. i.e Credit, Debit and so on.'),
  ),
  v.metadata({ ref: 'card_type' }),
)

export type CardType = v.InferOutput<typeof CardTypeSchema>

export const CardBrandSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The card network or brand. Applies to credit, debit, gift, and payment cards.'),
  ),
  v.metadata({ ref: 'card_brand' }),
)

export type CardBrand = v.InferOutput<typeof CardBrandSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const ApplePayPaymentTokenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^.{1,300}$/), v.minCodePoints(1), v.maxCodePoints(300)),
                v.description("The card holder's name as it appears on the card."),
              ),
              last_digits: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{2,4}$/), v.minCodePoints(2), v.maxCodePoints(4)),
                v.description('The last digits of the payment card.'),
                v.metadata({ readOnly: true }),
              ),
              type: v.pipe(CardTypeSchema, v.description('The payment card type.')),
              brand: v.pipe(
                CardBrandSchema,
                v.description('The card brand or network. Typically used in the response.'),
              ),
              billing_address: v.pipe(
                v.object({
                  address_line_1: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                      ),
                    ),
                  ),
                  address_line_2: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The second line of the address, for example, a suite or apartment number.',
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
                        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                      ),
                    ),
                  ),
                  postal_code: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(60)),
                      v.description(
                        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                      ),
                    ),
                  ),
                  country_code: CountryCodeSchema,
                }),
                v.description(
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                ),
              ),
            }),
          ),
          v.description(
            'The payment card to be used to fund a payment. Can be a credit or debit card.',
          ),
        ),
      }),
    ),
    v.description('A resource representing a response for Apple Pay.'),
  ),
  v.metadata({ ref: 'apple_pay_payment_token_response' }),
)

export type ApplePayPaymentTokenResponse = v.InferOutput<typeof ApplePayPaymentTokenResponseSchema>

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

export const PricingSchemeSchema = v.pipe(
  v.pipe(
    v.object({
      price: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The price the customer will be charged based on the pricing model'),
        ),
      ),
      pricing_model: v.pipe(
        v.picklist(['FIXED', 'VARIABLE', 'AUTO_RELOAD']),
        v.description('The pricing model for the billing cycle.'),
      ),
      reload_threshold_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
          ),
        ),
      ),
    }),
    v.description('The pricing scheme details.'),
  ),
  v.metadata({ ref: 'pricing_scheme' }),
)

export type PricingScheme = v.InferOutput<typeof PricingSchemeSchema>

export const FrequencySchema = v.pipe(v.any(), v.metadata({ ref: 'frequency' }))

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const DateNoTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
      v.codePoints(10),
    ),
    v.description(
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
    ),
  ),
  v.metadata({ ref: 'date_no_time' }),
)

export type DateNoTime = v.InferOutput<typeof DateNoTimeSchema>

export const BillingCycleSchema = v.pipe(
  v.pipe(
    v.object({
      tenure_type: v.pipe(
        v.picklist(['REGULAR', 'TRIAL']),
        v.description(
          'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
        ),
      ),
      pricing_scheme: v.optional(
        v.pipe(
          PricingSchemeSchema,
          v.description(
            'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
          ),
        ),
      ),
      frequency: v.optional(
        v.pipe(FrequencySchema, v.description('The frequency details for this billing cycle.')),
      ),
      total_cycles: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(999),
          ),
          1,
        ),
        v.description(
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        ),
      ),
      sequence: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(3),
          ),
          1,
        ),
        v.description(
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        ),
      ),
      start_date: v.optional(
        v.pipe(
          DateNoTimeSchema,
          v.description(
            'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
          ),
        ),
      ),
    }),
    v.description(
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
    ),
  ),
  v.metadata({ ref: 'billing_cycle' }),
)

export type BillingCycle = v.InferOutput<typeof BillingCycleSchema>

export const BillingCycleListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BillingCycleSchema), v.minLength(1), v.maxLength(3)),
    v.description(
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    ),
  ),
  v.metadata({ ref: 'billing_cycle_list' }),
)

export type BillingCycleList = v.InferOutput<typeof BillingCycleListSchema>

export const CountryCode2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code-2' }),
)

export type CountryCode2 = v.InferOutput<typeof CountryCode2Schema>

export const ProductsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('This value provides the category of the BIN.'),
  ),
  v.metadata({ ref: 'products' }),
)

export type Products = v.InferOutput<typeof ProductsSchema>

export const ProductsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ProductsSchema), v.minLength(1), v.maxLength(256)),
    v.description(
      'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
    ),
  ),
  v.metadata({ ref: 'products_list' }),
)

export type ProductsList = v.InferOutput<typeof ProductsListSchema>

export const BinDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bin: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(25)),
          v.description(
            'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
          ),
        ),
        issuing_bank: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The issuer of the card instrument.'),
        ),
        bin_country_code: v.pipe(
          CountryCode2Schema,
          v.description(
            'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
          ),
        ),
        products: ProductsListSchema,
      }),
    ),
    v.description('Bank Identification Number (BIN) details used to fund a payment.'),
  ),
  v.metadata({ ref: 'bin_details' }),
)

export type BinDetails = v.InferOutput<typeof BinDetailsSchema>

export const DateYearMonthSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-(0[1-9]|1[0-2])$/), v.codePoints(7)),
    v.description(
      'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  v.metadata({ ref: 'date_year_month' }),
)

export type DateYearMonth = v.InferOutput<typeof DateYearMonthSchema>

export const CardVerificationStatusSchema = v.pipe(
  v.pipe(v.picklist(['VERIFIED', 'FAILED']), v.description('Verification status of Card.')),
  v.metadata({ ref: 'card_verification_status' }),
)

export type CardVerificationStatus = v.InferOutput<typeof CardVerificationStatusSchema>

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

export const CardVerificationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        network_transaction_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
          ),
          v.metadata({ deprecated: true }),
        ),
        date: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(4)),
          v.description(
            "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
          ),
          v.metadata({ deprecated: true }),
        ),
        network: v.pipe(
          CardBrandSchema,
          v.description(
            "DEPRECATED. This field is DEPRECATED. Please find the network data in the 'network' field under the 'network_transaction_reference' object instead of the 'verification' object.",
          ),
          v.metadata({ deprecated: true }),
        ),
        time: v.pipe(
          DateTimeSchema,
          v.description(
            "DEPRECATED. This field is DEPRECATED. Please find the time data in the 'time' field under the 'network_transaction_reference' object instead of the 'verification' object.",
          ),
          v.metadata({ deprecated: true, readOnly: true }),
        ),
        amount: v.pipe(MoneySchema, v.description('The amount used for card verification.')),
        processor_response: v.pipe(
          v.partial(
            v.object({
              avs_code: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
                ),
                v.metadata({ readOnly: true }),
              ),
              cvv_code: v.pipe(
                v.picklist([
                  'E',
                  'I',
                  'M',
                  'N',
                  'P',
                  'S',
                  'U',
                  'X',
                  'All others',
                  '0',
                  '1',
                  '2',
                  '3',
                  '4',
                ]),
                v.description(
                  'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
                ),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description(
            'The processor response information for payment requests, such as direct credit card transactions.',
          ),
        ),
        three_d_secure: v.pipe(
          v.any(),
          v.description(
            "DEPRECATED. This field is DEPRECATED. Please find the 3D secure authentication data in the 'three_d_secure' object under the 'authentication_result' object instead of the 'verification' object.",
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description(
      'Card Verification details including the authorization details and 3D SECURE details.',
    ),
  ),
  v.metadata({ ref: 'card_verification_details' }),
)

export type CardVerificationDetails = v.InferOutput<typeof CardVerificationDetailsSchema>

export const NetworkTransactionReferenceEntitySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
          v.minCodePoints(9),
          v.maxCodePoints(36),
        ),
        v.description(
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
        ),
      ),
      date: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(4)),
          v.description(
            'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
          ),
        ),
      ),
      network: v.optional(
        v.pipe(
          CardBrandSchema,
          v.description('Name of the card network through which the transaction was routed.'),
        ),
      ),
      time: v.optional(
        v.pipe(
          DateTimeSchema,
          v.description('The date and time when the instrument was verified.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Previous network transaction reference including id and network.'),
  ),
  v.metadata({ ref: 'network_transaction_reference_entity' }),
)

export type NetworkTransactionReferenceEntity = v.InferOutput<
  typeof NetworkTransactionReferenceEntitySchema
>

export const NetworkTransactionReferenceResponseSchema = v.pipe(
  v.pipe(
    NetworkTransactionReferenceEntitySchema,
    v.description('Previous network transaction reference including id in response.'),
  ),
  v.metadata({ ref: 'network_transaction_reference_response' }),
)

export type NetworkTransactionReferenceResponse = v.InferOutput<
  typeof NetworkTransactionReferenceResponseSchema
>

export const ParesStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I']),
    v.description(
      "Transactions status result identifier. The outcome of the issuer's authentication.",
    ),
  ),
  v.metadata({ ref: 'pares_status' }),
)

export type ParesStatus = v.InferOutput<typeof ParesStatusSchema>

export const EnrolledSchema = v.pipe(
  v.pipe(v.picklist(['Y', 'N', 'U', 'B']), v.description('Status of Authentication eligibility.')),
  v.metadata({ ref: 'enrolled' }),
)

export type Enrolled = v.InferOutput<typeof EnrolledSchema>

export const ThreeDSecureAuthenticationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authentication_status: v.pipe(
          ParesStatusSchema,
          v.description("The outcome of the issuer's authentication."),
        ),
        enrollment_status: v.pipe(
          EnrolledSchema,
          v.description('Status of authentication eligibility.'),
        ),
      }),
    ),
    v.description('Results of 3D Secure Authentication.'),
  ),
  v.metadata({ ref: 'three_d_secure_authentication_response' }),
)

export type ThreeDSecureAuthenticationResponse = v.InferOutput<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const ThreeDSecureAuthenticationResponse2Schema = v.pipe(
  v.pipe(
    v.intersect([
      ThreeDSecureAuthenticationResponseSchema,
      v.partial(
        v.object({
          authentication_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-zA-Z_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description(
              'The externally received 3ds authentication id, to be returned in card detokenization response.',
            ),
          ),
        }),
      ),
    ]),
    v.description('Results of 3D Secure Authentication.'),
  ),
  v.metadata({ ref: 'three_d_secure_authentication_response-2' }),
)

export type ThreeDSecureAuthenticationResponse2 = v.InferOutput<
  typeof ThreeDSecureAuthenticationResponse2Schema
>

export const CardResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z ]+$/), v.minCodePoints(2), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9]{2,}/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        brand: v.pipe(
          CardBrandSchema,
          v.description('The card brand or network. Typically used in the response.'),
          v.metadata({ readOnly: true }),
        ),
        expiry: v.pipe(
          DateYearMonthSchema,
          v.description(
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        billing_address: v.pipe(
          v.object({
            address_line_1: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                ),
              ),
            ),
            address_line_2: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                ),
              ),
            ),
            postal_code: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(60)),
                v.description(
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                ),
              ),
            ),
            country_code: CountryCodeSchema,
            id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9A-Za-z-_]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(36),
                ),
                v.description('The resource ID of the address.'),
              ),
            ),
          }),
          v.description('Address request details.'),
        ),
        verification_status: v.pipe(
          CardVerificationStatusSchema,
          v.description('Card Verification status.'),
        ),
        verification: CardVerificationDetailsSchema,
        network_transaction_reference: NetworkTransactionReferenceResponseSchema,
        authentication_result: v.pipe(
          v.partial(v.object({ three_d_secure: ThreeDSecureAuthenticationResponse2Schema })),
          v.description('Results of Authentication such as 3D Secure.'),
        ),
        bin_details: v.pipe(
          BinDetailsSchema,
          v.description('Bank Identification Number (BIN) details used to fund a payment.'),
        ),
        type: v.pipe(CardTypeSchema, v.description('The payment card type.')),
      }),
    ),
    v.description('Full representation of a Card Payment Token.'),
  ),
  v.metadata({ ref: 'card_response_entity' }),
)

export type CardResponseEntity = v.InferOutput<typeof CardResponseEntitySchema>

export const NetworkTokenEntitySchema = v.pipe(v.any(), v.metadata({ ref: 'network_token_entity' }))

export type NetworkTokenEntity = v.InferOutput<typeof NetworkTokenEntitySchema>

export const CardResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      CardResponseEntitySchema,
      v.partial(v.object({ network_token: NetworkTokenEntitySchema })),
    ]),
    v.description('Full representation of a Card Payment Token including network token.'),
  ),
  v.metadata({ ref: 'card_response' }),
)

export type CardResponse = v.InferOutput<typeof CardResponseSchema>

export const CardVerificationMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['SCA_WHEN_REQUIRED', 'SCA_ALWAYS']),
    v.description('The verification method of the card.'),
  ),
  v.metadata({ ref: 'card_verification_method' }),
)

export type CardVerificationMethod = v.InferOutput<typeof CardVerificationMethodSchema>

export const MerchantPartnerCustomerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(22)),
    v.description('The unique ID for a customer generated by PayPal.'),
  ),
  v.metadata({ ref: 'merchant_partner_customer_id' }),
)

export type MerchantPartnerCustomerId = v.InferOutput<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          MerchantPartnerCustomerIdSchema,
          v.description(
            "The unique ID for a customer in merchant's or partner's system of records.",
          ),
        ),
        merchant_customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description(
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
          ),
        ),
      }),
    ),
    v.description(
      'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
    ),
  ),
  v.metadata({ ref: 'customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const VaultIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
    v.description('The PayPal-generated ID for the vault token.'),
  ),
  v.metadata({ ref: 'vault_id' }),
)

export type VaultId = v.InferOutput<typeof VaultIdSchema>

export const WalletBaseSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
          ),
        ),
      ),
      usage_pattern: v.optional(
        v.pipe(
          v.picklist([
            'IMMEDIATE',
            'DEFERRED',
            'RECURRING_PREPAID',
            'RECURRING_POSTPAID',
            'THRESHOLD_PREPAID',
            'THRESHOLD_POSTPAID',
            'UNSCHEDULED_POSTPAID',
            'UNSCHEDULED_PREPAID',
            'SUBSCRIPTION_PREPAID',
            'SUBSCRIPTION_POSTPAID',
            'INSTALLMENT_POSTPAID',
            'INSTALLMENT_PREPAID',
          ]),
          v.description('Expected business/charge model for the billing agreement.'),
        ),
      ),
      shipping: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.partial(
                  v.object({
                    full_name: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description("When the party is a person, the party's full name."),
                    ),
                  }),
                ),
                v.description('The name of the party.'),
              ),
              phone_number: v.pipe(
                v.object({
                  country_code: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9]{1,3}?$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(3),
                    ),
                    v.description(
                      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                    ),
                  ),
                  national_number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9]{1,14}?$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(14),
                    ),
                    v.description(
                      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                    ),
                  ),
                }),
                v.description(
                  'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
                ),
              ),
              type: v.pipe(
                v.picklist([
                  'SHIPPING',
                  'PICKUP_IN_PERSON',
                  'PICKUP_IN_STORE',
                  'PICKUP_FROM_PERSON',
                ]),
                v.description(
                  'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
                ),
              ),
              address: v.pipe(
                v.object({
                  address_line_1: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                      ),
                    ),
                  ),
                  address_line_2: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The second line of the address, for example, a suite or apartment number.',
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
                        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                      ),
                    ),
                  ),
                  postal_code: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(60)),
                      v.description(
                        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                      ),
                    ),
                  ),
                  country_code: CountryCodeSchema,
                }),
                v.description(
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                ),
              ),
            }),
          ),
          v.description('The shipping details.'),
        ),
      ),
      permit_multiple_payment_tokens: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
        ),
      ),
      usage_type: v.optional(
        v.pipe(
          v.picklist(['MERCHANT', 'PLATFORM']),
          v.description('The usage type associated with a digital wallet payment token.'),
        ),
      ),
      customer_type: v.optional(
        v.pipe(
          v.picklist(['CONSUMER', 'BUSINESS']),
          v.description(
            'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          ),
        ),
      ),
    }),
    v.description(
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
    ),
  ),
  v.metadata({ ref: 'wallet_base' }),
)

export type WalletBase = v.InferOutput<typeof WalletBaseSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const PayerBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.pipe(EmailSchema, v.description('The email address of the payer.')),
        payer_id: v.pipe(
          AccountIdSchema,
          v.description('The PayPal-assigned ID for the payer.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    ),
  ),
  v.metadata({ ref: 'payer_base' }),
)

export type PayerBase = v.InferOutput<typeof PayerBaseSchema>

export const PhoneTypeSchema = v.pipe(
  v.pipe(v.picklist(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER']), v.description('The phone type.')),
  v.metadata({ ref: 'phone_type' }),
)

export type PhoneType = v.InferOutput<typeof PhoneTypeSchema>

export const PhoneWithTypeSchema = v.pipe(
  v.pipe(
    v.object({
      phone_type: v.optional(PhoneTypeSchema),
      phone_number: v.pipe(
        v.object({
          national_number: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
            v.description(
              'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
            ),
          ),
        }),
        v.description(
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
        ),
      ),
    }),
    v.description('The phone information.'),
  ),
  v.metadata({ ref: 'phone_with_type' }),
)

export type PhoneWithType = v.InferOutput<typeof PhoneWithTypeSchema>

export const PhoneSchema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,3}?$/), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,15}?$/), v.minCodePoints(1), v.maxCodePoints(15)),
          v.description('The extension number.'),
        ),
      ),
    }),
    v.description(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PaypalWalletResponseSchema = v.pipe(
  v.intersect([
    v.pipe(
      WalletBaseSchema,
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    v.pipe(
      v.any(),
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    v.pipe(
      v.any(),
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    PayerBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.partial(
            v.object({
              given_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(140)),
                v.description("When the party is a person, the party's given, or first, name."),
              ),
              surname: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(140)),
                v.description(
                  "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
                ),
              ),
            }),
          ),
          v.description('The name of the party.'),
        ),
        phone: v.pipe(
          PhoneWithTypeSchema,
          v.description(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
        ),
        address: v.pipe(
          v.object({
            address_line_1: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                ),
              ),
            ),
            address_line_2: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                ),
              ),
            ),
            postal_code: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(60)),
                v.description(
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                ),
              ),
            ),
            country_code: CountryCodeSchema,
          }),
          v.description(
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          ),
        ),
      }),
    ),
    v.pipe(
      v.object({}),
      v.description(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
      v.metadata({ readOnly: true }),
    ),
    v.partial(
      v.object({
        account_id: v.pipe(
          AccountIdSchema,
          v.description('The account identifier for a PayPal account.'),
          v.metadata({ readOnly: true }),
        ),
        phone_number: v.pipe(
          PhoneSchema,
          v.description(
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.pipe(v.object({}), v.description('Full representation of a PayPal Payment Token.')),
  ]),
  v.metadata({ ref: 'paypal_wallet_response' }),
)

export type PaypalWalletResponse = v.InferOutput<typeof PaypalWalletResponseSchema>

export const VenmoResponseSchema = v.pipe(
  v.intersect([
    v.pipe(
      WalletBaseSchema,
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    v.pipe(
      v.any(),
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    v.pipe(
      v.any(),
      v.description(
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
      ),
    ),
    PayerBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.partial(
            v.object({
              given_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(140)),
                v.description("When the party is a person, the party's given, or first, name."),
              ),
              surname: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(140)),
                v.description(
                  "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
                ),
              ),
            }),
          ),
          v.description('The name of the party.'),
        ),
        phone: v.pipe(
          PhoneWithTypeSchema,
          v.description(
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          ),
        ),
        address: v.pipe(
          v.object({
            address_line_1: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                ),
              ),
            ),
            address_line_2: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                ),
              ),
            ),
            postal_code: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(60)),
                v.description(
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                ),
              ),
            ),
            country_code: CountryCodeSchema,
          }),
          v.description(
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          ),
        ),
      }),
    ),
    v.pipe(
      v.object({}),
      v.description(
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      ),
      v.metadata({ readOnly: true }),
    ),
    v.partial(
      v.object({
        user_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The Venmo username, as chosen by the user.'),
        ),
      }),
    ),
    v.pipe(v.object({}), v.description('Full representation of a Venmo Payment Token.')),
  ]),
  v.metadata({ ref: 'venmo_response' }),
)

export type VenmoResponse = v.InferOutput<typeof VenmoResponseSchema>

export const PaymentSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: CardResponseSchema,
        paypal: PaypalWalletResponseSchema,
        venmo: VenmoResponseSchema,
        apple_pay: ApplePayPaymentTokenResponseSchema,
      }),
    ),
    v.description('The vaulted payment method details.'),
  ),
  v.metadata({ ref: 'payment_source' }),
)

export type PaymentSource = v.InferOutput<typeof PaymentSourceSchema>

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

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(32)),
    v.description('An array of related [HATEOAS links](/api/rest/responses/#hateoas).'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const PaymentTokenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(VaultIdSchema, v.description('The PayPal-generated ID for the vault token.')),
        customer: v.pipe(
          CustomerSchema,
          v.description("Customer in merchant's or partner's system of records."),
        ),
        payment_source: PaymentSourceSchema,
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('Full representation of a saved payment token.'),
  ),
  v.metadata({ ref: 'payment_token_response' }),
)

export type PaymentTokenResponse = v.InferOutput<typeof PaymentTokenResponseSchema>

export const PaymentTokenResponseListSchema = v.pipe(
  v.pipe(v.array(PaymentTokenResponseSchema), v.minLength(0), v.maxLength(64)),
  v.metadata({ ref: 'payment_token_response_list' }),
)

export type PaymentTokenResponseList = v.InferOutput<typeof PaymentTokenResponseListSchema>

export const CustomerVaultPaymentTokensResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('Total number of items.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          v.description('Total number of pages.'),
        ),
        customer: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                MerchantPartnerCustomerIdSchema,
                v.description(
                  "The unique ID for a customer in merchant's or partner's system of records.",
                ),
              ),
              merchant_customer_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(64),
                ),
                v.description(
                  'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
                ),
              ),
            }),
          ),
          v.description(
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
          ),
        ),
        payment_tokens: PaymentTokenResponseListSchema,
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('Collection of payment tokens saved for a given customer.'),
  ),
  v.metadata({ ref: 'customer_vault_payment_tokens_response' }),
)

export type CustomerVaultPaymentTokensResponse = v.InferOutput<
  typeof CustomerVaultPaymentTokensResponseSchema
>

export const DefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(4)),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'definitions-link_description_list' }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const NetworkTransactionReferenceRequestSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'network_transaction_reference_request' }),
)

export type NetworkTransactionReferenceRequest = v.InferOutput<
  typeof NetworkTransactionReferenceRequestSchema
>

export const TokenIdRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The PayPal-generated ID for the token.'),
      ),
      type: v.pipe(
        v.literal('SETUP_TOKEN'),
        v.description('The tokenization method that generated the ID.'),
      ),
    }),
    v.description('The Tokenized Payment Source representing a Request to Vault a Token.'),
  ),
  v.metadata({ ref: 'token_id_request' }),
)

export type TokenIdRequest = v.InferOutput<typeof TokenIdRequestSchema>

export const DefinitionsPaymentSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^.{1,300}$/), v.minCodePoints(1), v.maxCodePoints(300)),
                v.description("The card holder's name as it appears on the card."),
              ),
              number: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9]{13,19}$/),
                  v.minCodePoints(13),
                  v.maxCodePoints(19),
                ),
                v.description('The primary account number (PAN) for the payment card.'),
              ),
              expiry: v.pipe(
                DateYearMonthSchema,
                v.description(
                  'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
                ),
              ),
              security_code: v.pipe(
                v.pipe(v.string(), v.regex(/^[0-9]{3,4}$/), v.minCodePoints(3), v.maxCodePoints(4)),
                v.description(
                  'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
                ),
              ),
              brand: v.pipe(
                CardBrandSchema,
                v.description('The card brand or network. Typically used in the response.'),
              ),
              billing_address: v.pipe(
                v.object({
                  address_line_1: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                      ),
                    ),
                  ),
                  address_line_2: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(300)),
                      v.description(
                        'The second line of the address, for example, a suite or apartment number.',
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
                        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                      ),
                    ),
                  ),
                  postal_code: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(60)),
                      v.description(
                        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                      ),
                    ),
                  ),
                  country_code: CountryCodeSchema,
                }),
                v.description(
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                ),
              ),
              network_transaction_reference: NetworkTransactionReferenceRequestSchema,
            }),
          ),
          v.description('A Resource representing a request to vault a Card.'),
        ),
        token: TokenIdRequestSchema,
      }),
    ),
    v.description('The payment method to vault with the instrument details.'),
  ),
  v.metadata({ ref: 'definitions-payment_source' }),
)

export type DefinitionsPaymentSource = v.InferOutput<typeof DefinitionsPaymentSourceSchema>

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
      links: v.optional(DefinitionsLinkDescriptionListSchema),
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

export const ErrorDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.array(LinkDescriptionSchema),
    v.description(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'error_definitions-link_description_list' }),
)

export type ErrorDefinitionsLinkDescriptionList = v.InferOutput<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The human-readable, unique name of the error.')),
      message: v.pipe(v.string(), v.description('The message that describes the error.')),
      debug_id: v.pipe(
        v.string(),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      details: v.optional(ErrorDetailsListSchema),
      links: v.optional(ErrorDefinitionsLinkDescriptionListSchema),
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

export const LanguageSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
      v.minCodePoints(2),
      v.maxCodePoints(10),
    ),
    v.description(
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
    ),
  ),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const VaultInstructionSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist(['ON_CREATE_PAYMENT_TOKENS', 'ON_PAYER_APPROVAL']),
      'ON_CREATE_PAYMENT_TOKENS',
    ),
    v.description('Vault Instruction on action to be performed after a successful payer approval.'),
  ),
  v.metadata({ ref: 'vault_instruction' }),
)

export type VaultInstruction = v.InferOutput<typeof VaultInstructionSchema>

export const ExperienceContextSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      ),
      locale: v.optional(
        v.pipe(
          LanguageSchema,
          v.description(
            'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
          ),
        ),
      ),
      return_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description(
            'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
          ),
        ),
      ),
      cancel_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description(
            'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
          ),
        ),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description('The shipping preference. This only applies to PayPal payment source.'),
      ),
      vault_instruction: v.optional(
        v.pipe(
          VaultInstructionSchema,
          v.description(
            'Vault Instruction on action to be performed after a successful payer approval.',
          ),
        ),
      ),
    }),
    v.description('Customizes the Vault creation flow experience for your customers.'),
  ),
  v.metadata({ ref: 'experience_context' }),
)

export type ExperienceContext = v.InferOutput<typeof ExperienceContextSchema>

export const OneTimeChargesSchema = v.pipe(
  v.pipe(
    v.object({
      setup_fee: v.optional(
        v.pipe(MoneySchema, v.description('The setup fee for the recurring plan.')),
      ),
      shipping_amount: v.optional(
        v.pipe(MoneySchema, v.description('The shipping amount due at the time of checkout.')),
      ),
      taxes: v.optional(
        v.pipe(MoneySchema, v.description('The taxes due at the time of checkout.')),
      ),
      product_price: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The product price for any one-time product purchased at the time of checkout.',
          ),
        ),
      ),
      subtotal: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The subtotal at the time of checkout. This is calculated by using the formula x + y + z where x is first-recurring-charge, y is setup-fee and z is item-price.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      total_amount: v.pipe(
        MoneySchema,
        v.description(
          'The total amount at the time of checkout. This is calculated by using the formula x + y + z where x is subtotal, y is shipping-amount and z is taxes.',
        ),
      ),
    }),
    v.description('The one-time charge info at the time of checkout.'),
  ),
  v.metadata({ ref: 'one_time_charges' }),
)

export type OneTimeCharges = v.InferOutput<typeof OneTimeChargesSchema>

export const PaymentTokenRequestSchema = v.pipe(
  v.pipe(
    v.object({
      customer: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                MerchantPartnerCustomerIdSchema,
                v.description(
                  "The unique ID for a customer in merchant's or partner's system of records.",
                ),
              ),
              merchant_customer_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(64),
                ),
                v.description(
                  'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
                ),
              ),
            }),
          ),
          v.description(
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
          ),
        ),
      ),
      payment_source: DefinitionsPaymentSourceSchema,
    }),
    v.description(
      'Payment Token Request where the `source` defines the type of instrument to be stored.',
    ),
  ),
  v.metadata({ ref: 'payment_token_request' }),
)

export type PaymentTokenRequest = v.InferOutput<typeof PaymentTokenRequestSchema>

export const PaymentTokenStatusSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist(['CREATED', 'PAYER_ACTION_REQUIRED', 'APPROVED', 'VAULTED', 'TOKENIZED']),
      'CREATED',
    ),
    v.description('The status of the payment token.'),
  ),
  v.metadata({ ref: 'payment_token_status' }),
)

export type PaymentTokenStatus = v.InferOutput<typeof PaymentTokenStatusSchema>

export const ProductOverrideSchema = v.pipe(v.any(), v.metadata({ ref: 'product_override' }))

export type ProductOverride = v.InferOutput<typeof ProductOverrideSchema>

export const PlanSchema = v.pipe(
  v.pipe(
    v.object({
      billing_cycles: BillingCycleListSchema,
      product: v.optional(
        v.pipe(
          ProductOverrideSchema,
          v.description('Product details associated with any one-time product purchase.'),
        ),
      ),
      one_time_charges: v.pipe(
        OneTimeChargesSchema,
        v.description('Price and currency for any one-time charges due at plan signup.'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9() +',.:-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description('Name of the recurring plan.'),
        ),
      ),
    }),
    v.description('The merchant level Recurring Billing plan metadata for the Billing Agreement.'),
  ),
  v.metadata({ ref: 'plan' }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const PaypalWalletRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      WalletBaseSchema,
      v.partial(
        v.object({ billing_plan: PlanSchema, experience_context: ExperienceContextSchema }),
      ),
    ]),
    v.description('A resource representing a request to vault PayPal Wallet.'),
  ),
  v.metadata({ ref: 'paypal_wallet_request' }),
)

export type PaypalWalletRequest = v.InferOutput<typeof PaypalWalletRequestSchema>

export const VenmoRequestSchema = v.pipe(
  v.intersect([
    WalletBaseSchema,
    v.partial(
      v.object({
        experience_context: v.pipe(
          v.object({
            brand_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(300)),
                v.description(
                  'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
                ),
              ),
            ),
            shipping_preference: v.pipe(
              v.optional(
                v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
                'GET_FROM_FILE',
              ),
              v.description('The shipping preference. This only applies to PayPal payment source.'),
            ),
            vault_instruction: v.optional(
              v.pipe(
                VaultInstructionSchema,
                v.description(
                  'Vault Instruction on action to be performed after a successful payer approval.',
                ),
              ),
            ),
          }),
          v.description('Customizes the Vault creation flow experience for your customers.'),
        ),
      }),
    ),
    v.pipe(v.object({}), v.description('A resource representing a request to vault Venmo.')),
  ]),
  v.metadata({ ref: 'venmo_request' }),
)

export type VenmoRequest = v.InferOutput<typeof VenmoRequestSchema>

export const SetupTokenRequestSchema = v.pipe(
  v.pipe(
    v.object({
      customer: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                MerchantPartnerCustomerIdSchema,
                v.description(
                  "The unique ID for a customer in merchant's or partner's system of records.",
                ),
              ),
              merchant_customer_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(64),
                ),
                v.description(
                  'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
                ),
              ),
            }),
          ),
          v.description(
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
          ),
        ),
      ),
      payment_source: v.pipe(
        v.partial(
          v.object({
            card: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^.{1,300}$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(300),
                    ),
                    v.description("The card holder's name as it appears on the card."),
                  ),
                  number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9]{13,19}$/),
                      v.minCodePoints(13),
                      v.maxCodePoints(19),
                    ),
                    v.description('The primary account number (PAN) for the payment card.'),
                  ),
                  expiry: v.pipe(
                    DateYearMonthSchema,
                    v.description(
                      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
                    ),
                  ),
                  security_code: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9]{3,4}$/),
                      v.minCodePoints(3),
                      v.maxCodePoints(4),
                    ),
                    v.description(
                      'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
                    ),
                  ),
                  brand: v.pipe(
                    CardBrandSchema,
                    v.description('The card brand or network. Typically used in the response.'),
                  ),
                  billing_address: v.pipe(
                    v.object({
                      address_line_1: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(300)),
                          v.description(
                            'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                          ),
                        ),
                      ),
                      address_line_2: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(300)),
                          v.description(
                            'The second line of the address, for example, a suite or apartment number.',
                          ),
                        ),
                      ),
                      admin_area_2: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(120)),
                          v.description(
                            'A city, town, or village. Smaller than `admin_area_level_1`.',
                          ),
                        ),
                      ),
                      admin_area_1: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(300)),
                          v.description(
                            'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                          ),
                        ),
                      ),
                      postal_code: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(60)),
                          v.description(
                            'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                          ),
                        ),
                      ),
                      country_code: CountryCodeSchema,
                    }),
                    v.description(
                      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                    ),
                  ),
                  verification_method: v.pipe(
                    CardVerificationMethodSchema,
                    v.description(
                      'The API caller can opt in to verify the payment token through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
                    ),
                  ),
                  experience_context: v.pipe(
                    v.partial(
                      v.object({
                        brand_name: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^.*$/),
                            v.minCodePoints(1),
                            v.maxCodePoints(300),
                          ),
                          v.description(
                            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
                          ),
                        ),
                        locale: v.pipe(
                          LanguageSchema,
                          v.description(
                            'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
                          ),
                        ),
                        return_url: v.pipe(
                          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(4000)),
                          v.description(
                            'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                          ),
                        ),
                        cancel_url: v.pipe(
                          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(4000)),
                          v.description(
                            'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                          ),
                        ),
                        vault_instruction: v.pipe(
                          VaultInstructionSchema,
                          v.description(
                            'Vault Instruction on action to be performed after a successful payer approval.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Customizes the Vault creation flow experience for your customers.',
                    ),
                  ),
                  network_transaction_reference: NetworkTransactionReferenceRequestSchema,
                }),
              ),
              v.description('A Resource representing a request to vault a Card.'),
            ),
            paypal: PaypalWalletRequestSchema,
            venmo: VenmoRequestSchema,
            token: TokenIdRequestSchema,
          }),
        ),
        v.description('The payment method to vault with the instrument details.'),
      ),
    }),
    v.description(
      'Setup Token Request where the `source` defines the type of instrument to be stored.',
    ),
  ),
  v.metadata({ ref: 'setup_token_request' }),
)

export type SetupTokenRequest = v.InferOutput<typeof SetupTokenRequestSchema>

export const SetupTokenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(VaultIdSchema, v.description('The PayPal-generated ID for the vault token.')),
        customer: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                MerchantPartnerCustomerIdSchema,
                v.description(
                  "The unique ID for a customer in merchant's or partner's system of records.",
                ),
              ),
              merchant_customer_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(64),
                ),
                v.description(
                  'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
                ),
              ),
            }),
          ),
          v.description(
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
          ),
        ),
        status: v.pipe(PaymentTokenStatusSchema, v.description('The status of the payment token.')),
        payment_source: v.pipe(
          v.partial(
            v.object({
              card: v.intersect([
                CardResponseEntitySchema,
                v.partial(v.object({})),
                v.pipe(
                  v.object({}),
                  v.description(
                    'Full representation of a Card Payment Token including network token.',
                  ),
                ),
              ]),
              paypal: PaypalWalletResponseSchema,
              venmo: VenmoResponseSchema,
            }),
          ),
          v.description('The setup payment method details.'),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('Minimal representation of a cached setup token.'),
  ),
  v.metadata({ ref: 'setup_token_response' }),
)

export type SetupTokenResponse = v.InferOutput<typeof SetupTokenResponseSchema>

export const PaypalRequestIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
)
export const CustomerIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(5),
      ),
      '5',
    ),
    v.metadata({ default: 5 }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const IdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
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
