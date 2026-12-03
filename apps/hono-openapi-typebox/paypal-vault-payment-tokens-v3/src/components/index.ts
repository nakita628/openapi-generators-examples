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

export const AccountIdSchema = Type.String({
  ref: 'account_id',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description: 'The account identifier for a PayPal account.',
})

export type AccountId = Static<typeof AccountIdSchema>

export const CardTypeSchema = Type.Union(
  [
    Type.Literal('CREDIT'),
    Type.Literal('DEBIT'),
    Type.Literal('PREPAID'),
    Type.Literal('STORE'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'card_type', description: 'Type of card. i.e Credit, Debit and so on.' },
)

export type CardType = Static<typeof CardTypeSchema>

export const CardBrandSchema = Type.Union(
  [
    Type.Literal('VISA'),
    Type.Literal('MASTERCARD'),
    Type.Literal('DISCOVER'),
    Type.Literal('AMEX'),
    Type.Literal('SOLO'),
    Type.Literal('JCB'),
    Type.Literal('STAR'),
    Type.Literal('DELTA'),
    Type.Literal('SWITCH'),
    Type.Literal('MAESTRO'),
    Type.Literal('CB_NATIONALE'),
    Type.Literal('CONFIGOGA'),
    Type.Literal('CONFIDIS'),
    Type.Literal('ELECTRON'),
    Type.Literal('CETELEM'),
    Type.Literal('CHINA_UNION_PAY'),
    Type.Literal('DINERS'),
    Type.Literal('ELO'),
    Type.Literal('HIPER'),
    Type.Literal('HIPERCARD'),
    Type.Literal('RUPAY'),
    Type.Literal('GE'),
    Type.Literal('SYNCHRONY'),
    Type.Literal('EFTPOS'),
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  },
)

export type CardBrand = Static<typeof CardBrandSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const ApplePayPaymentTokenResponseSchema = Type.Object(
  {
    card: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '^.{1,300}$',
              minLength: 1,
              maxLength: 300,
              description: "The card holder's name as it appears on the card.",
            }),
          ),
          last_digits: Type.Optional(
            Type.String({
              pattern: '^[0-9]{2,4}$',
              minLength: 2,
              maxLength: 4,
              description: 'The last digits of the payment card.',
              readOnly: true,
            }),
          ),
          type: Type.Optional(CardTypeSchema),
          brand: Type.Optional(CardBrandSchema),
          billing_address: Type.Optional(
            Type.Object(
              {
                address_line_1: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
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
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: Type.Optional(
                  Type.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
        },
        {
          description:
            'The payment card to be used to fund a payment. Can be a credit or debit card.',
        },
      ),
    ),
  },
  {
    ref: 'apple_pay_payment_token_response',
    description: 'A resource representing a response for Apple Pay.',
  },
)

export type ApplePayPaymentTokenResponse = Static<typeof ApplePayPaymentTokenResponseSchema>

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

export const PricingSchemeSchema = Type.Object(
  {
    price: Type.Optional(MoneySchema),
    pricing_model: Type.Union(
      [Type.Literal('FIXED'), Type.Literal('VARIABLE'), Type.Literal('AUTO_RELOAD')],
      { description: 'The pricing model for the billing cycle.' },
    ),
    reload_threshold_amount: Type.Optional(MoneySchema),
  },
  { ref: 'pricing_scheme', description: 'The pricing scheme details.' },
)

export type PricingScheme = Static<typeof PricingSchemeSchema>

export const FrequencySchema = Type.Any({ ref: 'frequency' })

export type Frequency = Static<typeof FrequencySchema>

export const DateNoTimeSchema = Type.String({
  ref: 'date_no_time',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Static<typeof DateNoTimeSchema>

export const BillingCycleSchema = Type.Object(
  {
    tenure_type: Type.Union([Type.Literal('REGULAR'), Type.Literal('TRIAL')], {
      description:
        'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
    }),
    pricing_scheme: Type.Optional(PricingSchemeSchema),
    frequency: Type.Optional(FrequencySchema),
    total_cycles: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
    sequence: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3,
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        default: 1,
      }),
    ),
    start_date: Type.Optional(DateNoTimeSchema),
  },
  {
    ref: 'billing_cycle',
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  },
)

export type BillingCycle = Static<typeof BillingCycleSchema>

export const BillingCycleListSchema = Type.Array(BillingCycleSchema, {
  ref: 'billing_cycle_list',
  minItems: 1,
  maxItems: 3,
  description:
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
})

export type BillingCycleList = Static<typeof BillingCycleListSchema>

export const CountryCode2Schema = Type.String({
  ref: 'country_code-2',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Static<typeof CountryCode2Schema>

export const ProductsSchema = Type.String({
  ref: 'products',
  minLength: 1,
  maxLength: 255,
  description: 'This value provides the category of the BIN.',
})

export type Products = Static<typeof ProductsSchema>

export const ProductsListSchema = Type.Array(ProductsSchema, {
  ref: 'products_list',
  minItems: 1,
  maxItems: 256,
  description:
    'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
})

export type ProductsList = Static<typeof ProductsListSchema>

export const BinDetailsSchema = Type.Object(
  {
    bin: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 25,
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      }),
    ),
    issuing_bank: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The issuer of the card instrument.',
      }),
    ),
    bin_country_code: Type.Optional(CountryCode2Schema),
    products: Type.Optional(ProductsListSchema),
  },
  {
    ref: 'bin_details',
    description: 'Bank Identification Number (BIN) details used to fund a payment.',
  },
)

export type BinDetails = Static<typeof BinDetailsSchema>

export const DateYearMonthSchema = Type.String({
  ref: 'date_year_month',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export type DateYearMonth = Static<typeof DateYearMonthSchema>

export const CardVerificationStatusSchema = Type.Union(
  [Type.Literal('VERIFIED'), Type.Literal('FAILED')],
  { ref: 'card_verification_status', description: 'Verification status of Card.' },
)

export type CardVerificationStatus = Static<typeof CardVerificationStatusSchema>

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

export const CardVerificationDetailsSchema = Type.Object(
  {
    network_transaction_id: Type.Optional(
      Type.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 1,
        maxLength: 1024,
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      }),
    ),
    network: Type.Optional(CardBrandSchema),
    time: Type.Optional(DateTimeSchema),
    amount: Type.Optional(MoneySchema),
    processor_response: Type.Optional(
      Type.Object(
        {
          avs_code: Type.Optional(
            Type.Union(
              [
                Type.Literal('A'),
                Type.Literal('B'),
                Type.Literal('C'),
                Type.Literal('D'),
                Type.Literal('E'),
                Type.Literal('F'),
                Type.Literal('G'),
                Type.Literal('I'),
                Type.Literal('M'),
                Type.Literal('N'),
                Type.Literal('P'),
                Type.Literal('R'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('W'),
                Type.Literal('X'),
                Type.Literal('Y'),
                Type.Literal('Z'),
                Type.Literal('Null'),
                Type.Literal('0'),
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
              ],
              {
                description:
                  'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
                readOnly: true,
              },
            ),
          ),
          cvv_code: Type.Optional(
            Type.Union(
              [
                Type.Literal('E'),
                Type.Literal('I'),
                Type.Literal('M'),
                Type.Literal('N'),
                Type.Literal('P'),
                Type.Literal('S'),
                Type.Literal('U'),
                Type.Literal('X'),
                Type.Literal('All others'),
                Type.Literal('0'),
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
              ],
              {
                description:
                  'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
                readOnly: true,
              },
            ),
          ),
        },
        {
          description:
            'The processor response information for payment requests, such as direct credit card transactions.',
        },
      ),
    ),
    three_d_secure: Type.Optional(
      Type.Any({
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the 3D secure authentication data in the 'three_d_secure' object under the 'authentication_result' object instead of the 'verification' object.",
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'card_verification_details',
    description:
      'Card Verification details including the authorization details and 3D SECURE details.',
  },
)

export type CardVerificationDetails = Static<typeof CardVerificationDetailsSchema>

export const NetworkTransactionReferenceEntitySchema = Type.Object(
  {
    id: Type.String({
      pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
      minLength: 9,
      maxLength: 36,
      description:
        'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    }),
    date: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
      }),
    ),
    network: Type.Optional(CardBrandSchema),
    time: Type.Optional(DateTimeSchema),
  },
  {
    ref: 'network_transaction_reference_entity',
    description: 'Previous network transaction reference including id and network.',
  },
)

export type NetworkTransactionReferenceEntity = Static<
  typeof NetworkTransactionReferenceEntitySchema
>

export const NetworkTransactionReferenceResponseSchema = NetworkTransactionReferenceEntitySchema

export type NetworkTransactionReferenceResponse = Static<
  typeof NetworkTransactionReferenceResponseSchema
>

export const ParesStatusSchema = Type.Union(
  [
    Type.Literal('Y'),
    Type.Literal('N'),
    Type.Literal('U'),
    Type.Literal('A'),
    Type.Literal('C'),
    Type.Literal('R'),
    Type.Literal('D'),
    Type.Literal('I'),
  ],
  {
    ref: 'pares_status',
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  },
)

export type ParesStatus = Static<typeof ParesStatusSchema>

export const EnrolledSchema = Type.Union(
  [Type.Literal('Y'), Type.Literal('N'), Type.Literal('U'), Type.Literal('B')],
  { ref: 'enrolled', description: 'Status of Authentication eligibility.' },
)

export type Enrolled = Static<typeof EnrolledSchema>

export const ThreeDSecureAuthenticationResponseSchema = Type.Object(
  {
    authentication_status: Type.Optional(ParesStatusSchema),
    enrollment_status: Type.Optional(EnrolledSchema),
  },
  {
    ref: 'three_d_secure_authentication_response',
    description: 'Results of 3D Secure Authentication.',
  },
)

export type ThreeDSecureAuthenticationResponse = Static<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const ThreeDSecureAuthenticationResponse2Schema = Type.Intersect(
  [
    ThreeDSecureAuthenticationResponseSchema,
    Type.Object({
      authentication_id: Type.Optional(
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          minLength: 1,
          maxLength: 255,
          description:
            'The externally received 3ds authentication id, to be returned in card detokenization response.',
        }),
      ),
    }),
  ],
  {
    ref: 'three_d_secure_authentication_response-2',
    description: 'Results of 3D Secure Authentication.',
  },
)

export type ThreeDSecureAuthenticationResponse2 = Static<
  typeof ThreeDSecureAuthenticationResponse2Schema
>

export const CardResponseEntitySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z ]+$',
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '[0-9]{2,}',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: Type.Optional(CardBrandSchema),
    expiry: Type.Optional(DateYearMonthSchema),
    billing_address: Type.Optional(
      Type.Object(
        {
          address_line_1: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'The second line of the address, for example, a suite or apartment number.',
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
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: Type.Optional(
            Type.String({
              maxLength: 60,
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
          id: Type.Optional(
            Type.String({
              pattern: '^[0-9A-Za-z-_]+$',
              minLength: 1,
              maxLength: 36,
              description: 'The resource ID of the address.',
            }),
          ),
        },
        { description: 'Address request details.' },
      ),
    ),
    verification_status: Type.Optional(CardVerificationStatusSchema),
    verification: Type.Optional(CardVerificationDetailsSchema),
    network_transaction_reference: Type.Optional(NetworkTransactionReferenceResponseSchema),
    authentication_result: Type.Optional(
      Type.Object(
        { three_d_secure: Type.Optional(ThreeDSecureAuthenticationResponse2Schema) },
        { description: 'Results of Authentication such as 3D Secure.' },
      ),
    ),
    bin_details: Type.Optional(BinDetailsSchema),
    type: Type.Optional(CardTypeSchema),
  },
  { ref: 'card_response_entity', description: 'Full representation of a Card Payment Token.' },
)

export type CardResponseEntity = Static<typeof CardResponseEntitySchema>

export const NetworkTokenEntitySchema = Type.Any({ ref: 'network_token_entity' })

export type NetworkTokenEntity = Static<typeof NetworkTokenEntitySchema>

export const CardResponseSchema = Type.Intersect(
  [
    CardResponseEntitySchema,
    Type.Object({ network_token: Type.Optional(NetworkTokenEntitySchema) }),
  ],
  {
    ref: 'card_response',
    description: 'Full representation of a Card Payment Token including network token.',
  },
)

export type CardResponse = Static<typeof CardResponseSchema>

export const CardVerificationMethodSchema = Type.Union(
  [Type.Literal('SCA_WHEN_REQUIRED'), Type.Literal('SCA_ALWAYS')],
  { ref: 'card_verification_method', description: 'The verification method of the card.' },
)

export type CardVerificationMethod = Static<typeof CardVerificationMethodSchema>

export const MerchantPartnerCustomerIdSchema = Type.String({
  ref: 'merchant_partner_customer_id',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  description: 'The unique ID for a customer generated by PayPal.',
})

export type MerchantPartnerCustomerId = Static<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = Type.Object(
  {
    id: Type.Optional(MerchantPartnerCustomerIdSchema),
    merchant_customer_id: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      }),
    ),
  },
  {
    ref: 'customer',
    description:
      'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  },
)

export type Customer = Static<typeof CustomerSchema>

export const VaultIdSchema = Type.String({
  ref: 'vault_id',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 36,
  description: 'The PayPal-generated ID for the vault token.',
})

export type VaultId = Static<typeof VaultIdSchema>

export const WalletBaseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description:
          'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
      }),
    ),
    usage_pattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMMEDIATE'),
          Type.Literal('DEFERRED'),
          Type.Literal('RECURRING_PREPAID'),
          Type.Literal('RECURRING_POSTPAID'),
          Type.Literal('THRESHOLD_PREPAID'),
          Type.Literal('THRESHOLD_POSTPAID'),
          Type.Literal('UNSCHEDULED_POSTPAID'),
          Type.Literal('UNSCHEDULED_PREPAID'),
          Type.Literal('SUBSCRIPTION_PREPAID'),
          Type.Literal('SUBSCRIPTION_POSTPAID'),
          Type.Literal('INSTALLMENT_POSTPAID'),
          Type.Literal('INSTALLMENT_PREPAID'),
        ],
        { description: 'Expected business/charge model for the billing agreement.' },
      ),
    ),
    shipping: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.Object(
              {
                full_name: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description: "When the party is a person, the party's full name.",
                  }),
                ),
              },
              { description: 'The name of the party.' },
            ),
          ),
          phone_number: Type.Optional(
            Type.Object(
              {
                country_code: Type.String({
                  pattern: '^[0-9]{1,3}?$',
                  minLength: 1,
                  maxLength: 3,
                  description:
                    'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                }),
                national_number: Type.String({
                  pattern: '^[0-9]{1,14}?$',
                  minLength: 1,
                  maxLength: 14,
                  description:
                    'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                }),
              },
              {
                description:
                  'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
              },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('SHIPPING'),
                Type.Literal('PICKUP_IN_PERSON'),
                Type.Literal('PICKUP_IN_STORE'),
                Type.Literal('PICKUP_FROM_PERSON'),
              ],
              {
                description:
                  'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
              },
            ),
          ),
          address: Type.Optional(
            Type.Object(
              {
                address_line_1: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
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
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: Type.Optional(
                  Type.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
        },
        { description: 'The shipping details.' },
      ),
    ),
    permit_multiple_payment_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
        default: false,
      }),
    ),
    usage_type: Type.Optional(
      Type.Union([Type.Literal('MERCHANT'), Type.Literal('PLATFORM')], {
        description: 'The usage type associated with a digital wallet payment token.',
      }),
    ),
    customer_type: Type.Optional(
      Type.Union([Type.Literal('CONSUMER'), Type.Literal('BUSINESS')], {
        description:
          'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      }),
    ),
  },
  {
    ref: 'wallet_base',
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  },
)

export type WalletBase = Static<typeof WalletBaseSchema>

export const EmailSchema = Type.String({
  ref: 'email',
  pattern:
    "(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])",
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type Email = Static<typeof EmailSchema>

export const PayerBaseSchema = Type.Object(
  { email_address: Type.Optional(EmailSchema), payer_id: Type.Optional(AccountIdSchema) },
  {
    ref: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export type PayerBase = Static<typeof PayerBaseSchema>

export const PhoneTypeSchema = Type.Union(
  [
    Type.Literal('FAX'),
    Type.Literal('HOME'),
    Type.Literal('MOBILE'),
    Type.Literal('OTHER'),
    Type.Literal('PAGER'),
  ],
  { ref: 'phone_type', description: 'The phone type.' },
)

export type PhoneType = Static<typeof PhoneTypeSchema>

export const PhoneWithTypeSchema = Type.Object(
  {
    phone_type: Type.Optional(PhoneTypeSchema),
    phone_number: Type.Object(
      {
        national_number: Type.String({
          pattern: '^[0-9]{1,14}?$',
          minLength: 1,
          maxLength: 14,
          description:
            'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        }),
      },
      {
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      },
    ),
  },
  { ref: 'phone_with_type', description: 'The phone information.' },
)

export type PhoneWithType = Static<typeof PhoneWithTypeSchema>

export const PhoneSchema = Type.Object(
  {
    country_code: Type.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    ref: 'phone',
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const PaypalWalletResponseSchema = Type.Intersect(
  [
    WalletBaseSchema,
    Type.Any({
      description:
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
    }),
    Type.Any({
      description:
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
    }),
    PayerBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.Object(
          {
            given_name: Type.Optional(
              Type.String({
                maxLength: 140,
                description: "When the party is a person, the party's given, or first, name.",
              }),
            ),
            surname: Type.Optional(
              Type.String({
                maxLength: 140,
                description:
                  "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              }),
            ),
          },
          { description: 'The name of the party.' },
        ),
      ),
      phone: Type.Optional(PhoneWithTypeSchema),
      address: Type.Optional(
        Type.Object(
          {
            address_line_1: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              }),
            ),
            address_line_2: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              }),
            ),
            postal_code: Type.Optional(
              Type.String({
                maxLength: 60,
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              }),
            ),
            country_code: CountryCodeSchema,
          },
          {
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          },
        ),
      ),
    }),
    Type.Object(
      {},
      {
        description:
          'The customer who approves and pays for the order. The customer is also known as the payer.',
        readOnly: true,
      },
    ),
    Type.Object({
      account_id: Type.Optional(AccountIdSchema),
      phone_number: Type.Optional(PhoneSchema),
    }),
    Type.Object({}, { description: 'Full representation of a PayPal Payment Token.' }),
  ],
  { ref: 'paypal_wallet_response' },
)

export type PaypalWalletResponse = Static<typeof PaypalWalletResponseSchema>

export const VenmoResponseSchema = Type.Intersect(
  [
    WalletBaseSchema,
    Type.Any({
      description:
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
    }),
    Type.Any({
      description:
        'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
    }),
    PayerBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.Object(
          {
            given_name: Type.Optional(
              Type.String({
                maxLength: 140,
                description: "When the party is a person, the party's given, or first, name.",
              }),
            ),
            surname: Type.Optional(
              Type.String({
                maxLength: 140,
                description:
                  "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
              }),
            ),
          },
          { description: 'The name of the party.' },
        ),
      ),
      phone: Type.Optional(PhoneWithTypeSchema),
      address: Type.Optional(
        Type.Object(
          {
            address_line_1: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              }),
            ),
            address_line_2: Type.Optional(
              Type.String({
                maxLength: 300,
                description:
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              }),
            ),
            postal_code: Type.Optional(
              Type.String({
                maxLength: 60,
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              }),
            ),
            country_code: CountryCodeSchema,
          },
          {
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          },
        ),
      ),
    }),
    Type.Object(
      {},
      {
        description:
          'The customer who approves and pays for the order. The customer is also known as the payer.',
        readOnly: true,
      },
    ),
    Type.Object({
      user_name: Type.Optional(
        Type.String({
          pattern: '^[-a-zA-Z0-9_]*$',
          minLength: 1,
          maxLength: 50,
          description: 'The Venmo username, as chosen by the user.',
        }),
      ),
    }),
    Type.Object({}, { description: 'Full representation of a Venmo Payment Token.' }),
  ],
  { ref: 'venmo_response' },
)

export type VenmoResponse = Static<typeof VenmoResponseSchema>

export const PaymentSourceSchema = Type.Object(
  {
    card: Type.Optional(CardResponseSchema),
    paypal: Type.Optional(PaypalWalletResponseSchema),
    venmo: Type.Optional(VenmoResponseSchema),
    apple_pay: Type.Optional(ApplePayPaymentTokenResponseSchema),
  },
  { ref: 'payment_source', description: 'The vaulted payment method details.' },
)

export type PaymentSource = Static<typeof PaymentSourceSchema>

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

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  minItems: 1,
  maxItems: 32,
  description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const PaymentTokenResponseSchema = Type.Object(
  {
    id: Type.Optional(VaultIdSchema),
    customer: Type.Optional(CustomerSchema),
    payment_source: Type.Optional(PaymentSourceSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'payment_token_response', description: 'Full representation of a saved payment token.' },
)

export type PaymentTokenResponse = Static<typeof PaymentTokenResponseSchema>

export const PaymentTokenResponseListSchema = Type.Array(PaymentTokenResponseSchema, {
  ref: 'payment_token_response_list',
  minItems: 0,
  maxItems: 64,
})

export type PaymentTokenResponseList = Static<typeof PaymentTokenResponseListSchema>

export const CustomerVaultPaymentTokensResponseSchema = Type.Object(
  {
    total_items: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 50, description: 'Total number of items.' }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 10, description: 'Total number of pages.' }),
    ),
    customer: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: Type.Optional(
            Type.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_tokens: Type.Optional(PaymentTokenResponseListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'customer_vault_payment_tokens_response',
    description: 'Collection of payment tokens saved for a given customer.',
  },
)

export type CustomerVaultPaymentTokensResponse = Static<
  typeof CustomerVaultPaymentTokensResponseSchema
>

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'definitions-link_description_list',
  minItems: 1,
  maxItems: 4,
  description:
    'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const NetworkTransactionReferenceRequestSchema = Type.Any({
  ref: 'network_transaction_reference_request',
})

export type NetworkTransactionReferenceRequest = Static<
  typeof NetworkTransactionReferenceRequestSchema
>

export const TokenIdRequestSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9A-Za-z_-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The PayPal-generated ID for the token.',
    }),
    type: Type.Literal('SETUP_TOKEN', {
      description: 'The tokenization method that generated the ID.',
    }),
  },
  {
    ref: 'token_id_request',
    description: 'The Tokenized Payment Source representing a Request to Vault a Token.',
  },
)

export type TokenIdRequest = Static<typeof TokenIdRequestSchema>

export const DefinitionsPaymentSourceSchema = Type.Object(
  {
    card: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '^.{1,300}$',
              minLength: 1,
              maxLength: 300,
              description: "The card holder's name as it appears on the card.",
            }),
          ),
          number: Type.Optional(
            Type.String({
              pattern: '^[0-9]{13,19}$',
              minLength: 13,
              maxLength: 19,
              description: 'The primary account number (PAN) for the payment card.',
            }),
          ),
          expiry: Type.Optional(DateYearMonthSchema),
          security_code: Type.Optional(
            Type.String({
              pattern: '^[0-9]{3,4}$',
              minLength: 3,
              maxLength: 4,
              description:
                'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
            }),
          ),
          brand: Type.Optional(CardBrandSchema),
          billing_address: Type.Optional(
            Type.Object(
              {
                address_line_1: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: Type.Optional(
                  Type.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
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
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: Type.Optional(
                  Type.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
          network_transaction_reference: Type.Optional(NetworkTransactionReferenceRequestSchema),
        },
        { description: 'A Resource representing a request to vault a Card.' },
      ),
    ),
    token: Type.Optional(TokenIdRequestSchema),
  },
  {
    ref: 'definitions-payment_source',
    description: 'The payment method to vault with the instrument details.',
  },
)

export type DefinitionsPaymentSource = Static<typeof DefinitionsPaymentSourceSchema>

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
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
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

export const ErrorDefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'error_definitions-link_description_list',
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type ErrorDefinitionsLinkDescriptionList = Static<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = Type.Object(
  {
    name: Type.String({ description: 'The human-readable, unique name of the error.' }),
    message: Type.String({ description: 'The message that describes the error.' }),
    debug_id: Type.String({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    details: Type.Optional(ErrorDetailsListSchema),
    links: Type.Optional(ErrorDefinitionsLinkDescriptionListSchema),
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

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Static<typeof LanguageSchema>

export const VaultInstructionSchema = Type.Optional(
  Type.Union([Type.Literal('ON_CREATE_PAYMENT_TOKENS'), Type.Literal('ON_PAYER_APPROVAL')], {
    ref: 'vault_instruction',
    description: 'Vault Instruction on action to be performed after a successful payer approval.',
    default: 'ON_CREATE_PAYMENT_TOKENS',
  }),
)

export type VaultInstruction = Static<typeof VaultInstructionSchema>

export const ExperienceContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 300,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: Type.Optional(LanguageSchema),
    return_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      }),
    ),
    cancel_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      }),
    ),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description: 'The shipping preference. This only applies to PayPal payment source.',
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    vault_instruction: Type.Optional(VaultInstructionSchema),
  },
  {
    ref: 'experience_context',
    description: 'Customizes the Vault creation flow experience for your customers.',
  },
)

export type ExperienceContext = Static<typeof ExperienceContextSchema>

export const OneTimeChargesSchema = Type.Object(
  {
    setup_fee: Type.Optional(MoneySchema),
    shipping_amount: Type.Optional(MoneySchema),
    taxes: Type.Optional(MoneySchema),
    product_price: Type.Optional(MoneySchema),
    subtotal: Type.Optional(MoneySchema),
    total_amount: MoneySchema,
  },
  { ref: 'one_time_charges', description: 'The one-time charge info at the time of checkout.' },
)

export type OneTimeCharges = Static<typeof OneTimeChargesSchema>

export const PaymentTokenRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: Type.Optional(
            Type.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_source: DefinitionsPaymentSourceSchema,
  },
  {
    ref: 'payment_token_request',
    description:
      'Payment Token Request where the `source` defines the type of instrument to be stored.',
  },
)

export type PaymentTokenRequest = Static<typeof PaymentTokenRequestSchema>

export const PaymentTokenStatusSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('CREATED'),
      Type.Literal('PAYER_ACTION_REQUIRED'),
      Type.Literal('APPROVED'),
      Type.Literal('VAULTED'),
      Type.Literal('TOKENIZED'),
    ],
    {
      ref: 'payment_token_status',
      description: 'The status of the payment token.',
      default: 'CREATED',
    },
  ),
)

export type PaymentTokenStatus = Static<typeof PaymentTokenStatusSchema>

export const ProductOverrideSchema = Type.Any({ ref: 'product_override' })

export type ProductOverride = Static<typeof ProductOverrideSchema>

export const PlanSchema = Type.Object(
  {
    billing_cycles: BillingCycleListSchema,
    product: Type.Optional(ProductOverrideSchema),
    one_time_charges: OneTimeChargesSchema,
    name: Type.Optional(
      Type.String({
        pattern: "^[A-Za-z0-9() +',.:-]+$",
        minLength: 1,
        maxLength: 127,
        description: 'Name of the recurring plan.',
      }),
    ),
  },
  {
    ref: 'plan',
    description: 'The merchant level Recurring Billing plan metadata for the Billing Agreement.',
  },
)

export type Plan = Static<typeof PlanSchema>

export const PaypalWalletRequestSchema = Type.Intersect(
  [
    WalletBaseSchema,
    Type.Object({
      billing_plan: Type.Optional(PlanSchema),
      experience_context: Type.Optional(ExperienceContextSchema),
    }),
  ],
  {
    ref: 'paypal_wallet_request',
    description: 'A resource representing a request to vault PayPal Wallet.',
  },
)

export type PaypalWalletRequest = Static<typeof PaypalWalletRequestSchema>

export const VenmoRequestSchema = Type.Intersect(
  [
    WalletBaseSchema,
    Type.Object({
      experience_context: Type.Optional(
        Type.Object(
          {
            brand_name: Type.Optional(
              Type.String({
                pattern: '^.*$',
                minLength: 1,
                maxLength: 300,
                description:
                  'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
              }),
            ),
            shipping_preference: Type.Optional(
              Type.Union(
                [
                  Type.Literal('GET_FROM_FILE'),
                  Type.Literal('NO_SHIPPING'),
                  Type.Literal('SET_PROVIDED_ADDRESS'),
                ],
                {
                  description:
                    'The shipping preference. This only applies to PayPal payment source.',
                  default: 'GET_FROM_FILE',
                },
              ),
            ),
            vault_instruction: Type.Optional(VaultInstructionSchema),
          },
          { description: 'Customizes the Vault creation flow experience for your customers.' },
        ),
      ),
    }),
    Type.Object({}, { description: 'A resource representing a request to vault Venmo.' }),
  ],
  { ref: 'venmo_request' },
)

export type VenmoRequest = Static<typeof VenmoRequestSchema>

export const SetupTokenRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: Type.Optional(
            Type.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_source: Type.Object(
      {
        card: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.String({
                  pattern: '^.{1,300}$',
                  minLength: 1,
                  maxLength: 300,
                  description: "The card holder's name as it appears on the card.",
                }),
              ),
              number: Type.Optional(
                Type.String({
                  pattern: '^[0-9]{13,19}$',
                  minLength: 13,
                  maxLength: 19,
                  description: 'The primary account number (PAN) for the payment card.',
                }),
              ),
              expiry: Type.Optional(DateYearMonthSchema),
              security_code: Type.Optional(
                Type.String({
                  pattern: '^[0-9]{3,4}$',
                  minLength: 3,
                  maxLength: 4,
                  description:
                    'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
                }),
              ),
              brand: Type.Optional(CardBrandSchema),
              billing_address: Type.Optional(
                Type.Object(
                  {
                    address_line_1: Type.Optional(
                      Type.String({
                        maxLength: 300,
                        description:
                          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                      }),
                    ),
                    address_line_2: Type.Optional(
                      Type.String({
                        maxLength: 300,
                        description:
                          'The second line of the address, for example, a suite or apartment number.',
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
                          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                      }),
                    ),
                    postal_code: Type.Optional(
                      Type.String({
                        maxLength: 60,
                        description:
                          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                      }),
                    ),
                    country_code: CountryCodeSchema,
                  },
                  {
                    description:
                      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                  },
                ),
              ),
              verification_method: Type.Optional(CardVerificationMethodSchema),
              experience_context: Type.Optional(
                Type.Object(
                  {
                    brand_name: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 300,
                        description:
                          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
                      }),
                    ),
                    locale: Type.Optional(LanguageSchema),
                    return_url: Type.Optional(
                      Type.String({
                        format: 'uri',
                        minLength: 1,
                        maxLength: 4000,
                        description:
                          'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                      }),
                    ),
                    cancel_url: Type.Optional(
                      Type.String({
                        format: 'uri',
                        minLength: 1,
                        maxLength: 4000,
                        description:
                          'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                      }),
                    ),
                    vault_instruction: Type.Optional(VaultInstructionSchema),
                  },
                  {
                    description:
                      'Customizes the Vault creation flow experience for your customers.',
                  },
                ),
              ),
              network_transaction_reference: Type.Optional(
                NetworkTransactionReferenceRequestSchema,
              ),
            },
            { description: 'A Resource representing a request to vault a Card.' },
          ),
        ),
        paypal: Type.Optional(PaypalWalletRequestSchema),
        venmo: Type.Optional(VenmoRequestSchema),
        token: Type.Optional(TokenIdRequestSchema),
      },
      { description: 'The payment method to vault with the instrument details.' },
    ),
  },
  {
    ref: 'setup_token_request',
    description:
      'Setup Token Request where the `source` defines the type of instrument to be stored.',
  },
)

export type SetupTokenRequest = Static<typeof SetupTokenRequestSchema>

export const SetupTokenResponseSchema = Type.Object(
  {
    id: Type.Optional(VaultIdSchema),
    customer: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: Type.Optional(
            Type.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    status: Type.Optional(PaymentTokenStatusSchema),
    payment_source: Type.Optional(
      Type.Object(
        {
          card: Type.Optional(
            Type.Intersect([
              CardResponseEntitySchema,
              Type.Object({}),
              Type.Object(
                {},
                {
                  description:
                    'Full representation of a Card Payment Token including network token.',
                },
              ),
            ]),
          ),
          paypal: Type.Optional(PaypalWalletResponseSchema),
          venmo: Type.Optional(VenmoResponseSchema),
        },
        { description: 'The setup payment method details.' },
      ),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'setup_token_response', description: 'Minimal representation of a cached setup token.' },
)

export type SetupTokenResponse = Static<typeof SetupTokenResponseSchema>

export const PaypalRequestIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 1, maxLength: 10000 })),
)
export const CustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 })),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 5,
          () => 'must be <= 5',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 10,
          () => 'must be <= 10',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 })),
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
