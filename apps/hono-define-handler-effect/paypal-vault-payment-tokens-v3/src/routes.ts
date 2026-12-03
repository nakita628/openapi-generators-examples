import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountIdSchema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
).annotate({ description: 'The account identifier for a PayPal account.' })

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const CardTypeSchema = Schema.Literals([
  'CREDIT',
  'DEBIT',
  'PREPAID',
  'STORE',
  'UNKNOWN',
]).annotate({ description: 'Type of card. i.e Credit, Debit and so on.' })

export type CardType = Schema.Schema.Type<typeof CardTypeSchema>

export const CardBrandSchema = Schema.Literals([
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
]).annotate({
  description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
})

export type CardBrand = Schema.Schema.Type<typeof CardBrandSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const ApplePayPaymentTokenResponseSchema = Schema.Struct({
  card: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.{1,300}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({ description: "The card holder's name as it appears on the card." }),
      ),
      last_digits: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9]{2,4}$/),
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 4, {
            expected: 'a string of at most 4 characters',
          }),
        ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
      ),
      type: Schema.optionalKey(CardTypeSchema.annotate({ description: 'The payment card type.' })),
      brand: Schema.optionalKey(
        CardBrandSchema.annotate({
          description: 'The card brand or network. Typically used in the response.',
        }),
      ),
      billing_address: Schema.optionalKey(
        Schema.Struct({
          address_line_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
        }).annotate({
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        }),
      ),
    }).annotate({
      description: 'The payment card to be used to fund a payment. Can be a credit or debit card.',
    }),
  ),
}).annotate({ description: 'A resource representing a response for Apple Pay.' })

export type ApplePayPaymentTokenResponse = Schema.Schema.Type<
  typeof ApplePayPaymentTokenResponseSchema
>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const MoneySchema = Schema.Struct({
  currency_code: CurrencyCodeSchema,
  value: Schema.String.check(
    Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description:
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
  }),
}).annotate({
  description:
    'The currency and amount for a financial transaction, such as a balance or payment due.',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const PricingSchemeSchema = Schema.Struct({
  price: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The price the customer will be charged based on the pricing model',
    }),
  ),
  pricing_model: Schema.Literals(['FIXED', 'VARIABLE', 'AUTO_RELOAD']).annotate({
    description: 'The pricing model for the billing cycle.',
  }),
  reload_threshold_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
    }),
  ),
}).annotate({ description: 'The pricing scheme details.' })

export type PricingScheme = Schema.Schema.Type<typeof PricingSchemeSchema>

export const FrequencySchema = Schema.Unknown

export type Frequency = Schema.Schema.Type<typeof FrequencySchema>

export const DateNoTimeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
  Schema.makeFilter((input) => [...input].length === 10, { expected: 'a string of 10 characters' }),
).annotate({
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Schema.Schema.Type<typeof DateNoTimeSchema>

export const BillingCycleSchema = Schema.Struct({
  tenure_type: Schema.Literals(['REGULAR', 'TRIAL']).annotate({
    description:
      'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
  }),
  pricing_scheme: Schema.optionalKey(
    PricingSchemeSchema.annotate({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }),
  ),
  frequency: Schema.optionalKey(
    FrequencySchema.annotate({ description: 'The frequency details for this billing cycle.' }),
  ),
  total_cycles: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
    }),
  sequence: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
  start_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({
      description:
        'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
    }),
  ),
}).annotate({
  description:
    'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
})

export type BillingCycle = Schema.Schema.Type<typeof BillingCycleSchema>

export const BillingCycleListSchema = Schema.Array(BillingCycleSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(3))
  .annotate({
    description:
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  })

export type BillingCycleList = Schema.Schema.Type<typeof BillingCycleListSchema>

export const CountryCode2Schema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Schema.Schema.Type<typeof CountryCode2Schema>

export const ProductsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ description: 'This value provides the category of the BIN.' })

export type Products = Schema.Schema.Type<typeof ProductsSchema>

export const ProductsListSchema = Schema.Array(ProductsSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(256))
  .annotate({
    description:
      'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
  })

export type ProductsList = Schema.Schema.Type<typeof ProductsListSchema>

export const BinDetailsSchema = Schema.Struct({
  bin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description:
        'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
    }),
  ),
  issuing_bank: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The issuer of the card instrument.' }),
  ),
  bin_country_code: Schema.optionalKey(
    CountryCode2Schema.annotate({
      description:
        'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
    }),
  ),
  products: Schema.optionalKey(ProductsListSchema),
}).annotate({ description: 'Bank Identification Number (BIN) details used to fund a payment.' })

export type BinDetails = Schema.Schema.Type<typeof BinDetailsSchema>

export const DateYearMonthSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])$/),
  Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
).annotate({
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export type DateYearMonth = Schema.Schema.Type<typeof DateYearMonthSchema>

export const CardVerificationStatusSchema = Schema.Literals(['VERIFIED', 'FAILED']).annotate({
  description: 'Verification status of Card.',
})

export type CardVerificationStatus = Schema.Schema.Type<typeof CardVerificationStatusSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const CardVerificationDetailsSchema = Schema.Struct({
  network_transaction_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      jsonSchemaDeprecated: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      jsonSchemaDeprecated: true,
    }),
  ),
  network: Schema.optionalKey(
    CardBrandSchema.annotate({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the network data in the 'network' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      jsonSchemaDeprecated: true,
    }),
  ),
  time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the time data in the 'time' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The amount used for card verification.' }),
  ),
  processor_response: Schema.optionalKey(
    Schema.Struct({
      avs_code: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          readOnly: true,
        }),
      ),
      cvv_code: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
          readOnly: true,
        }),
      ),
    }).annotate({
      description:
        'The processor response information for payment requests, such as direct credit card transactions.',
    }),
  ),
  three_d_secure: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the 3D secure authentication data in the 'three_d_secure' object under the 'authentication_result' object instead of the 'verification' object.",
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'Card Verification details including the authorization details and 3D SECURE details.',
})

export type CardVerificationDetails = Schema.Schema.Type<typeof CardVerificationDetailsSchema>

export const NetworkTransactionReferenceEntitySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
    Schema.makeFilter((input) => [...input].length >= 9, {
      expected: 'a string of at least 9 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ).annotate({
    description:
      'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
  }),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
    }),
  ),
  network: Schema.optionalKey(
    CardBrandSchema.annotate({
      description: 'Name of the card network through which the transaction was routed.',
    }),
  ),
  time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description: 'The date and time when the instrument was verified.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Previous network transaction reference including id and network.' })

export type NetworkTransactionReferenceEntity = Schema.Schema.Type<
  typeof NetworkTransactionReferenceEntitySchema
>

export const NetworkTransactionReferenceResponseSchema =
  NetworkTransactionReferenceEntitySchema.annotate({
    description: 'Previous network transaction reference including id in response.',
  })

export type NetworkTransactionReferenceResponse = Schema.Schema.Type<
  typeof NetworkTransactionReferenceResponseSchema
>

export const ParesStatusSchema = Schema.Literals(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I']).annotate(
  {
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  },
)

export type ParesStatus = Schema.Schema.Type<typeof ParesStatusSchema>

export const EnrolledSchema = Schema.Literals(['Y', 'N', 'U', 'B']).annotate({
  description: 'Status of Authentication eligibility.',
})

export type Enrolled = Schema.Schema.Type<typeof EnrolledSchema>

export const ThreeDSecureAuthenticationResponseSchema = Schema.Struct({
  authentication_status: Schema.optionalKey(
    ParesStatusSchema.annotate({ description: "The outcome of the issuer's authentication." }),
  ),
  enrollment_status: Schema.optionalKey(
    EnrolledSchema.annotate({ description: 'Status of authentication eligibility.' }),
  ),
}).annotate({ description: 'Results of 3D Secure Authentication.' })

export type ThreeDSecureAuthenticationResponse = Schema.Schema.Type<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const ThreeDSecureAuthenticationResponse2Schema = (() => {
  const M0 = ThreeDSecureAuthenticationResponseSchema
  const M1 = Schema.Struct({
    authentication_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The externally received 3ds authentication id, to be returned in card detokenization response.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Results of 3D Secure Authentication.' })

export type ThreeDSecureAuthenticationResponse2 = Schema.Schema.Type<
  typeof ThreeDSecureAuthenticationResponse2Schema
>

export const CardResponseEntitySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z ]+$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[0-9]{2,}/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
  brand: Schema.optionalKey(
    CardBrandSchema.annotate({
      description: 'The card brand or network. Typically used in the response.',
      readOnly: true,
    }),
  ),
  expiry: Schema.optionalKey(
    DateYearMonthSchema.annotate({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  billing_address: Schema.optionalKey(
    Schema.Struct({
      address_line_1: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({
          description:
            'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
        }),
      ),
      address_line_2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({
          description: 'The second line of the address, for example, a suite or apartment number.',
        }),
      ),
      admin_area_2: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 120, {
            expected: 'a string of at most 120 characters',
          }),
        ).annotate({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' }),
      ),
      admin_area_1: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({
          description:
            'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
        }),
      ),
      postal_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 60, {
            expected: 'a string of at most 60 characters',
          }),
        ).annotate({
          description:
            'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
        }),
      ),
      country_code: CountryCodeSchema,
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9A-Za-z-_]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ).annotate({ description: 'The resource ID of the address.' }),
      ),
    }).annotate({ description: 'Address request details.' }),
  ),
  verification_status: Schema.optionalKey(
    CardVerificationStatusSchema.annotate({ description: 'Card Verification status.' }),
  ),
  verification: Schema.optionalKey(CardVerificationDetailsSchema),
  network_transaction_reference: Schema.optionalKey(NetworkTransactionReferenceResponseSchema),
  authentication_result: Schema.optionalKey(
    Schema.Struct({
      three_d_secure: Schema.optionalKey(ThreeDSecureAuthenticationResponse2Schema),
    }).annotate({ description: 'Results of Authentication such as 3D Secure.' }),
  ),
  bin_details: Schema.optionalKey(
    BinDetailsSchema.annotate({
      description: 'Bank Identification Number (BIN) details used to fund a payment.',
    }),
  ),
  type: Schema.optionalKey(CardTypeSchema.annotate({ description: 'The payment card type.' })),
}).annotate({ description: 'Full representation of a Card Payment Token.' })

export type CardResponseEntity = Schema.Schema.Type<typeof CardResponseEntitySchema>

export const NetworkTokenEntitySchema = Schema.Unknown

export type NetworkTokenEntity = Schema.Schema.Type<typeof NetworkTokenEntitySchema>

export const CardResponseSchema = (() => {
  const M0 = CardResponseEntitySchema
  const M1 = Schema.Struct({ network_token: Schema.optionalKey(NetworkTokenEntitySchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Full representation of a Card Payment Token including network token.',
})

export type CardResponse = Schema.Schema.Type<typeof CardResponseSchema>

export const CardVerificationMethodSchema = Schema.Literals([
  'SCA_WHEN_REQUIRED',
  'SCA_ALWAYS',
]).annotate({ description: 'The verification method of the card.' })

export type CardVerificationMethod = Schema.Schema.Type<typeof CardVerificationMethodSchema>

export const MerchantPartnerCustomerIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 22, {
    expected: 'a string of at most 22 characters',
  }),
).annotate({ description: 'The unique ID for a customer generated by PayPal.' })

export type MerchantPartnerCustomerId = Schema.Schema.Type<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = Schema.Struct({
  id: Schema.optionalKey(
    MerchantPartnerCustomerIdSchema.annotate({
      description: "The unique ID for a customer in merchant's or partner's system of records.",
    }),
  ),
  merchant_customer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
    }),
  ),
}).annotate({
  description:
    'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const VaultIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
).annotate({ description: 'The PayPal-generated ID for the vault token.' })

export type VaultId = Schema.Schema.Type<typeof VaultIdSchema>

export const WalletBaseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
    }),
  ),
  usage_pattern: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Expected business/charge model for the billing agreement.' }),
  ),
  shipping: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.Struct({
          full_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: "When the party is a person, the party's full name." }),
          ),
        }).annotate({ description: 'The name of the party.' }),
      ),
      phone_number: Schema.optionalKey(
        Schema.Struct({
          country_code: Schema.String.check(
            Schema.isPattern(/^[0-9]{1,3}?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 3, {
              expected: 'a string of at most 3 characters',
            }),
          ).annotate({
            description:
              'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
          }),
          national_number: Schema.String.check(
            Schema.isPattern(/^[0-9]{1,14}?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 14, {
              expected: 'a string of at most 14 characters',
            }),
          ).annotate({
            description:
              'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
          }),
        }).annotate({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
          'SHIPPING',
          'PICKUP_IN_PERSON',
          'PICKUP_IN_STORE',
          'PICKUP_FROM_PERSON',
        ]).annotate({
          description:
            'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
        }),
      ),
      address: Schema.optionalKey(
        Schema.Struct({
          address_line_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
        }).annotate({
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        }),
      ),
    }).annotate({ description: 'The shipping details.' }),
  ),
  permit_multiple_payment_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
  }),
  usage_type: Schema.optionalKey(
    Schema.Literals(['MERCHANT', 'PLATFORM']).annotate({
      description: 'The usage type associated with a digital wallet payment token.',
    }),
  ),
  customer_type: Schema.optionalKey(
    Schema.Literals(['CONSUMER', 'BUSINESS']).annotate({
      description:
        'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
    }),
  ),
}).annotate({
  description:
    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
})

export type WalletBase = Schema.Schema.Type<typeof WalletBaseSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(
    /(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const PayerBaseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    EmailSchema.annotate({ description: 'The email address of the payer.' }),
  ),
  payer_id: Schema.optionalKey(
    AccountIdSchema.annotate({
      description: 'The PayPal-assigned ID for the payer.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The customer who approves and pays for the order. The customer is also known as the payer.',
})

export type PayerBase = Schema.Schema.Type<typeof PayerBaseSchema>

export const PhoneTypeSchema = Schema.Literals([
  'FAX',
  'HOME',
  'MOBILE',
  'OTHER',
  'PAGER',
]).annotate({ description: 'The phone type.' })

export type PhoneType = Schema.Schema.Type<typeof PhoneTypeSchema>

export const PhoneWithTypeSchema = Schema.Struct({
  phone_type: Schema.optionalKey(PhoneTypeSchema),
  phone_number: Schema.Struct({
    national_number: Schema.String.check(
      Schema.isPattern(/^[0-9]{1,14}?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 14, {
        expected: 'a string of at most 14 characters',
      }),
    ).annotate({
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  }).annotate({
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  }),
}).annotate({ description: 'The phone information.' })

export type PhoneWithType = Schema.Schema.Type<typeof PhoneWithTypeSchema>

export const PhoneSchema = Schema.Struct({
  country_code: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,3}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({
    description:
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  national_number: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,14}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({
    description:
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  extension_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{1,15}?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'The extension number.' }),
  ),
}).annotate({
  description:
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PaypalWalletResponseSchema = (() => {
  const M0 = WalletBaseSchema.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M1 = Schema.Unknown.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M2 = Schema.Unknown.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M3 = PayerBaseSchema
  const M4 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Struct({
        given_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({
            description: "When the party is a person, the party's given, or first, name.",
          }),
        ),
        surname: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({
            description:
              "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          }),
        ),
      }).annotate({ description: 'The name of the party.' }),
    ),
    phone: Schema.optionalKey(
      PhoneWithTypeSchema.annotate({
        description:
          'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
      }),
    ),
    address: Schema.optionalKey(
      Schema.Struct({
        address_line_1: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          }),
        ),
        address_line_2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The second line of the address, for example, a suite or apartment number.',
          }),
        ),
        admin_area_2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 120, {
              expected: 'a string of at most 120 characters',
            }),
          ).annotate({
            description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
          }),
        ),
        admin_area_1: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ).annotate({
            description:
              'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          }),
        ),
        country_code: CountryCodeSchema,
      }).annotate({
        description:
          'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      }),
    ),
  })
  const M5 = Schema.Struct({}).annotate({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    readOnly: true,
  })
  const M6 = Schema.Struct({
    account_id: Schema.optionalKey(
      AccountIdSchema.annotate({
        description: 'The account identifier for a PayPal account.',
        readOnly: true,
      }),
    ),
    phone_number: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
        readOnly: true,
      }),
    ),
  })
  const M7 = Schema.Struct({}).annotate({
    description: 'Full representation of a PayPal Payment Token.',
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PaypalWalletResponse = Schema.Schema.Type<typeof PaypalWalletResponseSchema>

export const VenmoResponseSchema = (() => {
  const M0 = WalletBaseSchema.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M1 = Schema.Unknown.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M2 = Schema.Unknown.annotate({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  const M3 = PayerBaseSchema
  const M4 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.Struct({
        given_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({
            description: "When the party is a person, the party's given, or first, name.",
          }),
        ),
        surname: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({
            description:
              "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          }),
        ),
      }).annotate({ description: 'The name of the party.' }),
    ),
    phone: Schema.optionalKey(
      PhoneWithTypeSchema.annotate({
        description:
          'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
      }),
    ),
    address: Schema.optionalKey(
      Schema.Struct({
        address_line_1: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          }),
        ),
        address_line_2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The second line of the address, for example, a suite or apartment number.',
          }),
        ),
        admin_area_2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 120, {
              expected: 'a string of at most 120 characters',
            }),
          ).annotate({
            description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
          }),
        ),
        admin_area_1: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ).annotate({
            description:
              'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          }),
        ),
        country_code: CountryCodeSchema,
      }).annotate({
        description:
          'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      }),
    ),
  })
  const M5 = Schema.Struct({}).annotate({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    readOnly: true,
  })
  const M6 = Schema.Struct({
    user_name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[-a-zA-Z0-9_]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The Venmo username, as chosen by the user.' }),
    ),
  })
  const M7 = Schema.Struct({}).annotate({
    description: 'Full representation of a Venmo Payment Token.',
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VenmoResponse = Schema.Schema.Type<typeof VenmoResponseSchema>

export const PaymentSourceSchema = Schema.Struct({
  card: Schema.optionalKey(CardResponseSchema),
  paypal: Schema.optionalKey(PaypalWalletResponseSchema),
  venmo: Schema.optionalKey(VenmoResponseSchema),
  apple_pay: Schema.optionalKey(ApplePayPaymentTokenResponseSchema),
}).annotate({ description: 'The vaulted payment method details.' })

export type PaymentSource = Schema.Schema.Type<typeof PaymentSourceSchema>

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
    readOnly: true,
  })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const PaymentTokenResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    VaultIdSchema.annotate({ description: 'The PayPal-generated ID for the vault token.' }),
  ),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({
      description: "Customer in merchant's or partner's system of records.",
    }),
  ),
  payment_source: Schema.optionalKey(PaymentSourceSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'Full representation of a saved payment token.' })

export type PaymentTokenResponse = Schema.Schema.Type<typeof PaymentTokenResponseSchema>

export const PaymentTokenResponseListSchema = Schema.Array(PaymentTokenResponseSchema).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(64),
)

export type PaymentTokenResponseList = Schema.Schema.Type<typeof PaymentTokenResponseListSchema>

export const CustomerVaultPaymentTokensResponseSchema = Schema.Struct({
  total_items: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({ description: 'Total number of items.' }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'Total number of pages.' }),
  ),
  customer: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        MerchantPartnerCustomerIdSchema.annotate({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }),
      ),
      merchant_customer_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }).annotate({
      description:
        'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
    }),
  ),
  payment_tokens: Schema.optionalKey(PaymentTokenResponseListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'Collection of payment tokens saved for a given customer.' })

export type CustomerVaultPaymentTokensResponse = Schema.Schema.Type<
  typeof CustomerVaultPaymentTokensResponseSchema
>

export const DefinitionsLinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(4))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    readOnly: true,
  })

export type DefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof DefinitionsLinkDescriptionListSchema
>

export const NetworkTransactionReferenceRequestSchema = Schema.Unknown

export type NetworkTransactionReferenceRequest = Schema.Schema.Type<
  typeof NetworkTransactionReferenceRequestSchema
>

export const TokenIdRequestSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isPattern(/^[0-9A-Za-z_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The PayPal-generated ID for the token.' }),
  type: Schema.Literal('SETUP_TOKEN').annotate({
    description: 'The tokenization method that generated the ID.',
  }),
}).annotate({
  description: 'The Tokenized Payment Source representing a Request to Vault a Token.',
})

export type TokenIdRequest = Schema.Schema.Type<typeof TokenIdRequestSchema>

export const DefinitionsPaymentSourceSchema = Schema.Struct({
  card: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.{1,300}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({ description: "The card holder's name as it appears on the card." }),
      ),
      number: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9]{13,19}$/),
          Schema.makeFilter((input) => [...input].length >= 13, {
            expected: 'a string of at least 13 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 19, {
            expected: 'a string of at most 19 characters',
          }),
        ).annotate({ description: 'The primary account number (PAN) for the payment card.' }),
      ),
      expiry: Schema.optionalKey(
        DateYearMonthSchema.annotate({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }),
      ),
      security_code: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9]{3,4}$/),
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 4, {
            expected: 'a string of at most 4 characters',
          }),
        ).annotate({
          description:
            'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
        }),
      ),
      brand: Schema.optionalKey(
        CardBrandSchema.annotate({
          description: 'The card brand or network. Typically used in the response.',
        }),
      ),
      billing_address: Schema.optionalKey(
        Schema.Struct({
          address_line_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
        }).annotate({
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        }),
      ),
      network_transaction_reference: Schema.optionalKey(NetworkTransactionReferenceRequestSchema),
    }).annotate({ description: 'A Resource representing a request to vault a Card.' }),
  ),
  token: Schema.optionalKey(TokenIdRequestSchema),
}).annotate({ description: 'The payment method to vault with the instrument details.' })

export type DefinitionsPaymentSource = Schema.Schema.Type<typeof DefinitionsPaymentSourceSchema>

export const ErrorDetails2Schema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('body'))).annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  }),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails2 = Schema.Schema.Type<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Schema.Array(ErrorDetails2Schema).annotate({
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Schema.Schema.Type<typeof ErrorDetailsListSchema>

export const ErrorDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescriptionSchema,
).annotate({
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type ErrorDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.String.annotate({ description: 'The message that describes the error.' }),
  debug_id: Schema.String.annotate({
    description: 'The PayPal internal ID. Used for correlation purposes.',
  }),
  details: Schema.optionalKey(ErrorDetailsListSchema),
  links: Schema.optionalKey(ErrorDefinitionsLinkDescriptionListSchema),
}).annotate({ description: 'The error details.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = Schema.Schema.Type<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.optionalKey(ErrorLocationSchema),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
      description: 'The HTTP method required to make the related call.',
    }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type ErrorLinkDescription = Schema.Schema.Type<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INVALID_REQUEST')),
  message: Schema.optionalKey(
    Schema.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
})

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error401Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('AUTHENTICATION_FAILURE')),
  message: Schema.optionalKey(
    Schema.Literal(
      'Authentication failed due to missing authorization header, or invalid authentication credentials.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
})

export type Error401 = Schema.Schema.Type<typeof Error401Schema>

export const Error403Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('NOT_AUTHORIZED')),
  message: Schema.optionalKey(
    Schema.Literal('Authorization failed due to insufficient permissions.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The client is not authorized to access this resource, although it may have valid credentials. ',
})

export type Error403 = Schema.Schema.Type<typeof Error403Schema>

export const Error404Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_NOT_FOUND')),
  message: Schema.optionalKey(Schema.Literal('The specified resource does not exist.')),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
})

export type Error404 = Schema.Schema.Type<typeof Error404Schema>

export const Error409Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_CONFLICT')),
  message: Schema.optionalKey(
    Schema.Literal('The server has detected a conflict while processing this request.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = Schema.Schema.Type<typeof Error409Schema>

export const Error415Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNSUPPORTED_MEDIA_TYPE')),
  message: Schema.optionalKey(
    Schema.Literal("The server does not support the request payload's media type."),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: "The server does not support the request payload's media type." })

export type Error415 = Schema.Schema.Type<typeof Error415Schema>

export const Error422Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNPROCESSABLE_ENTITY')),
  message: Schema.optionalKey(
    Schema.Literal(
      'The requested action could not be performed, semantically incorrect, or failed business validation.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
})

export type Error422 = Schema.Schema.Type<typeof Error422Schema>

export const Error500Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INTERNAL_SERVER_ERROR')),
  message: Schema.optionalKey(Schema.Literal('An internal server error occurred.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  jsonSchemaExamples: [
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

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const Error503Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('SERVICE_UNAVAILABLE')),
  message: Schema.optionalKey(Schema.Literal('Service Unavailable.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  jsonSchemaExamples: [
    {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
  ],
})

export type Error503 = Schema.Schema.Type<typeof Error503Schema>

export const ErrorDefaultSchema = Schema.Union([
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error409Schema,
  Error415Schema,
  Error422Schema,
  Error500Schema,
  Error503Schema,
]).annotate({ description: 'The default error response.' })

export type ErrorDefault = Schema.Schema.Type<typeof ErrorDefaultSchema>

export const LanguageSchema = Schema.String.check(
  Schema.isPattern(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const VaultInstructionSchema = Schema.Literals([
  'ON_CREATE_PAYMENT_TOKENS',
  'ON_PAYER_APPROVAL',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('ON_CREATE_PAYMENT_TOKENS')))
  .annotate({
    description: 'Vault Instruction on action to be performed after a successful payer approval.',
  })

export type VaultInstruction = Schema.Schema.Type<typeof VaultInstructionSchema>

export const ExperienceContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  locale: Schema.optionalKey(
    LanguageSchema.annotate({
      description:
        'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
    }),
  ),
  return_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
    }),
  ),
  cancel_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
    }),
  ),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({
      description: 'The shipping preference. This only applies to PayPal payment source.',
    }),
  vault_instruction: Schema.optionalKey(
    VaultInstructionSchema.annotate({
      description: 'Vault Instruction on action to be performed after a successful payer approval.',
    }),
  ),
}).annotate({ description: 'Customizes the Vault creation flow experience for your customers.' })

export type ExperienceContext = Schema.Schema.Type<typeof ExperienceContextSchema>

export const OneTimeChargesSchema = Schema.Struct({
  setup_fee: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The setup fee for the recurring plan.' }),
  ),
  shipping_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The shipping amount due at the time of checkout.' }),
  ),
  taxes: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The taxes due at the time of checkout.' }),
  ),
  product_price: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The product price for any one-time product purchased at the time of checkout.',
    }),
  ),
  subtotal: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The subtotal at the time of checkout. This is calculated by using the formula x + y + z where x is first-recurring-charge, y is setup-fee and z is item-price.',
      readOnly: true,
    }),
  ),
  total_amount: MoneySchema.annotate({
    description:
      'The total amount at the time of checkout. This is calculated by using the formula x + y + z where x is subtotal, y is shipping-amount and z is taxes.',
  }),
}).annotate({ description: 'The one-time charge info at the time of checkout.' })

export type OneTimeCharges = Schema.Schema.Type<typeof OneTimeChargesSchema>

export const PaymentTokenRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        MerchantPartnerCustomerIdSchema.annotate({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }),
      ),
      merchant_customer_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }).annotate({
      description:
        'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
    }),
  ),
  payment_source: DefinitionsPaymentSourceSchema,
}).annotate({
  description:
    'Payment Token Request where the `source` defines the type of instrument to be stored.',
})

export type PaymentTokenRequest = Schema.Schema.Type<typeof PaymentTokenRequestSchema>

export const PaymentTokenStatusSchema = Schema.Literals([
  'CREATED',
  'PAYER_ACTION_REQUIRED',
  'APPROVED',
  'VAULTED',
  'TOKENIZED',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('CREATED')))
  .annotate({ description: 'The status of the payment token.' })

export type PaymentTokenStatus = Schema.Schema.Type<typeof PaymentTokenStatusSchema>

export const ProductOverrideSchema = Schema.Unknown

export type ProductOverride = Schema.Schema.Type<typeof ProductOverrideSchema>

export const PlanSchema = Schema.Struct({
  billing_cycles: BillingCycleListSchema,
  product: Schema.optionalKey(
    ProductOverrideSchema.annotate({
      description: 'Product details associated with any one-time product purchase.',
    }),
  ),
  one_time_charges: OneTimeChargesSchema.annotate({
    description: 'Price and currency for any one-time charges due at plan signup.',
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9() +',.:-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'Name of the recurring plan.' }),
  ),
}).annotate({
  description: 'The merchant level Recurring Billing plan metadata for the Billing Agreement.',
})

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PaypalWalletRequestSchema = (() => {
  const M0 = WalletBaseSchema
  const M1 = Schema.Struct({
    billing_plan: Schema.optionalKey(PlanSchema),
    experience_context: Schema.optionalKey(ExperienceContextSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A resource representing a request to vault PayPal Wallet.' })

export type PaypalWalletRequest = Schema.Schema.Type<typeof PaypalWalletRequestSchema>

export const VenmoRequestSchema = (() => {
  const M0 = WalletBaseSchema
  const M1 = Schema.Struct({
    experience_context: Schema.Struct({
      brand_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ).annotate({
          description:
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
        }),
      ),
      shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
        .annotate({
          description: 'The shipping preference. This only applies to PayPal payment source.',
        }),
      vault_instruction: Schema.optionalKey(
        VaultInstructionSchema.annotate({
          description:
            'Vault Instruction on action to be performed after a successful payer approval.',
        }),
      ),
    }).annotate({
      description: 'Customizes the Vault creation flow experience for your customers.',
    }),
  })
  const M2 = Schema.Struct({}).annotate({
    description: 'A resource representing a request to vault Venmo.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VenmoRequest = Schema.Schema.Type<typeof VenmoRequestSchema>

export const SetupTokenRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        MerchantPartnerCustomerIdSchema.annotate({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }),
      ),
      merchant_customer_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }).annotate({
      description:
        'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
    }),
  ),
  payment_source: Schema.Struct({
    card: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^.{1,300}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: "The card holder's name as it appears on the card." }),
        ),
        number: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[0-9]{13,19}$/),
            Schema.makeFilter((input) => [...input].length >= 13, {
              expected: 'a string of at least 13 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ).annotate({ description: 'The primary account number (PAN) for the payment card.' }),
        ),
        expiry: Schema.optionalKey(
          DateYearMonthSchema.annotate({
            description:
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          }),
        ),
        security_code: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[0-9]{3,4}$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 4, {
              expected: 'a string of at most 4 characters',
            }),
          ).annotate({
            description:
              'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
          }),
        ),
        brand: Schema.optionalKey(
          CardBrandSchema.annotate({
            description: 'The card brand or network. Typically used in the response.',
          }),
        ),
        billing_address: Schema.optionalKey(
          Schema.Struct({
            address_line_1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 300, {
                  expected: 'a string of at most 300 characters',
                }),
              ).annotate({
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              }),
            ),
            address_line_2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 300, {
                  expected: 'a string of at most 300 characters',
                }),
              ).annotate({
                description:
                  'The second line of the address, for example, a suite or apartment number.',
              }),
            ),
            admin_area_2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ).annotate({
                description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
              }),
            ),
            admin_area_1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 300, {
                  expected: 'a string of at most 300 characters',
                }),
              ).annotate({
                description:
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              }),
            ),
            postal_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 60, {
                  expected: 'a string of at most 60 characters',
                }),
              ).annotate({
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              }),
            ),
            country_code: CountryCodeSchema,
          }).annotate({
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          }),
        ),
        verification_method: Schema.optionalKey(
          CardVerificationMethodSchema.annotate({
            description:
              'The API caller can opt in to verify the payment token through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
          }),
        ),
        experience_context: Schema.optionalKey(
          Schema.Struct({
            brand_name: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^.*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 300, {
                  expected: 'a string of at most 300 characters',
                }),
              ).annotate({
                description:
                  'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
              }),
            ),
            locale: Schema.optionalKey(
              LanguageSchema.annotate({
                description:
                  'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
              }),
            ),
            return_url: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ).annotate({
                description:
                  'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
              }),
            ),
            cancel_url: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ).annotate({
                description:
                  'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
              }),
            ),
            vault_instruction: Schema.optionalKey(
              VaultInstructionSchema.annotate({
                description:
                  'Vault Instruction on action to be performed after a successful payer approval.',
              }),
            ),
          }).annotate({
            description: 'Customizes the Vault creation flow experience for your customers.',
          }),
        ),
        network_transaction_reference: Schema.optionalKey(NetworkTransactionReferenceRequestSchema),
      }).annotate({ description: 'A Resource representing a request to vault a Card.' }),
    ),
    paypal: Schema.optionalKey(PaypalWalletRequestSchema),
    venmo: Schema.optionalKey(VenmoRequestSchema),
    token: Schema.optionalKey(TokenIdRequestSchema),
  }).annotate({ description: 'The payment method to vault with the instrument details.' }),
}).annotate({
  description:
    'Setup Token Request where the `source` defines the type of instrument to be stored.',
})

export type SetupTokenRequest = Schema.Schema.Type<typeof SetupTokenRequestSchema>

export const SetupTokenResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    VaultIdSchema.annotate({ description: 'The PayPal-generated ID for the vault token.' }),
  ),
  customer: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        MerchantPartnerCustomerIdSchema.annotate({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }),
      ),
      merchant_customer_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }).annotate({
      description:
        'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
    }),
  ),
  status: Schema.optionalKey(
    PaymentTokenStatusSchema.annotate({ description: 'The status of the payment token.' }),
  ),
  payment_source: Schema.optionalKey(
    Schema.Struct({
      card: Schema.optionalKey(
        (() => {
          const M0 = CardResponseEntitySchema
          const M1 = Schema.Struct({})
          const M2 = Schema.Struct({}).annotate({
            description: 'Full representation of a Card Payment Token including network token.',
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      paypal: Schema.optionalKey(PaypalWalletResponseSchema),
      venmo: Schema.optionalKey(VenmoResponseSchema),
    }).annotate({ description: 'The setup payment method details.' }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'Minimal representation of a cached setup token.' })

export type SetupTokenResponse = Schema.Schema.Type<typeof SetupTokenResponseSchema>

export const PaypalRequestIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 10000, {
    expected: 'a string of at most 10000 characters',
  }),
)
export const CustomerIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 7, {
    expected: 'a string of at least 7 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
)
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(5))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const TotalRequiredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const IdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 7, {
    expected: 'a string of at least 7 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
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

export const getV3VaultPaymentTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(5))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      total_required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerVaultPaymentTokensResponseSchema),
})

export const postV3VaultPaymentTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentTokenRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentTokenResponseSchema),
})

export const getV3VaultPaymentTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentTokenResponseSchema),
})

export const deleteV3VaultPaymentTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
})

export const postV3VaultSetupTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetupTokenRequestSchema),
  response: Schema.toStandardSchemaV1(SetupTokenResponseSchema),
})

export const getV3VaultSetupTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SetupTokenResponseSchema),
})
