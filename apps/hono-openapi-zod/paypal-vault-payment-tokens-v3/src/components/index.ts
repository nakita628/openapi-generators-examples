import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountIdSchema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({ description: 'The account identifier for a PayPal account.' })
  .meta({ ref: 'account_id' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const CardTypeSchema = z
  .enum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'])
  .meta({ description: 'Type of card. i.e Credit, Debit and so on.' })
  .meta({ ref: 'card_type' })

export type CardType = z.infer<typeof CardTypeSchema>

export const CardBrandSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  })
  .meta({ ref: 'card_brand' })

export type CardBrand = z.infer<typeof CardBrandSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const ApplePayPaymentTokenResponseSchema = z
  .object({
    card: z
      .object({
        name: z
          .string()
          .regex(/^.{1,300}$/)
          .min(1)
          .max(300)
          .meta({ description: "The card holder's name as it appears on the card." })
          .exactOptional(),
        last_digits: z
          .string()
          .regex(/^[0-9]{2,4}$/)
          .min(2)
          .max(4)
          .meta({ description: 'The last digits of the payment card.', readOnly: true })
          .exactOptional(),
        type: CardTypeSchema.meta({ description: 'The payment card type.' }).exactOptional(),
        brand: CardBrandSchema.meta({
          description: 'The card brand or network. Typically used in the response.',
        }).exactOptional(),
        billing_address: z
          .object({
            address_line_1: z
              .string()
              .max(300)
              .meta({
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              })
              .exactOptional(),
            address_line_2: z
              .string()
              .max(300)
              .meta({
                description:
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .max(60)
              .meta({
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              })
              .exactOptional(),
            country_code: CountryCodeSchema,
          })
          .meta({
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The payment card to be used to fund a payment. Can be a credit or debit card.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource representing a response for Apple Pay.' })
  .meta({ ref: 'apple_pay_payment_token_response' })

export type ApplePayPaymentTokenResponse = z.infer<typeof ApplePayPaymentTokenResponseSchema>

export const CurrencyCodeSchema = z
  .string()
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  })
  .meta({ ref: 'currency_code' })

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
  .meta({ ref: 'money' })

export type Money = z.infer<typeof MoneySchema>

export const PricingSchemeSchema = z
  .object({
    price: MoneySchema.meta({
      description: 'The price the customer will be charged based on the pricing model',
    }).exactOptional(),
    pricing_model: z
      .enum(['FIXED', 'VARIABLE', 'AUTO_RELOAD'])
      .meta({ description: 'The pricing model for the billing cycle.' }),
    reload_threshold_amount: MoneySchema.meta({
      description:
        'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
    }).exactOptional(),
  })
  .meta({ description: 'The pricing scheme details.' })
  .meta({ ref: 'pricing_scheme' })

export type PricingScheme = z.infer<typeof PricingSchemeSchema>

export const FrequencySchema = z.any().meta({ ref: 'frequency' })

export type Frequency = z.infer<typeof FrequencySchema>

export const DateNoTimeSchema = z
  .string()
  .regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .length(10)
  .meta({
    description:
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  })
  .meta({ ref: 'date_no_time' })

export type DateNoTime = z.infer<typeof DateNoTimeSchema>

export const BillingCycleSchema = z
  .object({
    tenure_type: z
      .enum(['REGULAR', 'TRIAL'])
      .meta({
        description:
          'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
      }),
    pricing_scheme: PricingSchemeSchema.meta({
      description:
        'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    }).exactOptional(),
    frequency: FrequencySchema.meta({
      description: 'The frequency details for this billing cycle.',
    }).exactOptional(),
    total_cycles: z
      .int32()
      .min(0)
      .max(999)
      .default(1)
      .meta({
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      })
      .exactOptional(),
    sequence: z
      .int32()
      .min(1)
      .max(3)
      .default(1)
      .meta({
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
      })
      .exactOptional(),
    start_date: DateNoTimeSchema.meta({
      description:
        'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  })
  .meta({ ref: 'billing_cycle' })

export type BillingCycle = z.infer<typeof BillingCycleSchema>

export const BillingCycleListSchema = z
  .array(BillingCycleSchema)
  .min(1)
  .max(3)
  .meta({
    description:
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
  })
  .meta({ ref: 'billing_cycle_list' })

export type BillingCycleList = z.infer<typeof BillingCycleListSchema>

export const CountryCode2Schema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code-2' })

export type CountryCode2 = z.infer<typeof CountryCode2Schema>

export const ProductsSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ description: 'This value provides the category of the BIN.' })
  .meta({ ref: 'products' })

export type Products = z.infer<typeof ProductsSchema>

export const ProductsListSchema = z
  .array(ProductsSchema)
  .min(1)
  .max(256)
  .meta({
    description:
      'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
  })
  .meta({ ref: 'products_list' })

export type ProductsList = z.infer<typeof ProductsListSchema>

export const BinDetailsSchema = z
  .object({
    bin: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(25)
      .meta({
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      })
      .exactOptional(),
    issuing_bank: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The issuer of the card instrument.' })
      .exactOptional(),
    bin_country_code: CountryCode2Schema.meta({
      description:
        'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
    }).exactOptional(),
    products: ProductsListSchema.exactOptional(),
  })
  .meta({ description: 'Bank Identification Number (BIN) details used to fund a payment.' })
  .meta({ ref: 'bin_details' })

export type BinDetails = z.infer<typeof BinDetailsSchema>

export const DateYearMonthSchema = z
  .string()
  .regex(/^[0-9]{4}-(0[1-9]|1[0-2])$/)
  .length(7)
  .meta({
    description:
      'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  })
  .meta({ ref: 'date_year_month' })

export type DateYearMonth = z.infer<typeof DateYearMonthSchema>

export const CardVerificationStatusSchema = z
  .enum(['VERIFIED', 'FAILED'])
  .meta({ description: 'Verification status of Card.' })
  .meta({ ref: 'card_verification_status' })

export type CardVerificationStatus = z.infer<typeof CardVerificationStatusSchema>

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
  .meta({ ref: 'date_time' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const CardVerificationDetailsSchema = z
  .object({
    network_transaction_id: z
      .string()
      .regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
      .min(1)
      .max(1024)
      .meta({
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the network transaction id data in the 'id' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      })
      .exactOptional(),
    date: z
      .string()
      .regex(/^[0-9]+$/)
      .length(4)
      .meta({
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the date data in the 'date' field under the 'network_transaction_reference' object instead of the 'verification' object.",
        deprecated: true,
      })
      .exactOptional(),
    network: CardBrandSchema.meta({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the network data in the 'network' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      deprecated: true,
    }).exactOptional(),
    time: DateTimeSchema.meta({
      description:
        "DEPRECATED. This field is DEPRECATED. Please find the time data in the 'time' field under the 'network_transaction_reference' object instead of the 'verification' object.",
      deprecated: true,
      readOnly: true,
    }).exactOptional(),
    amount: MoneySchema.meta({
      description: 'The amount used for card verification.',
    }).exactOptional(),
    processor_response: z
      .object({
        avs_code: z
          .enum([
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
          ])
          .meta({
            description:
              'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
            readOnly: true,
          })
          .exactOptional(),
        cvv_code: z
          .enum(['E', 'I', 'M', 'N', 'P', 'S', 'U', 'X', 'All others', '0', '1', '2', '3', '4'])
          .meta({
            description:
              'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The processor response information for payment requests, such as direct credit card transactions.',
      })
      .exactOptional(),
    three_d_secure: z
      .any()
      .meta({
        description:
          "DEPRECATED. This field is DEPRECATED. Please find the 3D secure authentication data in the 'three_d_secure' object under the 'authentication_result' object instead of the 'verification' object.",
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Card Verification details including the authorization details and 3D SECURE details.',
  })
  .meta({ ref: 'card_verification_details' })

export type CardVerificationDetails = z.infer<typeof CardVerificationDetailsSchema>

export const NetworkTransactionReferenceEntitySchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
      .min(9)
      .max(36)
      .meta({
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      }),
    date: z
      .string()
      .regex(/^[0-9]+$/)
      .length(4)
      .meta({
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date.',
      })
      .exactOptional(),
    network: CardBrandSchema.meta({
      description: 'Name of the card network through which the transaction was routed.',
    }).exactOptional(),
    time: DateTimeSchema.meta({
      description: 'The date and time when the instrument was verified.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Previous network transaction reference including id and network.' })
  .meta({ ref: 'network_transaction_reference_entity' })

export type NetworkTransactionReferenceEntity = z.infer<
  typeof NetworkTransactionReferenceEntitySchema
>

export const NetworkTransactionReferenceResponseSchema =
  NetworkTransactionReferenceEntitySchema.meta({
    description: 'Previous network transaction reference including id in response.',
  }).meta({ ref: 'network_transaction_reference_response' })

export type NetworkTransactionReferenceResponse = z.infer<
  typeof NetworkTransactionReferenceResponseSchema
>

export const ParesStatusSchema = z
  .enum(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I'])
  .meta({
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  })
  .meta({ ref: 'pares_status' })

export type ParesStatus = z.infer<typeof ParesStatusSchema>

export const EnrolledSchema = z
  .enum(['Y', 'N', 'U', 'B'])
  .meta({ description: 'Status of Authentication eligibility.' })
  .meta({ ref: 'enrolled' })

export type Enrolled = z.infer<typeof EnrolledSchema>

export const ThreeDSecureAuthenticationResponseSchema = z
  .object({
    authentication_status: ParesStatusSchema.meta({
      description: "The outcome of the issuer's authentication.",
    }).exactOptional(),
    enrollment_status: EnrolledSchema.meta({
      description: 'Status of authentication eligibility.',
    }).exactOptional(),
  })
  .meta({ description: 'Results of 3D Secure Authentication.' })
  .meta({ ref: 'three_d_secure_authentication_response' })

export type ThreeDSecureAuthenticationResponse = z.infer<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const ThreeDSecureAuthenticationResponse2Schema = z
  .intersection(
    ThreeDSecureAuthenticationResponseSchema,
    z.object({
      authentication_id: z
        .string()
        .regex(/^[0-9a-zA-Z_-]+$/)
        .min(1)
        .max(255)
        .meta({
          description:
            'The externally received 3ds authentication id, to be returned in card detokenization response.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Results of 3D Secure Authentication.' })
  .meta({ ref: 'three_d_secure_authentication_response-2' })

export type ThreeDSecureAuthenticationResponse2 = z.infer<
  typeof ThreeDSecureAuthenticationResponse2Schema
>

export const CardResponseEntitySchema = z
  .object({
    name: z
      .string()
      .regex(/^[A-Za-z ]+$/)
      .min(2)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/[0-9]{2,}/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    brand: CardBrandSchema.meta({
      description: 'The card brand or network. Typically used in the response.',
      readOnly: true,
    }).exactOptional(),
    expiry: DateYearMonthSchema.meta({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    billing_address: z
      .object({
        address_line_1: z
          .string()
          .max(300)
          .meta({
            description:
              'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          })
          .exactOptional(),
        address_line_2: z
          .string()
          .max(300)
          .meta({
            description:
              'The second line of the address, for example, a suite or apartment number.',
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
              'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          })
          .exactOptional(),
        postal_code: z
          .string()
          .max(60)
          .meta({
            description:
              'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          })
          .exactOptional(),
        country_code: CountryCodeSchema,
        id: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36)
          .meta({ description: 'The resource ID of the address.' })
          .exactOptional(),
      })
      .meta({ description: 'Address request details.' })
      .exactOptional(),
    verification_status: CardVerificationStatusSchema.meta({
      description: 'Card Verification status.',
    }).exactOptional(),
    verification: CardVerificationDetailsSchema.exactOptional(),
    network_transaction_reference: NetworkTransactionReferenceResponseSchema.exactOptional(),
    authentication_result: z
      .object({ three_d_secure: ThreeDSecureAuthenticationResponse2Schema.exactOptional() })
      .meta({ description: 'Results of Authentication such as 3D Secure.' })
      .exactOptional(),
    bin_details: BinDetailsSchema.meta({
      description: 'Bank Identification Number (BIN) details used to fund a payment.',
    }).exactOptional(),
    type: CardTypeSchema.meta({ description: 'The payment card type.' }).exactOptional(),
  })
  .meta({ description: 'Full representation of a Card Payment Token.' })
  .meta({ ref: 'card_response_entity' })

export type CardResponseEntity = z.infer<typeof CardResponseEntitySchema>

export const NetworkTokenEntitySchema = z.any().meta({ ref: 'network_token_entity' })

export type NetworkTokenEntity = z.infer<typeof NetworkTokenEntitySchema>

export const CardResponseSchema = z
  .intersection(
    CardResponseEntitySchema,
    z.object({ network_token: NetworkTokenEntitySchema.exactOptional() }),
  )
  .meta({ description: 'Full representation of a Card Payment Token including network token.' })
  .meta({ ref: 'card_response' })

export type CardResponse = z.infer<typeof CardResponseSchema>

export const CardVerificationMethodSchema = z
  .enum(['SCA_WHEN_REQUIRED', 'SCA_ALWAYS'])
  .meta({ description: 'The verification method of the card.' })
  .meta({ ref: 'card_verification_method' })

export type CardVerificationMethod = z.infer<typeof CardVerificationMethodSchema>

export const MerchantPartnerCustomerIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(22)
  .meta({ description: 'The unique ID for a customer generated by PayPal.' })
  .meta({ ref: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = z.infer<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = z
  .object({
    id: MerchantPartnerCustomerIdSchema.meta({
      description: "The unique ID for a customer in merchant's or partner's system of records.",
    }).exactOptional(),
    merchant_customer_id: z
      .string()
      .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
  })
  .meta({ ref: 'customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const VaultIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(36)
  .meta({ description: 'The PayPal-generated ID for the vault token.' })
  .meta({ ref: 'vault_id' })

export type VaultId = z.infer<typeof VaultIdSchema>

export const WalletBaseSchema = z
  .object({
    description: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(128)
      .meta({
        description:
          'The description displayed to the consumer on the approval flow for a digital wallet, as well as on the merchant view of the payment token management experience. exp: PayPal.com.',
      })
      .exactOptional(),
    usage_pattern: z
      .enum([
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
      ])
      .meta({ description: 'Expected business/charge model for the billing agreement.' })
      .exactOptional(),
    shipping: z
      .object({
        name: z
          .object({
            full_name: z
              .string()
              .max(300)
              .meta({ description: "When the party is a person, the party's full name." })
              .exactOptional(),
          })
          .meta({ description: 'The name of the party.' })
          .exactOptional(),
        phone_number: z
          .object({
            country_code: z
              .string()
              .regex(/^[0-9]{1,3}?$/)
              .min(1)
              .max(3)
              .meta({
                description:
                  'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
              }),
            national_number: z
              .string()
              .regex(/^[0-9]{1,14}?$/)
              .min(1)
              .max(14)
              .meta({
                description:
                  'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
              }),
          })
          .meta({
            description:
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
          })
          .exactOptional(),
        type: z
          .enum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
          .meta({
            description:
              'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
          })
          .exactOptional(),
        address: z
          .object({
            address_line_1: z
              .string()
              .max(300)
              .meta({
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              })
              .exactOptional(),
            address_line_2: z
              .string()
              .max(300)
              .meta({
                description:
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .max(60)
              .meta({
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              })
              .exactOptional(),
            country_code: CountryCodeSchema,
          })
          .meta({
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          })
          .exactOptional(),
      })
      .meta({ description: 'The shipping details.' })
      .exactOptional(),
    permit_multiple_payment_tokens: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
      })
      .exactOptional(),
    usage_type: z
      .enum(['MERCHANT', 'PLATFORM'])
      .meta({ description: 'The usage type associated with a digital wallet payment token.' })
      .exactOptional(),
    customer_type: z
      .enum(['CONSUMER', 'BUSINESS'])
      .meta({
        description:
          'The customer type associated with a digital wallet payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
  })
  .meta({ ref: 'wallet_base' })

export type WalletBase = z.infer<typeof WalletBaseSchema>

export const EmailSchema = z
  .string()
  .regex(
    /(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .meta({ ref: 'email' })

export type Email = z.infer<typeof EmailSchema>

export const PayerBaseSchema = z
  .object({
    email_address: EmailSchema.meta({
      description: 'The email address of the payer.',
    }).exactOptional(),
    payer_id: AccountIdSchema.meta({
      description: 'The PayPal-assigned ID for the payer.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  .meta({ ref: 'payer_base' })

export type PayerBase = z.infer<typeof PayerBaseSchema>

export const PhoneTypeSchema = z
  .enum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .meta({ description: 'The phone type.' })
  .meta({ ref: 'phone_type' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const PhoneWithTypeSchema = z
  .object({
    phone_type: PhoneTypeSchema.exactOptional(),
    phone_number: z
      .object({
        national_number: z
          .string()
          .regex(/^[0-9]{1,14}?$/)
          .min(1)
          .max(14)
          .meta({
            description:
              'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
          }),
      })
      .meta({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      }),
  })
  .meta({ description: 'The phone information.' })
  .meta({ ref: 'phone_with_type' })

export type PhoneWithType = z.infer<typeof PhoneWithTypeSchema>

export const PhoneSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    extension_number: z
      .string()
      .regex(/^[0-9]{1,15}?$/)
      .min(1)
      .max(15)
      .meta({ description: 'The extension number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const PaypalWalletResponseSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                WalletBaseSchema.meta({
                  description:
                    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                }),
                z
                  .any()
                  .meta({
                    description:
                      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                  }),
              ),
              z
                .any()
                .meta({
                  description:
                    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                }),
            ),
            PayerBaseSchema,
          ),
          z.object({
            name: z
              .object({
                given_name: z
                  .string()
                  .max(140)
                  .meta({
                    description: "When the party is a person, the party's given, or first, name.",
                  })
                  .exactOptional(),
                surname: z
                  .string()
                  .max(140)
                  .meta({
                    description:
                      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The name of the party.' })
              .exactOptional(),
            phone: PhoneWithTypeSchema.meta({
              description:
                'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
            }).exactOptional(),
            address: z
              .object({
                address_line_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  })
                  .exactOptional(),
                address_line_2: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  })
                  .exactOptional(),
                admin_area_2: z
                  .string()
                  .max(120)
                  .meta({
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  })
                  .exactOptional(),
                admin_area_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  })
                  .exactOptional(),
                postal_code: z
                  .string()
                  .max(60)
                  .meta({
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  })
                  .exactOptional(),
                country_code: CountryCodeSchema,
              })
              .meta({
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              })
              .exactOptional(),
          }),
        ),
        z
          .object({})
          .meta({
            description:
              'The customer who approves and pays for the order. The customer is also known as the payer.',
            readOnly: true,
          }),
      ),
      z.object({
        account_id: AccountIdSchema.meta({
          description: 'The account identifier for a PayPal account.',
          readOnly: true,
        }).exactOptional(),
        phone_number: PhoneSchema.meta({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
          readOnly: true,
        }).exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'Full representation of a PayPal Payment Token.' }),
  )
  .meta({ ref: 'paypal_wallet_response' })

export type PaypalWalletResponse = z.infer<typeof PaypalWalletResponseSchema>

export const VenmoResponseSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                WalletBaseSchema.meta({
                  description:
                    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                }),
                z
                  .any()
                  .meta({
                    description:
                      'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                  }),
              ),
              z
                .any()
                .meta({
                  description:
                    'Resource consolidating common request and response attributes for vaulting a Digital Wallet.',
                }),
            ),
            PayerBaseSchema,
          ),
          z.object({
            name: z
              .object({
                given_name: z
                  .string()
                  .max(140)
                  .meta({
                    description: "When the party is a person, the party's given, or first, name.",
                  })
                  .exactOptional(),
                surname: z
                  .string()
                  .max(140)
                  .meta({
                    description:
                      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The name of the party.' })
              .exactOptional(),
            phone: PhoneWithTypeSchema.meta({
              description:
                'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
            }).exactOptional(),
            address: z
              .object({
                address_line_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  })
                  .exactOptional(),
                address_line_2: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  })
                  .exactOptional(),
                admin_area_2: z
                  .string()
                  .max(120)
                  .meta({
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  })
                  .exactOptional(),
                admin_area_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  })
                  .exactOptional(),
                postal_code: z
                  .string()
                  .max(60)
                  .meta({
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  })
                  .exactOptional(),
                country_code: CountryCodeSchema,
              })
              .meta({
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              })
              .exactOptional(),
          }),
        ),
        z
          .object({})
          .meta({
            description:
              'The customer who approves and pays for the order. The customer is also known as the payer.',
            readOnly: true,
          }),
      ),
      z.object({
        user_name: z
          .string()
          .regex(/^[-a-zA-Z0-9_]*$/)
          .min(1)
          .max(50)
          .meta({ description: 'The Venmo username, as chosen by the user.' })
          .exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'Full representation of a Venmo Payment Token.' }),
  )
  .meta({ ref: 'venmo_response' })

export type VenmoResponse = z.infer<typeof VenmoResponseSchema>

export const PaymentSourceSchema = z
  .object({
    card: CardResponseSchema.exactOptional(),
    paypal: PaypalWalletResponseSchema.exactOptional(),
    venmo: VenmoResponseSchema.exactOptional(),
    apple_pay: ApplePayPaymentTokenResponseSchema.exactOptional(),
  })
  .meta({ description: 'The vaulted payment method details.' })
  .meta({ ref: 'payment_source' })

export type PaymentSource = z.infer<typeof PaymentSourceSchema>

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
  .meta({ ref: 'link_description' })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(32)
  .meta({
    description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
    readOnly: true,
  })
  .meta({ ref: 'link_description_list' })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const PaymentTokenResponseSchema = z
  .object({
    id: VaultIdSchema.meta({
      description: 'The PayPal-generated ID for the vault token.',
    }).exactOptional(),
    customer: CustomerSchema.meta({
      description: "Customer in merchant's or partner's system of records.",
    }).exactOptional(),
    payment_source: PaymentSourceSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'Full representation of a saved payment token.' })
  .meta({ ref: 'payment_token_response' })

export type PaymentTokenResponse = z.infer<typeof PaymentTokenResponseSchema>

export const PaymentTokenResponseListSchema = z
  .array(PaymentTokenResponseSchema)
  .min(0)
  .max(64)
  .meta({ ref: 'payment_token_response_list' })

export type PaymentTokenResponseList = z.infer<typeof PaymentTokenResponseListSchema>

export const CustomerVaultPaymentTokensResponseSchema = z
  .object({
    total_items: z
      .int()
      .min(1)
      .max(50)
      .meta({ description: 'Total number of items.' })
      .exactOptional(),
    total_pages: z
      .int()
      .min(1)
      .max(10)
      .meta({ description: 'Total number of pages.' })
      .exactOptional(),
    customer: z
      .object({
        id: MerchantPartnerCustomerIdSchema.meta({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }).exactOptional(),
        merchant_customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
      })
      .exactOptional(),
    payment_tokens: PaymentTokenResponseListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'Collection of payment tokens saved for a given customer.' })
  .meta({ ref: 'customer_vault_payment_tokens_response' })

export type CustomerVaultPaymentTokensResponse = z.infer<
  typeof CustomerVaultPaymentTokensResponseSchema
>

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(4)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    readOnly: true,
  })
  .meta({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

export const NetworkTransactionReferenceRequestSchema = z
  .any()
  .meta({ ref: 'network_transaction_reference_request' })

export type NetworkTransactionReferenceRequest = z.infer<
  typeof NetworkTransactionReferenceRequestSchema
>

export const TokenIdRequestSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The PayPal-generated ID for the token.' }),
    type: z
      .literal('SETUP_TOKEN')
      .meta({ description: 'The tokenization method that generated the ID.' }),
  })
  .meta({ description: 'The Tokenized Payment Source representing a Request to Vault a Token.' })
  .meta({ ref: 'token_id_request' })

export type TokenIdRequest = z.infer<typeof TokenIdRequestSchema>

export const DefinitionsPaymentSourceSchema = z
  .object({
    card: z
      .object({
        name: z
          .string()
          .regex(/^.{1,300}$/)
          .min(1)
          .max(300)
          .meta({ description: "The card holder's name as it appears on the card." })
          .exactOptional(),
        number: z
          .string()
          .regex(/^[0-9]{13,19}$/)
          .min(13)
          .max(19)
          .meta({ description: 'The primary account number (PAN) for the payment card.' })
          .exactOptional(),
        expiry: DateYearMonthSchema.meta({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        security_code: z
          .string()
          .regex(/^[0-9]{3,4}$/)
          .min(3)
          .max(4)
          .meta({
            description:
              'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
          })
          .exactOptional(),
        brand: CardBrandSchema.meta({
          description: 'The card brand or network. Typically used in the response.',
        }).exactOptional(),
        billing_address: z
          .object({
            address_line_1: z
              .string()
              .max(300)
              .meta({
                description:
                  'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
              })
              .exactOptional(),
            address_line_2: z
              .string()
              .max(300)
              .meta({
                description:
                  'The second line of the address, for example, a suite or apartment number.',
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
                  'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .max(60)
              .meta({
                description:
                  'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
              })
              .exactOptional(),
            country_code: CountryCodeSchema,
          })
          .meta({
            description:
              'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          })
          .exactOptional(),
        network_transaction_reference: NetworkTransactionReferenceRequestSchema.exactOptional(),
      })
      .meta({ description: 'A Resource representing a request to vault a Card.' })
      .exactOptional(),
    token: TokenIdRequestSchema.exactOptional(),
  })
  .meta({ description: 'The payment method to vault with the instrument details.' })
  .meta({ ref: 'definitions-payment_source' })

export type DefinitionsPaymentSource = z.infer<typeof DefinitionsPaymentSourceSchema>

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
    links: DefinitionsLinkDescriptionListSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })
  .meta({ ref: 'error_details-2' })

export type ErrorDetails2 = z.infer<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = z
  .array(ErrorDetails2Schema)
  .meta({ description: 'An array of additional details about the error.' })
  .meta({ ref: 'error_details_list' })

export type ErrorDetailsList = z.infer<typeof ErrorDetailsListSchema>

export const ErrorDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .meta({
    description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'error_definitions-link_description_list' })

export type ErrorDefinitionsLinkDescriptionList = z.infer<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = z
  .object({
    name: z.string().meta({ description: 'The human-readable, unique name of the error.' }),
    message: z.string().meta({ description: 'The message that describes the error.' }),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    details: ErrorDetailsListSchema.exactOptional(),
    links: ErrorDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The error details.' })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .meta({ ref: 'error_location' })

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
  .meta({ ref: 'error_details' })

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
  .meta({ ref: 'error_link_description' })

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
  .meta({ ref: 'error_400' })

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
  .meta({ ref: 'error_401' })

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
  .meta({ ref: 'error_403' })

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
  .meta({ ref: 'error_404' })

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
  .meta({ ref: 'error_409' })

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
  .meta({ ref: 'error_415' })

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
  .meta({ ref: 'error_422' })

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
  .meta({ ref: 'error_500' })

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
  .meta({ ref: 'error_503' })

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
  .meta({ ref: 'error_default' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const LanguageSchema = z
  .string()
  .regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .min(2)
  .max(10)
  .meta({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  })
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const VaultInstructionSchema = z
  .enum(['ON_CREATE_PAYMENT_TOKENS', 'ON_PAYER_APPROVAL'])
  .default('ON_CREATE_PAYMENT_TOKENS')
  .meta({
    description: 'Vault Instruction on action to be performed after a successful payer approval.',
  })
  .meta({ ref: 'vault_instruction' })

export type VaultInstruction = z.infer<typeof VaultInstructionSchema>

export const ExperienceContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(300)
      .meta({
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    locale: LanguageSchema.meta({
      description:
        'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
    }).exactOptional(),
    return_url: z
      .url()
      .min(1)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      })
      .exactOptional(),
    cancel_url: z
      .url()
      .min(1)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
      })
      .exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({ description: 'The shipping preference. This only applies to PayPal payment source.' })
      .exactOptional(),
    vault_instruction: VaultInstructionSchema.meta({
      description: 'Vault Instruction on action to be performed after a successful payer approval.',
    }).exactOptional(),
  })
  .meta({ description: 'Customizes the Vault creation flow experience for your customers.' })
  .meta({ ref: 'experience_context' })

export type ExperienceContext = z.infer<typeof ExperienceContextSchema>

export const OneTimeChargesSchema = z
  .object({
    setup_fee: MoneySchema.meta({
      description: 'The setup fee for the recurring plan.',
    }).exactOptional(),
    shipping_amount: MoneySchema.meta({
      description: 'The shipping amount due at the time of checkout.',
    }).exactOptional(),
    taxes: MoneySchema.meta({
      description: 'The taxes due at the time of checkout.',
    }).exactOptional(),
    product_price: MoneySchema.meta({
      description: 'The product price for any one-time product purchased at the time of checkout.',
    }).exactOptional(),
    subtotal: MoneySchema.meta({
      description:
        'The subtotal at the time of checkout. This is calculated by using the formula x + y + z where x is first-recurring-charge, y is setup-fee and z is item-price.',
      readOnly: true,
    }).exactOptional(),
    total_amount: MoneySchema.meta({
      description:
        'The total amount at the time of checkout. This is calculated by using the formula x + y + z where x is subtotal, y is shipping-amount and z is taxes.',
    }),
  })
  .meta({ description: 'The one-time charge info at the time of checkout.' })
  .meta({ ref: 'one_time_charges' })

export type OneTimeCharges = z.infer<typeof OneTimeChargesSchema>

export const PaymentTokenRequestSchema = z
  .object({
    customer: z
      .object({
        id: MerchantPartnerCustomerIdSchema.meta({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }).exactOptional(),
        merchant_customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
      })
      .exactOptional(),
    payment_source: DefinitionsPaymentSourceSchema,
  })
  .meta({
    description:
      'Payment Token Request where the `source` defines the type of instrument to be stored.',
  })
  .meta({ ref: 'payment_token_request' })

export type PaymentTokenRequest = z.infer<typeof PaymentTokenRequestSchema>

export const PaymentTokenStatusSchema = z
  .enum(['CREATED', 'PAYER_ACTION_REQUIRED', 'APPROVED', 'VAULTED', 'TOKENIZED'])
  .default('CREATED')
  .meta({ description: 'The status of the payment token.' })
  .meta({ ref: 'payment_token_status' })

export type PaymentTokenStatus = z.infer<typeof PaymentTokenStatusSchema>

export const ProductOverrideSchema = z.any().meta({ ref: 'product_override' })

export type ProductOverride = z.infer<typeof ProductOverrideSchema>

export const PlanSchema = z
  .object({
    billing_cycles: BillingCycleListSchema,
    product: ProductOverrideSchema.meta({
      description: 'Product details associated with any one-time product purchase.',
    }).exactOptional(),
    one_time_charges: OneTimeChargesSchema.meta({
      description: 'Price and currency for any one-time charges due at plan signup.',
    }),
    name: z
      .string()
      .regex(/^[A-Za-z0-9() +',.:-]+$/)
      .min(1)
      .max(127)
      .meta({ description: 'Name of the recurring plan.' })
      .exactOptional(),
  })
  .meta({
    description: 'The merchant level Recurring Billing plan metadata for the Billing Agreement.',
  })
  .meta({ ref: 'plan' })

export type Plan = z.infer<typeof PlanSchema>

export const PaypalWalletRequestSchema = z
  .intersection(
    WalletBaseSchema,
    z.object({
      billing_plan: PlanSchema.exactOptional(),
      experience_context: ExperienceContextSchema.exactOptional(),
    }),
  )
  .meta({ description: 'A resource representing a request to vault PayPal Wallet.' })
  .meta({ ref: 'paypal_wallet_request' })

export type PaypalWalletRequest = z.infer<typeof PaypalWalletRequestSchema>

export const VenmoRequestSchema = z
  .intersection(
    z.intersection(
      WalletBaseSchema,
      z.object({
        experience_context: z
          .object({
            brand_name: z
              .string()
              .regex(/^.*$/)
              .min(1)
              .max(300)
              .meta({
                description:
                  'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
              })
              .exactOptional(),
            shipping_preference: z
              .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
              .default('GET_FROM_FILE')
              .meta({
                description: 'The shipping preference. This only applies to PayPal payment source.',
              })
              .exactOptional(),
            vault_instruction: VaultInstructionSchema.meta({
              description:
                'Vault Instruction on action to be performed after a successful payer approval.',
            }).exactOptional(),
          })
          .meta({
            description: 'Customizes the Vault creation flow experience for your customers.',
          })
          .exactOptional(),
      }),
    ),
    z.object({}).meta({ description: 'A resource representing a request to vault Venmo.' }),
  )
  .meta({ ref: 'venmo_request' })

export type VenmoRequest = z.infer<typeof VenmoRequestSchema>

export const SetupTokenRequestSchema = z
  .object({
    customer: z
      .object({
        id: MerchantPartnerCustomerIdSchema.meta({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }).exactOptional(),
        merchant_customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
      })
      .exactOptional(),
    payment_source: z
      .object({
        card: z
          .object({
            name: z
              .string()
              .regex(/^.{1,300}$/)
              .min(1)
              .max(300)
              .meta({ description: "The card holder's name as it appears on the card." })
              .exactOptional(),
            number: z
              .string()
              .regex(/^[0-9]{13,19}$/)
              .min(13)
              .max(19)
              .meta({ description: 'The primary account number (PAN) for the payment card.' })
              .exactOptional(),
            expiry: DateYearMonthSchema.meta({
              description:
                'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }).exactOptional(),
            security_code: z
              .string()
              .regex(/^[0-9]{3,4}$/)
              .min(3)
              .max(4)
              .meta({
                description:
                  'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
              })
              .exactOptional(),
            brand: CardBrandSchema.meta({
              description: 'The card brand or network. Typically used in the response.',
            }).exactOptional(),
            billing_address: z
              .object({
                address_line_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
                  })
                  .exactOptional(),
                address_line_2: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The second line of the address, for example, a suite or apartment number.',
                  })
                  .exactOptional(),
                admin_area_2: z
                  .string()
                  .max(120)
                  .meta({
                    description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
                  })
                  .exactOptional(),
                admin_area_1: z
                  .string()
                  .max(300)
                  .meta({
                    description:
                      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
                  })
                  .exactOptional(),
                postal_code: z
                  .string()
                  .max(60)
                  .meta({
                    description:
                      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                  })
                  .exactOptional(),
                country_code: CountryCodeSchema,
              })
              .meta({
                description:
                  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
              })
              .exactOptional(),
            verification_method: CardVerificationMethodSchema.meta({
              description:
                'The API caller can opt in to verify the payment token through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
            }).exactOptional(),
            experience_context: z
              .object({
                brand_name: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(300)
                  .meta({
                    description:
                      'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
                  })
                  .exactOptional(),
                locale: LanguageSchema.meta({
                  description:
                    'The BCP 47-formatted locale of pages that the PayPal vaulting experience shows. PayPal supports a five-character code. For example, `DA-DK`, `HE-IL`, `ID-ID`, `JA-JP`, `NO-NO`, `PT-BR`, `RU-RU`, `SV-SE`, `TH-TH`, `ZH-CN`, `ZH-HK`, or `ZH-TW`.',
                }).exactOptional(),
                return_url: z
                  .url()
                  .min(1)
                  .max(4000)
                  .meta({
                    description:
                      'The URL where the customer is redirected after customer approves leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                  })
                  .exactOptional(),
                cancel_url: z
                  .url()
                  .min(1)
                  .max(4000)
                  .meta({
                    description:
                      'The URL where the customer is redirected after customer cancels or leaves the flow. It is a required field for contingency flows like PayPal wallet, 3DS.',
                  })
                  .exactOptional(),
                vault_instruction: VaultInstructionSchema.meta({
                  description:
                    'Vault Instruction on action to be performed after a successful payer approval.',
                }).exactOptional(),
              })
              .meta({
                description: 'Customizes the Vault creation flow experience for your customers.',
              })
              .exactOptional(),
            network_transaction_reference: NetworkTransactionReferenceRequestSchema.exactOptional(),
          })
          .meta({ description: 'A Resource representing a request to vault a Card.' })
          .exactOptional(),
        paypal: PaypalWalletRequestSchema.exactOptional(),
        venmo: VenmoRequestSchema.exactOptional(),
        token: TokenIdRequestSchema.exactOptional(),
      })
      .meta({ description: 'The payment method to vault with the instrument details.' }),
  })
  .meta({
    description:
      'Setup Token Request where the `source` defines the type of instrument to be stored.',
  })
  .meta({ ref: 'setup_token_request' })

export type SetupTokenRequest = z.infer<typeof SetupTokenRequestSchema>

export const SetupTokenResponseSchema = z
  .object({
    id: VaultIdSchema.meta({
      description: 'The PayPal-generated ID for the vault token.',
    }).exactOptional(),
    customer: z
      .object({
        id: MerchantPartnerCustomerIdSchema.meta({
          description: "The unique ID for a customer in merchant's or partner's system of records.",
        }).exactOptional(),
        merchant_customer_id: z
          .string()
          .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object defines a customer in your system. Use it to manage customer profiles, save payment methods and contact details.',
      })
      .exactOptional(),
    status: PaymentTokenStatusSchema.meta({
      description: 'The status of the payment token.',
    }).exactOptional(),
    payment_source: z
      .object({
        card: z
          .intersection(
            z.intersection(CardResponseEntitySchema, z.object({})),
            z
              .object({})
              .meta({
                description: 'Full representation of a Card Payment Token including network token.',
              }),
          )
          .exactOptional(),
        paypal: PaypalWalletResponseSchema.exactOptional(),
        venmo: VenmoResponseSchema.exactOptional(),
      })
      .meta({ description: 'The setup payment method details.' })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'Minimal representation of a cached setup token.' })
  .meta({ ref: 'setup_token_response' })

export type SetupTokenResponse = z.infer<typeof SetupTokenResponseSchema>

export const PaypalRequestIdParamsSchema = resolver(z.string().regex(/^.*$/).min(1).max(10000))
export const CustomerIdParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-zA-Z_-]+$/)
    .min(7)
    .max(36),
)
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(5),
    )
    .default(5),
)
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(10),
    )
    .default(1),
)
export const TotalRequiredParamsSchema = resolver(z.stringbool().default(false))
export const IdParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9a-zA-Z_-]+$/)
    .min(7)
    .max(36),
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
