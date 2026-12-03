import { t } from 'elysia'

export const AccountIdSchema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  title: 'PayPal Account Identifier',
  description: 'The account identifier for a PayPal account.',
})

export const CardTypeSchema = t.UnionEnum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'], {
  title: 'Card Type',
  description: 'Type of card. i.e Credit, Debit and so on.',
  default: undefined,
})

export const CardBrandSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Card Brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
    default: undefined,
  },
)

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const ApplePayPaymentTokenResponseSchema = t.Object(
  {
    card: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({
              pattern: '^.{1,300}$',
              minLength: 1,
              maxLength: 300,
              description: "The card holder's name as it appears on the card.",
            }),
          ),
          last_digits: t.ReadonlyOptional(
            t.String({
              pattern: '^[0-9]{2,4}$',
              minLength: 2,
              maxLength: 4,
              description: 'The last digits of the payment card.',
              readOnly: true,
            }),
          ),
          type: t.Optional(CardTypeSchema),
          brand: t.Optional(CardBrandSchema),
          billing_address: t.Optional(
            t.Object(
              {
                address_line_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  }),
                ),
                admin_area_2: t.Optional(
                  t.String({
                    maxLength: 120,
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  }),
                ),
                admin_area_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: t.Optional(
                  t.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                title: 'Portable Postal Address (Medium-Grained)',
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
        },
        {
          title: 'Apple Pay Card',
          description:
            'The payment card to be used to fund a payment. Can be a credit or debit card.',
        },
      ),
    ),
  },
  { title: 'Apple Pay Response', description: 'A resource representing a response for Apple Pay.' },
)

export const CurrencyCodeSchema = t.String({
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export const MoneySchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: t.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    }),
  },
  {
    title: 'Money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export const PricingSchemeSchema = t.Object(
  {
    price: t.Optional(MoneySchema),
    pricing_model: t.UnionEnum(['FIXED', 'VARIABLE', 'AUTO_RELOAD'], {
      description: 'The pricing model for the billing cycle.',
      default: undefined,
    }),
    reload_threshold_amount: t.Optional(MoneySchema),
  },
  { title: 'Pricing Scheme', description: 'The pricing scheme details.' },
)

export const FrequencySchema = t.Unknown()

export const DateNoTimeSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export const BillingCycleSchema = t.Object(
  {
    tenure_type: t.UnionEnum(['REGULAR', 'TRIAL'], {
      description:
        'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
      default: undefined,
    }),
    pricing_scheme: t.Optional(PricingSchemeSchema),
    frequency: t.Optional(FrequencySchema),
    total_cycles: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
    sequence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 3,
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        default: 1,
      }),
    ),
    start_date: t.Optional(DateNoTimeSchema),
  },
  {
    title: 'Billing Cycle',
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  },
)

export const BillingCycleListSchema = t.Array(BillingCycleSchema, {
  minItems: 1,
  maxItems: 3,
  description:
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
})

export const CountryCode2Schema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const ProductsSchema = t.String({
  minLength: 1,
  maxLength: 255,
  description: 'This value provides the category of the BIN.',
})

export const ProductsListSchema = t.Array(ProductsSchema, {
  minItems: 1,
  maxItems: 256,
  description:
    'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
})

export const BinDetailsSchema = t.Object(
  {
    bin: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 25,
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      }),
    ),
    issuing_bank: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The issuer of the card instrument.' }),
    ),
    bin_country_code: t.Optional(CountryCode2Schema),
    products: t.Optional(ProductsListSchema),
  },
  {
    title: 'Bin Details',
    description: 'Bank Identification Number (BIN) details used to fund a payment.',
  },
)

export const DateYearMonthSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export const CardVerificationStatusSchema = t.UnionEnum(['VERIFIED', 'FAILED'], {
  title: 'Card Verification Status',
  description: 'Verification status of Card.',
  default: undefined,
})

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const CardVerificationDetailsSchema = t.Object(
  {
    network_transaction_id: t.Optional(
      t.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 1,
        maxLength: 1024,
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      }),
    ),
    date: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      }),
    ),
    network: t.Optional(CardBrandSchema),
    time: t.ReadonlyOptional(DateTimeSchema),
    amount: t.Optional(MoneySchema),
    processor_response: t.Optional(
      t.Object(
        {
          avs_code: t.ReadonlyOptional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
                readOnly: true,
                default: undefined,
              },
            ),
          ),
          cvv_code: t.ReadonlyOptional(
            t.UnionEnum(
              ['E', 'I', 'M', 'N', 'P', 'S', 'U', 'X', 'All others', '0', '1', '2', '3', '4'],
              {
                description:
                  'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
                readOnly: true,
                default: undefined,
              },
            ),
          ),
        },
        {
          title: 'Processor Response',
          description:
            'The processor response information for payment requests, such as direct credit card transactions.',
        },
      ),
    ),
    three_d_secure: t.Optional(t.Unknown()),
  },
  {
    title: 'Card Verification Details',
    description:
      'Card Verification details including the authorization details and 3D SECURE details.',
  },
)

export const NetworkTransactionReferenceEntitySchema = t.Object(
  {
    id: t.String({
      pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
      minLength: 9,
      maxLength: 36,
      description:
        'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    }),
    date: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
      }),
    ),
    network: t.Optional(CardBrandSchema),
    time: t.ReadonlyOptional(DateTimeSchema),
  },
  {
    title: 'Network Transaction Reference Entity',
    description: 'Previous network transaction reference including id and network.',
  },
)

export const NetworkTransactionReferenceResponseSchema = NetworkTransactionReferenceEntitySchema

export const ParesStatusSchema = t.UnionEnum(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I'], {
  description: "Transactions status result identifier. The outcome of the issuer's authentication.",
  default: undefined,
})

export const EnrolledSchema = t.UnionEnum(['Y', 'N', 'U', 'B'], {
  description: 'Status of Authentication eligibility.',
  default: undefined,
})

export const ThreeDSecureAuthenticationResponseSchema = t.Object(
  {
    authentication_status: t.Optional(ParesStatusSchema),
    enrollment_status: t.Optional(EnrolledSchema),
  },
  {
    title: 'Response of 3D Secure Authentication',
    description: 'Results of 3D Secure Authentication.',
  },
)

export const ThreeDSecureAuthenticationResponse2Schema = t.Intersect(
  [
    ThreeDSecureAuthenticationResponseSchema,
    t.Object({
      authentication_id: t.Optional(
        t.String({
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
    title: 'Three D Secure Authentication Response',
    description: 'Results of 3D Secure Authentication.',
  },
)

export const CardResponseEntitySchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^[A-Za-z ]+$',
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '[0-9]{2,}',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: t.ReadonlyOptional(CardBrandSchema),
    expiry: t.Optional(DateYearMonthSchema),
    billing_address: t.Optional(
      t.Object(
        {
          address_line_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: t.Optional(
            t.String({
              maxLength: 120,
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: t.Optional(
            t.String({
              maxLength: 60,
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
          id: t.Optional(
            t.String({
              pattern: '^[0-9A-Za-z-_]+$',
              minLength: 1,
              maxLength: 36,
              description: 'The resource ID of the address.',
            }),
          ),
        },
        { title: 'Address request details.', description: 'Address request details.' },
      ),
    ),
    verification_status: t.Optional(CardVerificationStatusSchema),
    verification: t.Optional(CardVerificationDetailsSchema),
    network_transaction_reference: t.Optional(NetworkTransactionReferenceResponseSchema),
    authentication_result: t.Optional(
      t.Object(
        { three_d_secure: t.Optional(ThreeDSecureAuthenticationResponse2Schema) },
        {
          title: 'Authentication Response',
          description: 'Results of Authentication such as 3D Secure.',
        },
      ),
    ),
    bin_details: t.Optional(BinDetailsSchema),
    type: t.Optional(CardTypeSchema),
  },
  { title: 'Card Response Entity', description: 'Full representation of a Card Payment Token.' },
)

export const NetworkTokenEntitySchema = t.Unknown()

export const CardResponseSchema = t.Intersect(
  [CardResponseEntitySchema, t.Object({ network_token: t.Optional(NetworkTokenEntitySchema) })],
  {
    title: 'Card Response',
    description: 'Full representation of a Card Payment Token including network token.',
  },
)

export const CardVerificationMethodSchema = t.UnionEnum(['SCA_WHEN_REQUIRED', 'SCA_ALWAYS'], {
  title: 'Card Verification Method',
  description: 'The verification method of the card.',
  default: undefined,
})

export const MerchantPartnerCustomerIdSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  description: 'The unique ID for a customer generated by PayPal.',
})

export const CustomerSchema = t.Object(
  {
    id: t.Optional(MerchantPartnerCustomerIdSchema),
    merchant_customer_id: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      }),
    ),
  },
  {
    title: 'Customer Request',
    description:
      'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  },
)

export const VaultIdSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 36,
  description: 'The PayPal-generated ID for the vault token.',
})

export const WalletBaseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description:
          'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
      }),
    ),
    usage_pattern: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Expected business/charge model for the billing agreement.',
          default: undefined,
        },
      ),
    ),
    shipping: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.Object(
              {
                full_name: t.Optional(
                  t.String({
                    maxLength: 300,
                    description: "When the party is a person, the party's full name.",
                  }),
                ),
              },
              { title: 'Name', description: 'The name of the party.' },
            ),
          ),
          phone_number: t.Optional(
            t.Object(
              {
                country_code: t.String({
                  pattern: '^[0-9]{1,3}?$',
                  minLength: 1,
                  maxLength: 3,
                  description:
                    'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                }),
                national_number: t.String({
                  pattern: '^[0-9]{1,14}?$',
                  minLength: 1,
                  maxLength: 14,
                  description:
                    'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
                }),
              },
              {
                title: 'Phone',
                description:
                  'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
              },
            ),
          ),
          type: t.Optional(
            t.UnionEnum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'], {
              title: 'Fullfillment Type',
              description:
                'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
              default: undefined,
            }),
          ),
          address: t.Optional(
            t.Object(
              {
                address_line_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  }),
                ),
                admin_area_2: t.Optional(
                  t.String({
                    maxLength: 120,
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  }),
                ),
                admin_area_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: t.Optional(
                  t.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                title: 'Portable Postal Address (Medium-Grained)',
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
        },
        { title: 'Shipping Details', description: 'The shipping details.' },
      ),
    ),
    permit_multiple_payment_tokens: t.Optional(
      t.Boolean({
        description:
          'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
        default: false,
      }),
    ),
    usage_type: t.Optional(
      t.UnionEnum(['MERCHANT', 'PLATFORM'], {
        description: 'The usage type associated with a digital wallet payment token.',
        default: undefined,
      }),
    ),
    customer_type: t.Optional(
      t.UnionEnum(['CONSUMER', 'BUSINESS'], {
        description:
          'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Vaulted Digital Wallet Common Attributes',
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  },
)

export const EmailSchema = t.String({
  pattern:
    "(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])",
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const PayerBaseSchema = t.Object(
  { email_address: t.Optional(EmailSchema), payer_id: t.ReadonlyOptional(AccountIdSchema) },
  {
    title: 'Payer Base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export const PhoneTypeSchema = t.UnionEnum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'], {
  title: 'Phone Type',
  description: 'The phone type.',
  default: undefined,
})

export const PhoneWithTypeSchema = t.Object(
  {
    phone_type: t.Optional(PhoneTypeSchema),
    phone_number: t.Object(
      {
        national_number: t.String({
          pattern: '^[0-9]{1,14}?$',
          minLength: 1,
          maxLength: 14,
          description:
            'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        }),
      },
      {
        title: 'Phone',
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      },
    ),
  },
  { title: 'Phone With Type', description: 'The phone information.' },
)

export const PhoneSchema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: t.Optional(
      t.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    title: 'Phone',
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const PaypalWalletResponseSchema = t.Intersect([
  WalletBaseSchema,
  t.Unknown(),
  t.Unknown(),
  PayerBaseSchema,
  t.Object({
    name: t.Optional(
      t.Object(
        {
          given_name: t.Optional(
            t.String({
              maxLength: 140,
              description: "When the party is a person, the party's given, or first, name.",
            }),
          ),
          surname: t.Optional(
            t.String({
              maxLength: 140,
              description:
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
            }),
          ),
        },
        { title: 'Name', description: 'The name of the party.' },
      ),
    ),
    phone: t.Optional(PhoneWithTypeSchema),
    address: t.Optional(
      t.Object(
        {
          address_line_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: t.Optional(
            t.String({
              maxLength: 120,
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: t.Optional(
            t.String({
              maxLength: 60,
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
        },
        {
          title: 'Portable Postal Address (Medium-Grained)',
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        },
      ),
    ),
  }),
  t.Object(
    {},
    {
      title: 'Payer',
      description:
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      readOnly: true,
    },
  ),
  t.Object({
    account_id: t.ReadonlyOptional(AccountIdSchema),
    phone_number: t.ReadonlyOptional(PhoneSchema),
  }),
  t.Object(
    {},
    {
      title: 'PayPal Wallet Response',
      description: 'Full representation of a PayPal Payment Token.',
    },
  ),
])

export const VenmoResponseSchema = t.Intersect([
  WalletBaseSchema,
  t.Unknown(),
  t.Unknown(),
  PayerBaseSchema,
  t.Object({
    name: t.Optional(
      t.Object(
        {
          given_name: t.Optional(
            t.String({
              maxLength: 140,
              description: "When the party is a person, the party's given, or first, name.",
            }),
          ),
          surname: t.Optional(
            t.String({
              maxLength: 140,
              description:
                "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
            }),
          ),
        },
        { title: 'Name', description: 'The name of the party.' },
      ),
    ),
    phone: t.Optional(PhoneWithTypeSchema),
    address: t.Optional(
      t.Object(
        {
          address_line_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
            }),
          ),
          address_line_2: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The second line of the address, for example, a suite or apartment number.',
            }),
          ),
          admin_area_2: t.Optional(
            t.String({
              maxLength: 120,
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
            }),
          ),
          postal_code: t.Optional(
            t.String({
              maxLength: 60,
              description:
                'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCodeSchema,
        },
        {
          title: 'Portable Postal Address (Medium-Grained)',
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        },
      ),
    ),
  }),
  t.Object(
    {},
    {
      title: 'Payer',
      description:
        'The customer who approves and pays for the order. The customer is also known as the payer.',
      readOnly: true,
    },
  ),
  t.Object({
    user_name: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The Venmo username, as chosen by the user.',
      }),
    ),
  }),
  t.Object(
    {},
    { title: 'Venmo Response', description: 'Full representation of a Venmo Payment Token.' },
  ),
])

export const PaymentSourceSchema = t.Object(
  {
    card: t.Optional(CardResponseSchema),
    paypal: t.Optional(PaypalWalletResponseSchema),
    venmo: t.Optional(VenmoResponseSchema),
    apple_pay: t.Optional(ApplePayPaymentTokenResponseSchema),
  },
  {
    title: 'Payment token response payment source',
    description: 'The vaulted payment method details.',
  },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 32,
  description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
  readOnly: true,
})

export const PaymentTokenResponseSchema = t.Object(
  {
    id: t.Optional(VaultIdSchema),
    customer: t.Optional(CustomerSchema),
    payment_source: t.Optional(PaymentSourceSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Payment Token Response', description: 'Full representation of a saved payment token.' },
)

export const PaymentTokenResponseListSchema = t.Array(PaymentTokenResponseSchema, {
  minItems: 0,
  maxItems: 64,
})

export const CustomerVaultPaymentTokensResponseSchema = t.Object(
  {
    total_items: t.Optional(
      t.Integer({ minimum: 1, maximum: 50, description: 'Total number of items.' }),
    ),
    total_pages: t.Optional(
      t.Integer({ minimum: 1, maximum: 10, description: 'Total number of pages.' }),
    ),
    customer: t.Optional(
      t.Object(
        {
          id: t.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: t.Optional(
            t.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          title: 'Customer Request',
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_tokens: t.Optional(PaymentTokenResponseListSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Vault of a customer',
    description: 'Collection of payment tokens saved for a given customer.',
  },
)

export const DefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 4,
  description:
    'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
  readOnly: true,
})

export const NetworkTransactionReferenceRequestSchema = t.Unknown()

export const TokenIdRequestSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-9A-Za-z_-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The PayPal-generated ID for the token.',
    }),
    type: t.Literal('SETUP_TOKEN', {
      description: 'The tokenization method that generated the ID.',
    }),
  },
  {
    title: 'Token Request',
    description: 'The Tokenized Payment Source representing a Request to Vault a Token.',
  },
)

export const DefinitionsPaymentSourceSchema = t.Object(
  {
    card: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({
              pattern: '^.{1,300}$',
              minLength: 1,
              maxLength: 300,
              description: "The card holder's name as it appears on the card.",
            }),
          ),
          number: t.Optional(
            t.String({
              pattern: '^[0-9]{13,19}$',
              minLength: 13,
              maxLength: 19,
              description: 'The primary account number (PAN) for the payment card.',
            }),
          ),
          expiry: t.Optional(DateYearMonthSchema),
          security_code: t.Optional(
            t.String({
              pattern: '^[0-9]{3,4}$',
              minLength: 3,
              maxLength: 4,
              description:
                'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
            }),
          ),
          brand: t.Optional(CardBrandSchema),
          billing_address: t.Optional(
            t.Object(
              {
                address_line_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  }),
                ),
                address_line_2: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  }),
                ),
                admin_area_2: t.Optional(
                  t.String({
                    maxLength: 120,
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  }),
                ),
                admin_area_1: t.Optional(
                  t.String({
                    maxLength: 300,
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  }),
                ),
                postal_code: t.Optional(
                  t.String({
                    maxLength: 60,
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  }),
                ),
                country_code: CountryCodeSchema,
              },
              {
                title: 'Portable Postal Address (Medium-Grained)',
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              },
            ),
          ),
          network_transaction_reference: t.Optional(NetworkTransactionReferenceRequestSchema),
        },
        {
          title: 'Card Request',
          description: 'A Resource representing a request to vault a Card.',
        },
      ),
    ),
    token: t.Optional(TokenIdRequestSchema),
  },
  {
    title: 'Payment source request',
    description: 'The payment method to vault with the instrument details.',
  },
)

export const ErrorDetails2Schema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(
      t.String({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    links: t.Optional(DefinitionsLinkDescriptionListSchema),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorDetailsListSchema = t.Array(ErrorDetails2Schema, {
  description: 'An array of additional details about the error.',
})

export const ErrorDefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export const ErrorSchema = t.Object(
  {
    name: t.String({ description: 'The human-readable, unique name of the error.' }),
    message: t.String({ description: 'The message that describes the error.' }),
    debug_id: t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    details: t.Optional(ErrorDetailsListSchema),
    links: t.Optional(ErrorDefinitionsLinkDescriptionListSchema),
  },
  { title: 'Error', description: 'The error details.' },
)

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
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
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorDefaultSchema = t.Union(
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
  { description: 'The default error response.' },
)

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export const VaultInstructionSchema = t.UnionEnum(
  ['ON_CREATE_PAYMENT_TOKENS', 'ON_PAYER_APPROVAL'],
  {
    title: 'Vault Instruction',
    description: 'Vault Instruction on action to be performed after a successful payer approval.',
    default: 'ON_CREATE_PAYMENT_TOKENS',
  },
)

export const ExperienceContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 300,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: t.Optional(LanguageSchema),
    return_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      }),
    ),
    cancel_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      }),
    ),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        description: 'The shipping preference. This only applies to PayPal payment source.',
        default: 'GET_FROM_FILE',
      }),
    ),
    vault_instruction: t.Optional(VaultInstructionSchema),
  },
  {
    title: 'Experience Context',
    description: 'Customizes the Vault creation flow experience for your customers.',
  },
)

export const OneTimeChargesSchema = t.Object(
  {
    setup_fee: t.Optional(MoneySchema),
    shipping_amount: t.Optional(MoneySchema),
    taxes: t.Optional(MoneySchema),
    product_price: t.Optional(MoneySchema),
    subtotal: t.ReadonlyOptional(MoneySchema),
    total_amount: MoneySchema,
  },
  {
    title: 'One-Time Charges Info',
    description: 'The one-time charge info at the time of checkout.',
  },
)

export const PaymentTokenRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.Object(
        {
          id: t.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: t.Optional(
            t.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          title: 'Customer Request',
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_source: DefinitionsPaymentSourceSchema,
  },
  {
    title: 'Payment Token Request',
    description:
      'Payment Token Request where the `source` defines the type of instrument to be stored.',
  },
)

export const PaymentTokenStatusSchema = t.UnionEnum(
  ['CREATED', 'PAYER_ACTION_REQUIRED', 'APPROVED', 'VAULTED', 'TOKENIZED'],
  {
    title: 'Payment Token Status',
    description: 'The status of the payment token.',
    default: 'CREATED',
  },
)

export const ProductOverrideSchema = t.Unknown()

export const PlanSchema = t.Object(
  {
    billing_cycles: BillingCycleListSchema,
    product: t.Optional(ProductOverrideSchema),
    one_time_charges: OneTimeChargesSchema,
    name: t.Optional(
      t.String({
        pattern: "^[A-Za-z0-9() +',.:-]+$",
        minLength: 1,
        maxLength: 127,
        description: 'Name of the recurring plan.',
      }),
    ),
  },
  {
    title: 'Plan',
    description: 'The merchant level Recurring Billing plan metadata for the Billing Agreement.',
  },
)

export const PaypalWalletRequestSchema = t.Intersect(
  [
    WalletBaseSchema,
    t.Object({
      billing_plan: t.Optional(PlanSchema),
      experience_context: t.Optional(ExperienceContextSchema),
    }),
  ],
  {
    title: 'PayPal Wallet Request',
    description: 'A resource representing a request to vault PayPal Wallet.',
  },
)

export const VenmoRequestSchema = t.Intersect([
  WalletBaseSchema,
  t.Object({
    experience_context: t.Optional(
      t.Object(
        {
          brand_name: t.Optional(
            t.String({
              pattern: '^.*$',
              minLength: 1,
              maxLength: 300,
              description:
                'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
            }),
          ),
          shipping_preference: t.Optional(
            t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
              description: 'The shipping preference. This only applies to PayPal payment source.',
              default: 'GET_FROM_FILE',
            }),
          ),
          vault_instruction: t.Optional(VaultInstructionSchema),
        },
        {
          title: 'Experience Context',
          description: 'Customizes the Vault creation flow experience for your customers.',
        },
      ),
    ),
  }),
  t.Object(
    {},
    { title: 'Venmo Request', description: 'A resource representing a request to vault Venmo.' },
  ),
])

export const SetupTokenRequestSchema = t.Object(
  {
    customer: t.Optional(
      t.Object(
        {
          id: t.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: t.Optional(
            t.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          title: 'Customer Request',
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    payment_source: t.Object(
      {
        card: t.Optional(
          t.Object(
            {
              name: t.Optional(
                t.String({
                  pattern: '^.{1,300}$',
                  minLength: 1,
                  maxLength: 300,
                  description: "The card holder's name as it appears on the card.",
                }),
              ),
              number: t.Optional(
                t.String({
                  pattern: '^[0-9]{13,19}$',
                  minLength: 13,
                  maxLength: 19,
                  description: 'The primary account number (PAN) for the payment card.',
                }),
              ),
              expiry: t.Optional(DateYearMonthSchema),
              security_code: t.Optional(
                t.String({
                  pattern: '^[0-9]{3,4}$',
                  minLength: 3,
                  maxLength: 4,
                  description:
                    'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
                }),
              ),
              brand: t.Optional(CardBrandSchema),
              billing_address: t.Optional(
                t.Object(
                  {
                    address_line_1: t.Optional(
                      t.String({
                        maxLength: 300,
                        description:
                          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                      }),
                    ),
                    address_line_2: t.Optional(
                      t.String({
                        maxLength: 300,
                        description:
                          'The second line of the address, for example, a suite or apartment number.',
                      }),
                    ),
                    admin_area_2: t.Optional(
                      t.String({
                        maxLength: 120,
                        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                      }),
                    ),
                    admin_area_1: t.Optional(
                      t.String({
                        maxLength: 300,
                        description:
                          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                      }),
                    ),
                    postal_code: t.Optional(
                      t.String({
                        maxLength: 60,
                        description:
                          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                      }),
                    ),
                    country_code: CountryCodeSchema,
                  },
                  {
                    title: 'Portable Postal Address (Medium-Grained)',
                    description:
                      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
                  },
                ),
              ),
              verification_method: t.Optional(CardVerificationMethodSchema),
              experience_context: t.Optional(
                t.Object(
                  {
                    brand_name: t.Optional(
                      t.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 300,
                        description:
                          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
                      }),
                    ),
                    locale: t.Optional(LanguageSchema),
                    return_url: t.Optional(
                      t.String({
                        format: 'uri',
                        minLength: 1,
                        maxLength: 4000,
                        description:
                          'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                      }),
                    ),
                    cancel_url: t.Optional(
                      t.String({
                        format: 'uri',
                        minLength: 1,
                        maxLength: 4000,
                        description:
                          'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                      }),
                    ),
                    vault_instruction: t.Optional(VaultInstructionSchema),
                  },
                  {
                    title: 'Experience Context',
                    description:
                      'Customizes the Vault creation flow experience for your customers.',
                  },
                ),
              ),
              network_transaction_reference: t.Optional(NetworkTransactionReferenceRequestSchema),
            },
            {
              title: 'Card Request',
              description: 'A Resource representing a request to vault a Card.',
            },
          ),
        ),
        paypal: t.Optional(PaypalWalletRequestSchema),
        venmo: t.Optional(VenmoRequestSchema),
        token: t.Optional(TokenIdRequestSchema),
      },
      { description: 'The payment method to vault with the instrument details.' },
    ),
  },
  {
    title: 'Setup Token',
    description:
      'Setup Token Request where the `source` defines the type of instrument to be stored.',
  },
)

export const SetupTokenResponseSchema = t.Object(
  {
    id: t.Optional(VaultIdSchema),
    customer: t.Optional(
      t.Object(
        {
          id: t.Optional(MerchantPartnerCustomerIdSchema),
          merchant_customer_id: t.Optional(
            t.String({
              pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            }),
          ),
        },
        {
          title: 'Customer Request',
          description:
            'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
        },
      ),
    ),
    status: t.Optional(PaymentTokenStatusSchema),
    payment_source: t.Optional(
      t.Object(
        {
          card: t.Optional(
            t.Intersect([
              CardResponseEntitySchema,
              t.Object({}),
              t.Object(
                {},
                {
                  title: 'Card Response',
                  description:
                    'Full representation of a Card Payment Token including network token.',
                },
              ),
            ]),
          ),
          paypal: t.Optional(PaypalWalletResponseSchema),
          venmo: t.Optional(VenmoResponseSchema),
        },
        { description: 'The setup payment method details.' },
      ),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Minimal Setup Token', description: 'Minimal representation of a cached setup token.' },
)
