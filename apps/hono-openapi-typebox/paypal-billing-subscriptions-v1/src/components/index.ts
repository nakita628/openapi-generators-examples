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

export const _400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _401Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ACCOUNT_STATUS')),
            description: Type.Optional(Type.Literal('Account validations failed for the user.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '401' },
)

export type _401 = Static<typeof _401Schema>

export const _403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '403' },
)

export type _403 = Static<typeof _403Schema>

export const _404Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_RESOURCE_ID')),
            description: Type.Optional(
              Type.Literal(
                'Specified resource ID does not exist. Please check the resource ID and try again.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '404' },
)

export type _404 = Static<typeof _404Schema>

export const _422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal('All currency codes in the request should be of similar value.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Only one free trial billing cycle is allowed.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED')),
            description: Type.Optional(Type.Literal('Only two trial billing cycles are allowed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REGULAR_BILLING_CYCLE')),
            description: Type.Optional(
              Type.Literal('Plan should have at least one regular billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED')),
            description: Type.Optional(Type.Literal('Only one regular billing cycle is allowed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: Type.Optional(
              Type.Literal('Billing cycle sequence should start with `1` and be consecutive.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: Type.Optional(
              Type.Literal('Trial Billing cycle should precede regular billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_TRIAL_BILLING_TOTAL_CYCLES')),
            description: Type.Optional(
              Type.Literal("Total cycles for trial billing must be greater than '0'."),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: Type.Optional(Type.Literal('Free tiers are not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(Type.Literal('Tier(s) are missing for some quantities.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(
              Type.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_MODEL')),
            description: Type.Optional(
              Type.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: Type.Optional(
              Type.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_QUANTITY_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Quantity is always supported for volume and tiered plans.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_NOT_SUPPORTED_FOR_RECEIVER')),
            description: Type.Optional(
              Type.Literal('This currency cannot be accepted for this recipient’s account.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_METADATA_CUSTOM_NOTE')),
            description: Type.Optional(
              Type.Literal('Merchant custom note cannot exceed 255 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_METADATA_INVOICE_ID')),
            description: Type.Optional(Type.Literal('Invoice id cannot exceed 127 characters.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '422' },
)

export type _422 = Static<typeof _422Schema>

export const AccountIdSchema = Type.String({
  ref: 'account_id',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description: 'The account identifier for a PayPal account.',
})

export type AccountId = Static<typeof AccountIdSchema>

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

export const AmountWithBreakdownSchema = Type.Object(
  {
    gross_amount: MoneySchema,
    total_item_amount: Type.Optional(MoneySchema),
    fee_amount: Type.Optional(MoneySchema),
    shipping_amount: Type.Optional(MoneySchema),
    tax_amount: Type.Optional(MoneySchema),
    net_amount: Type.Optional(MoneySchema),
  },
  {
    ref: 'amount_with_breakdown',
    description:
      'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
  },
)

export type AmountWithBreakdown = Static<typeof AmountWithBreakdownSchema>

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Static<typeof LanguageSchema>

export const PayeePaymentMethodPreferenceSchema = Type.Optional(
  Type.Union([Type.Literal('UNRESTRICTED'), Type.Literal('IMMEDIATE_PAYMENT_REQUIRED')], {
    ref: 'payee_payment_method_preference',
    description: 'The merchant-preferred payment methods.',
    default: 'UNRESTRICTED',
  }),
)

export type PayeePaymentMethodPreference = Static<typeof PayeePaymentMethodPreferenceSchema>

export const ApplicationContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site.',
      }),
    ),
    locale: Type.Optional(LanguageSchema),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description: 'The location from which the shipping address is derived.',
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    user_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('SUBSCRIBE_NOW')], {
        description:
          'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
        default: 'SUBSCRIBE_NOW',
      }),
    ),
    payment_method: Type.Optional(
      Type.Object(
        { payee_preferred: Type.Optional(PayeePaymentMethodPreferenceSchema) },
        { description: 'The customer and merchant payment preferences.' },
      ),
    ),
    return_url: Type.String({
      format: 'uri',
      minLength: 10,
      maxLength: 4000,
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
    }),
    cancel_url: Type.String({
      format: 'uri',
      minLength: 10,
      maxLength: 4000,
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
    }),
  },
  {
    ref: 'application_context',
    description:
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  },
)

export type ApplicationContext = Static<typeof ApplicationContextSchema>

export const LiabilityShiftSchema = Type.Union(
  [Type.Literal('NO'), Type.Literal('POSSIBLE'), Type.Literal('UNKNOWN')],
  {
    ref: 'liability_shift',
    description: "Liability shift indicator. The outcome of the issuer's authentication.",
  },
)

export type LiabilityShift = Static<typeof LiabilityShiftSchema>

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

export const AuthenticationResponseSchema = Type.Object(
  {
    liability_shift: Type.Optional(LiabilityShiftSchema),
    three_d_secure: Type.Optional(ThreeDSecureAuthenticationResponseSchema),
  },
  { ref: 'authentication_response', description: 'Results of Authentication such as 3D Secure.' },
)

export type AuthenticationResponse = Static<typeof AuthenticationResponseSchema>

export const PricingTierSchema = Type.Object(
  {
    starting_quantity: Type.String({
      pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
      minLength: 1,
      maxLength: 32,
      description: 'The starting quantity for the tier.',
    }),
    ending_quantity: Type.Optional(
      Type.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The ending quantity for the tier. Optional for the last tier.',
      }),
    ),
    amount: MoneySchema,
  },
  { ref: 'pricing_tier', description: 'The pricing tier details.' },
)

export type PricingTier = Static<typeof PricingTierSchema>

export const PricingTierListSchema = Type.Array(PricingTierSchema, {
  ref: 'pricing_tier_list',
  minItems: 1,
  maxItems: 32,
  description:
    'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
})

export type PricingTierList = Static<typeof PricingTierListSchema>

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

export const PricingSchemeSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description: 'The version of the pricing scheme.',
        readOnly: true,
      }),
    ),
    fixed_price: Type.Optional(MoneySchema),
    pricing_model: Type.Optional(
      Type.Union([Type.Literal('VOLUME'), Type.Literal('TIERED')], {
        description: 'The pricing model for tiered plan. The `tiers` parameter is required.',
      }),
    ),
    tiers: Type.Optional(PricingTierListSchema),
    create_time: Type.Optional(DateTimeSchema),
    update_time: Type.Optional(DateTimeSchema),
  },
  { ref: 'pricing_scheme', description: 'The pricing scheme details.' },
)

export type PricingScheme = Static<typeof PricingSchemeSchema>

export const FrequencySchema = Type.Object(
  {
    interval_unit: Type.Union(
      [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH'), Type.Literal('YEAR')],
      { description: 'The interval at which the subscription is charged or billed.' },
    ),
    interval_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 365,
        description:
          'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
        default: 1,
      }),
    ),
  },
  { ref: 'frequency', description: 'The frequency of the billing cycle.' },
)

export type Frequency = Static<typeof FrequencySchema>

export const BillingCycleSchema = Type.Object(
  {
    pricing_scheme: Type.Optional(PricingSchemeSchema),
    frequency: FrequencySchema,
    tenure_type: Type.Union([Type.Literal('REGULAR'), Type.Literal('TRIAL')], {
      description:
        'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
    }),
    sequence: Type.Integer({
      minimum: 1,
      maximum: 99,
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
    total_cycles: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
  },
  { ref: 'billing_cycle', description: 'The billing cycle details.' },
)

export type BillingCycle = Static<typeof BillingCycleSchema>

export const BillingCycleListSchema = Type.Array(BillingCycleSchema, {
  ref: 'billing_cycle_list',
  minItems: 1,
  maxItems: 12,
  description:
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
})

export type BillingCycleList = Static<typeof BillingCycleListSchema>

export const BillingCycleOverrideSchema = Type.Object(
  {
    pricing_scheme: Type.Optional(PricingSchemeSchema),
    sequence: Type.Integer({
      minimum: 1,
      maximum: 99,
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
    total_cycles: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      }),
    ),
  },
  {
    ref: 'billing_cycle_override',
    description:
      'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  },
)

export type BillingCycleOverride = Static<typeof BillingCycleOverrideSchema>

export const BillingCycleOverrideListSchema = Type.Array(BillingCycleOverrideSchema, {
  ref: 'billing_cycle_override_list',
  minItems: 1,
  maxItems: 12,
  description:
    'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
})

export type BillingCycleOverrideList = Static<typeof BillingCycleOverrideListSchema>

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

export const MerchantPartnerCustomerIdSchema = Type.String({
  ref: 'merchant_partner_customer_id',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  description: 'The unique ID for a customer generated by PayPal.',
})

export type MerchantPartnerCustomerId = Static<typeof MerchantPartnerCustomerIdSchema>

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

export const CustomerSchema = Type.Object(
  {
    id: Type.Optional(MerchantPartnerCustomerIdSchema),
    email_address: Type.Optional(EmailSchema),
    phone: Type.Optional(PhoneWithTypeSchema),
  },
  { ref: 'customer', description: "The details about a customer in PayPal's system of record." },
)

export type Customer = Static<typeof CustomerSchema>

export const StoreInVaultInstructionSchema = Type.Literal('ON_SUCCESS', {
  ref: 'store_in_vault_instruction',
  description: 'Defines how and when the payment source gets vaulted.',
})

export type StoreInVaultInstruction = Static<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = Type.Object(
  { store_in_vault: Type.Optional(StoreInVaultInstructionSchema) },
  {
    ref: 'vault_instruction_base',
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  },
)

export type VaultInstructionBase = Static<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = Type.Object(
  {
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCA_ALWAYS'),
          Type.Literal('SCA_WHEN_REQUIRED'),
          Type.Literal('3D_SECURE'),
          Type.Literal('AVS_CVV'),
        ],
        { description: 'The method used for card verification.', default: 'SCA_WHEN_REQUIRED' },
      ),
    ),
  },
  {
    ref: 'card_verification',
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  },
)

export type CardVerification = Static<typeof CardVerificationSchema>

export const CardAttributesSchema = Type.Object(
  {
    customer: Type.Optional(CustomerSchema),
    vault: Type.Optional(VaultInstructionBaseSchema),
    verification: Type.Optional(CardVerificationSchema),
  },
  {
    ref: 'card_attributes',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export type CardAttributes = Static<typeof CardAttributesSchema>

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
  description: 'An array of request-related HATEOAS links.',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const VaultResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The PayPal-generated ID for the saved payment source.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('VAULTED'), Type.Literal('CREATED'), Type.Literal('APPROVED')], {
        description: 'The vault status.',
        deprecated: true,
      }),
    ),
    customer: Type.Optional(
      Type.Object(
        { id: Type.Optional(MerchantPartnerCustomerIdSchema) },
        { description: "The details about a customer in PayPal's system of record." },
      ),
    ),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { ref: 'vault_response', description: 'The details about a saved payment source.' },
)

export type VaultResponse = Static<typeof VaultResponseSchema>

export const CardAttributesResponseSchema = Type.Object(
  { vault: Type.Optional(VaultResponseSchema) },
  {
    ref: 'card_attributes_response',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export type CardAttributesResponse = Static<typeof CardAttributesResponseSchema>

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
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  },
)

export type CardBrand = Static<typeof CardBrandSchema>

export const CardBrandListSchema = Type.Array(CardBrandSchema, {
  ref: 'card_brand_list',
  minItems: 1,
  maxItems: 256,
  description: 'Array of brands or networks associated with the card.',
  readOnly: true,
})

export type CardBrandList = Static<typeof CardBrandListSchema>

export const DateYearMonthSchema = Type.String({
  ref: 'date_year_month',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export type DateYearMonth = Static<typeof DateYearMonthSchema>

export const CardFromRequestSchema = Type.Object(
  {
    expiry: Type.Optional(DateYearMonthSchema),
    last_digits: Type.Optional(
      Type.String({
        pattern: '[0-9]{2,}',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'card_from_request',
    description: 'Representation of card details as received in the request.',
  },
)

export type CardFromRequest = Static<typeof CardFromRequestSchema>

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

export const CardResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '[0-9]{2,}',
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: Type.Optional(CardBrandSchema),
    available_networks: Type.Optional(CardBrandListSchema),
    type: Type.Optional(CardTypeSchema),
    authentication_result: Type.Optional(AuthenticationResponseSchema),
    attributes: Type.Optional(CardAttributesResponseSchema),
    from_request: Type.Optional(CardFromRequestSchema),
    expiry: Type.Optional(DateYearMonthSchema),
    bin_details: Type.Optional(BinDetailsSchema),
  },
  {
    ref: 'card_response',
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  },
)

export type CardResponse = Static<typeof CardResponseSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CardResponseWithBillingAddressSchema = Type.Intersect(
  [
    CardResponseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          minLength: 2,
          maxLength: 300,
          description: "The card holder's name as it appears on the card.",
        }),
      ),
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
      expiry: Type.Optional(DateYearMonthSchema),
      currency_code: Type.Optional(CurrencyCodeSchema),
    }),
    Type.Object(
      {},
      {
        description:
          'The payment card used to fund the payment. Card can be a credit or debit card.',
      },
    ),
  ],
  { ref: 'card_response_with_billing_address' },
)

export type CardResponseWithBillingAddress = Static<typeof CardResponseWithBillingAddressSchema>

export const CycleExecutionSchema = Type.Object(
  {
    tenure_type: Type.Union([Type.Literal('REGULAR'), Type.Literal('TRIAL')], {
      description: 'The type of the billing cycle.',
      readOnly: true,
    }),
    sequence: Type.Integer({
      minimum: 0,
      maximum: 99,
      description: 'The order in which to run this cycle among other billing cycles.',
    }),
    cycles_completed: Type.Integer({
      minimum: 0,
      maximum: 9999,
      description: 'The number of billing cycles that have completed.',
      readOnly: true,
    }),
    cycles_remaining: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9999,
        description:
          'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
        readOnly: true,
      }),
    ),
    current_pricing_scheme_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 99,
        description: 'The active pricing scheme version for the billing cycle.',
        readOnly: true,
      }),
    ),
    total_cycles: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'cycle_execution',
    description: 'The regular and trial execution details for a billing cycle.',
  },
)

export type CycleExecution = Static<typeof CycleExecutionSchema>

export const CycleExecutionListSchema = Type.Array(CycleExecutionSchema, {
  ref: 'cycle_execution_list',
  minItems: 0,
  maxItems: 3,
  description: 'The trial and regular billing executions.',
  readOnly: true,
})

export type CycleExecutionList = Static<typeof CycleExecutionListSchema>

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

export const FailedPaymentDetailsSchema = Type.Object(
  {
    amount: MoneySchema,
    time: DateTimeSchema,
    reason_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_DENIED'),
          Type.Literal('INTERNAL_SERVER_ERROR'),
          Type.Literal('PAYEE_ACCOUNT_RESTRICTED'),
          Type.Literal('PAYER_ACCOUNT_RESTRICTED'),
          Type.Literal('PAYER_CANNOT_PAY'),
          Type.Literal('SENDING_LIMIT_EXCEEDED'),
          Type.Literal('TRANSACTION_RECEIVING_LIMIT_EXCEEDED'),
          Type.Literal('CURRENCY_MISMATCH'),
        ],
        { description: 'The reason code for the payment failure.', readOnly: true },
      ),
    ),
    next_payment_retry_time: Type.Optional(DateTimeSchema),
  },
  {
    ref: 'failed_payment_details',
    description: 'The details for the failed payment of the subscription.',
  },
)

export type FailedPaymentDetails = Static<typeof FailedPaymentDetailsSchema>

export const LastPaymentDetailsSchema = Type.Object({
  amount: Type.Optional(MoneySchema),
  time: Type.Optional(DateTimeSchema),
})

export type LastPaymentDetails = Static<typeof LastPaymentDetailsSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  minItems: 1,
  maxItems: 10,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const MerchantInventorySchema = Type.Any({ ref: 'merchant_inventory' })

export type MerchantInventory = Static<typeof MerchantInventorySchema>

export const NameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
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
    middle_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: Type.Optional(
      Type.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { ref: 'name', description: 'The name of the party.' },
)

export type Name = Static<typeof NameSchema>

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

export const PayerBaseSchema = Type.Object(
  { email_address: Type.Optional(EmailSchema), payer_id: Type.Optional(AccountIdSchema) },
  {
    ref: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export type PayerBase = Static<typeof PayerBaseSchema>

export const PaymentPreferencesSchema = Type.Object(
  {
    auto_bill_outstanding: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
        default: true,
      }),
    ),
    setup_fee: Type.Optional(MoneySchema),
    setup_fee_failure_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('CANCEL')], {
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
        default: 'CANCEL',
      }),
    ),
    payment_failure_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
        default: 0,
      }),
    ),
  },
  { ref: 'payment_preferences', description: 'The payment preferences for a subscription.' },
)

export type PaymentPreferences = Static<typeof PaymentPreferencesSchema>

export const PaymentPreferencesOverrideSchema = Type.Object(
  {
    auto_bill_outstanding: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
      }),
    ),
    setup_fee: Type.Optional(MoneySchema),
    setup_fee_failure_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('CANCEL')], {
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
      }),
    ),
    payment_failure_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
      }),
    ),
  },
  {
    ref: 'payment_preferences_override',
    description: 'The payment preferences to override at subscription level.',
  },
)

export type PaymentPreferencesOverride = Static<typeof PaymentPreferencesOverrideSchema>

export const PaymentSourceSchema = Type.Object(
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
          attributes: Type.Optional(CardAttributesSchema),
        },
        {
          description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
        },
      ),
    ),
  },
  {
    ref: 'payment_source',
    description:
      'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
  },
)

export type PaymentSource = Static<typeof PaymentSourceSchema>

export const PaymentSourceResponseSchema = Type.Object(
  { card: Type.Optional(CardResponseWithBillingAddressSchema) },
  { ref: 'payment_source_response', description: 'The payment source used to fund the payment.' },
)

export type PaymentSourceResponse = Static<typeof PaymentSourceResponseSchema>

export const PercentageSchema = Type.String({
  ref: 'percentage',
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Static<typeof PercentageSchema>

export const TaxesSchema = Type.Object(
  {
    percentage: PercentageSchema,
    inclusive: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the tax was already included in the billing amount.',
        default: true,
      }),
    ),
  },
  { ref: 'taxes', description: 'The tax details.' },
)

export type Taxes = Static<typeof TaxesSchema>

export const PlanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
        readOnly: true,
      }),
    ),
    product_id: Type.Optional(
      Type.String({
        pattern: '^PROD-[A-Z0-9]*$',
        minLength: 22,
        maxLength: 22,
        description: 'The ID for the product.',
      }),
    ),
    name: Type.Optional(
      Type.String({ pattern: '^.*$', minLength: 1, maxLength: 127, description: 'The plan name.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('CREATED'), Type.Literal('INACTIVE'), Type.Literal('ACTIVE')], {
        description: 'The plan status.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description: 'The detailed description of the plan.',
      }),
    ),
    billing_cycles: Type.Optional(BillingCycleListSchema),
    payment_preferences: Type.Optional(PaymentPreferencesSchema),
    taxes: Type.Optional(TaxesSchema),
    quantity_supported: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        default: false,
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    update_time: Type.Optional(DateTimeSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'plan', description: 'The plan details.' },
)

export type Plan = Static<typeof PlanSchema>

export const PlanListSchema = Type.Array(PlanSchema, {
  ref: 'plan_list',
  minItems: 0,
  maxItems: 32767,
  description: 'An array of plans.',
})

export type PlanList = Static<typeof PlanListSchema>

export const PlanCollectionSchema = Type.Object(
  {
    plans: Type.Optional(PlanListSchema),
    total_items: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'plan_collection', description: 'The list of plans with details.' },
)

export type PlanCollection = Static<typeof PlanCollectionSchema>

export const TaxesOverrideSchema = Type.Object(
  {
    percentage: Type.Optional(PercentageSchema),
    inclusive: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the tax was already included in the billing amount.',
      }),
    ),
  },
  { ref: 'taxes_override', description: 'The tax details.' },
)

export type TaxesOverride = Static<typeof TaxesOverrideSchema>

export const PlanOverrideSchema = Type.Object(
  {
    billing_cycles: Type.Optional(BillingCycleOverrideListSchema),
    payment_preferences: Type.Optional(PaymentPreferencesOverrideSchema),
    taxes: Type.Optional(TaxesOverrideSchema),
  },
  {
    ref: 'plan_override',
    description:
      'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  },
)

export type PlanOverride = Static<typeof PlanOverrideSchema>

export const PlanRequestPOSTSchema = Type.Object(
  {
    product_id: Type.String({
      pattern: '^PROD-[A-Z0-9]*$',
      minLength: 22,
      maxLength: 22,
      description: 'The ID of the product created through Catalog Products API.',
    }),
    name: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 127,
      description: 'The plan name.',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('CREATED'), Type.Literal('INACTIVE'), Type.Literal('ACTIVE')], {
        description: 'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
        default: 'ACTIVE',
      }),
    ),
    description: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description: 'The detailed description of the plan.',
      }),
    ),
    billing_cycles: BillingCycleListSchema,
    payment_preferences: PaymentPreferencesSchema,
    taxes: Type.Optional(TaxesSchema),
    quantity_supported: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        default: false,
      }),
    ),
  },
  { ref: 'plan_request_POST', description: 'The create plan request details.' },
)

export type PlanRequestPOST = Static<typeof PlanRequestPOSTSchema>

export const PlansActivate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PLAN_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid plan status for activate action; plan status should be either created or inactive.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.activate-422' },
)

export type PlansActivate422 = Static<typeof PlansActivate422Schema>

export const PlansCreate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MIN_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too short.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too small.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too large.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.create-400' },
)

export type PlansCreate400 = Static<typeof PlansCreate400Schema>

export const PlansDeactivate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PLAN_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid plan status for deactivate action; plan status should be active.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.deactivate-422' },
)

export type PlansDeactivate422 = Static<typeof PlansDeactivate422Schema>

export const PlansPatch400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: Type.Optional(
              Type.Literal('The specified patch operation not supported for this field.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PATCH_PATH')),
            description: Type.Optional(Type.Literal('The specified field cannot be patched.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PATCH_PATH')),
            description: Type.Optional(
              Type.Literal('Multiple operations on the same field are not allowed.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(
              Type.Literal("The field is not eligible for '$value' patch operation."),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.patch-400' },
)

export type PlansPatch400 = Static<typeof PlansPatch400Schema>

export const PlansPatch422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PLAN_STATUS_INACTIVE')),
            description: Type.Optional(
              Type.Literal('Status update is the only patchable filed on an inactive plan.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.patch-422' },
)

export type PlansPatch422 = Static<typeof PlansPatch422Schema>

export const PlansUpdatePricingSchemes400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.update-pricing-schemes-400' },
)

export type PlansUpdatePricingSchemes400 = Static<typeof PlansUpdatePricingSchemes400Schema>

export const PlansUpdatePricingSchemes422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal("The currency code is different from the plan's currency code."),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: Type.Optional(
              Type.Literal('The provided billing cycle sequence is not available.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_SCHEME')),
            description: Type.Optional(
              Type.Literal(
                'The new pricing scheme should be of the same type as that of the old one.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: Type.Optional(Type.Literal('Free tiers are not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(Type.Literal('Tier(s) are missing for some quantities.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(
              Type.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_MODEL')),
            description: Type.Optional(
              Type.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: Type.Optional(
              Type.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PRICING_SCHEME_UPDATE_NOT_ALLOWED')),
            description: Type.Optional(
              Type.Literal('Pricing scheme update is not allowed for the plan.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'plans.update-pricing-schemes-422' },
)

export type PlansUpdatePricingSchemes422 = Static<typeof PlansUpdatePricingSchemes422Schema>

export const ShippingTypeSchema = Type.Union(
  [
    Type.Literal('SHIPPING'),
    Type.Literal('PICKUP'),
    Type.Literal('PICKUP_IN_STORE'),
    Type.Literal('PICKUP_FROM_PERSON'),
  ],
  { ref: 'shipping_type', description: 'A classification for the method of purchase fulfillment.' },
)

export type ShippingType = Static<typeof ShippingTypeSchema>

export const ShippingOptionSchema = Type.Object(
  {
    id: Type.String({
      maxLength: 127,
      description: 'A unique ID that identifies a payer-selected shipping option.',
    }),
    label: Type.String({
      maxLength: 127,
      description:
        "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    }),
    type: Type.Optional(ShippingTypeSchema),
    amount: Type.Optional(MoneySchema),
    selected: Type.Boolean({
      description:
        'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
    }),
  },
  {
    ref: 'shipping_option',
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  },
)

export type ShippingOption = Static<typeof ShippingOptionSchema>

export const ShippingOptionListSchema = Type.Array(ShippingOptionSchema, {
  ref: 'shipping_option_list',
  minItems: 0,
  maxItems: 10,
  description:
    'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
})

export type ShippingOptionList = Static<typeof ShippingOptionListSchema>

export const ShippingDetailSchema = Type.Object(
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
    options: Type.Optional(ShippingOptionListSchema),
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
  { ref: 'shipping_detail', description: 'The shipping details.' },
)

export type ShippingDetail = Static<typeof ShippingDetailSchema>

export const SubscriberSchema = Type.Intersect(
  [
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
    }),
    Type.Object(
      {},
      {
        description:
          'The customer who approves and pays for the order. The customer is also known as the payer.',
      },
    ),
    Type.Object({
      shipping_address: Type.Optional(ShippingDetailSchema),
      payment_source: Type.Optional(PaymentSourceResponseSchema),
    }),
    Type.Object({}, { description: 'The subscriber response information.' }),
  ],
  { ref: 'subscriber' },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const SubscriberRequestSchema = Type.Intersect(
  [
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
    }),
    Type.Object(
      {},
      {
        description:
          'The customer who approves and pays for the order. The customer is also known as the payer.',
      },
    ),
    Type.Object({
      shipping_address: Type.Optional(ShippingDetailSchema),
      payment_source: Type.Optional(PaymentSourceSchema),
    }),
    Type.Object({}, { description: 'The subscriber request information .' }),
  ],
  { ref: 'subscriber_request' },
)

export type SubscriberRequest = Static<typeof SubscriberRequestSchema>

export const SubscriptionStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVAL_PENDING'),
          Type.Literal('APPROVED'),
          Type.Literal('ACTIVE'),
          Type.Literal('SUSPENDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        { description: 'The status of the subscription.' },
      ),
    ),
    status_change_note: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description: 'The reason or notes for the status of the subscription.',
      }),
    ),
    status_update_time: Type.Optional(DateTimeSchema),
  },
  { ref: 'subscription_status', description: 'The subscription status details.' },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const SubscriptionBillingInfoSchema = Type.Object(
  {
    outstanding_balance: MoneySchema,
    cycle_executions: Type.Optional(CycleExecutionListSchema),
    last_payment: Type.Optional(LastPaymentDetailsSchema),
    next_billing_time: Type.Optional(DateTimeSchema),
    final_payment_time: Type.Optional(DateTimeSchema),
    failed_payments_count: Type.Integer({
      minimum: 0,
      maximum: 999,
      description:
        'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
      readOnly: true,
    }),
    last_failed_payment: Type.Optional(FailedPaymentDetailsSchema),
  },
  {
    ref: 'subscription_billing_info',
    description:
      'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
  },
)

export type SubscriptionBillingInfo = Static<typeof SubscriptionBillingInfoSchema>

export const SubscriptionSchema = Type.Intersect(
  [
    SubscriptionStatusSchema,
    Type.Any(),
    Type.Object({
      id: Type.Optional(
        Type.String({
          minLength: 3,
          maxLength: 50,
          description: 'The PayPal-generated ID for the subscription.',
          readOnly: true,
        }),
      ),
      plan_id: Type.Optional(
        Type.String({ minLength: 3, maxLength: 50, description: 'The ID of the plan.' }),
      ),
      start_time: Type.Optional(DateTimeSchema),
      quantity: Type.Optional(
        Type.String({
          pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
          minLength: 1,
          maxLength: 32,
          description: 'The quantity of the product in the subscription.',
        }),
      ),
      shipping_amount: Type.Optional(MoneySchema),
      subscriber: Type.Optional(SubscriberSchema),
      billing_info: Type.Optional(SubscriptionBillingInfoSchema),
      create_time: Type.Optional(DateTimeSchema),
      update_time: Type.Optional(DateTimeSchema),
      custom_id: Type.Optional(
        Type.String({
          pattern: '^[\\x20-\\x7E]+',
          minLength: 1,
          maxLength: 127,
          description: 'The custom id for the subscription. Can be invoice id.',
        }),
      ),
      plan_overridden: Type.Optional(
        Type.Boolean({
          description: 'Indicates whether the subscription has overridden any plan attributes.',
          readOnly: true,
        }),
      ),
      plan: Type.Optional(
        Type.Object(
          {
            product_id: Type.Optional(
              Type.String({
                pattern: '^PROD-[A-Z0-9]*$',
                minLength: 22,
                maxLength: 22,
                description: 'The ID for the product.',
              }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^.*$',
                minLength: 1,
                maxLength: 127,
                description: 'The plan name.',
              }),
            ),
            description: Type.Optional(
              Type.String({
                pattern: '^.*$',
                minLength: 1,
                maxLength: 127,
                description: 'The detailed description of the plan.',
              }),
            ),
            billing_cycles: Type.Optional(BillingCycleListSchema),
            payment_preferences: Type.Optional(PaymentPreferencesSchema),
            taxes: Type.Optional(TaxesSchema),
            quantity_supported: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
                default: false,
              }),
            ),
          },
          { description: 'The plan details.' },
        ),
      ),
      links: Type.Optional(LinkDescriptionListSchema),
    }),
    Type.Object({}, { description: 'The subscription details.' }),
  ],
  { ref: 'subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionActivateRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description:
          'The reason for activation of a subscription. Required to reactivate the subscription.',
      }),
    ),
  },
  {
    ref: 'subscription_activate_request',
    description: 'The activate subscription request details.',
  },
)

export type SubscriptionActivateRequest = Static<typeof SubscriptionActivateRequestSchema>

export const SubscriptionCancelRequestSchema = Type.Object(
  {
    reason: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason for the cancellation of a subscription.',
    }),
  },
  { ref: 'subscription_cancel_request', description: 'The cancel subscription request details.' },
)

export type SubscriptionCancelRequest = Static<typeof SubscriptionCancelRequestSchema>

export const SubscriptionCaptureRequestSchema = Type.Object(
  {
    note: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason or note for the subscription charge.',
    }),
    capture_type: Type.Literal('OUTSTANDING_BALANCE', { description: 'The type of capture.' }),
    amount: MoneySchema,
  },
  { ref: 'subscription_capture_request', description: 'The charge amount from the subscriber.' },
)

export type SubscriptionCaptureRequest = Static<typeof SubscriptionCaptureRequestSchema>

export const SubscriptionRequestPostSchema = Type.Object(
  {
    plan_id: Type.String({
      pattern: '^P-[A-Z0-9]*$',
      minLength: 26,
      maxLength: 26,
      description: 'The ID of the plan.',
    }),
    start_time: Type.Optional(Type.Intersect([DateTimeSchema], { default: 'Current time' })),
    quantity: Type.Optional(
      Type.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product in the subscription.',
      }),
    ),
    shipping_amount: Type.Optional(MoneySchema),
    subscriber: Type.Optional(SubscriberRequestSchema),
    auto_renewal: Type.Optional(
      Type.Boolean({
        description:
          'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
        deprecated: true,
        default: false,
      }),
    ),
    application_context: Type.Optional(ApplicationContextSchema),
    custom_id: Type.Optional(
      Type.String({
        pattern: '^[\\x20-\\x7E]+',
        minLength: 1,
        maxLength: 127,
        description: 'The custom id for the subscription. Can be invoice id.',
      }),
    ),
    plan: Type.Optional(PlanOverrideSchema),
    merchant_inventory: Type.Optional(MerchantInventorySchema),
  },
  { ref: 'subscription_request_post', description: 'The create subscription request details.' },
)

export type SubscriptionRequestPost = Static<typeof SubscriptionRequestPostSchema>

export const SubscriptionReviseRequestSchema = Type.Object(
  {
    plan_id: Type.Optional(
      Type.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
      }),
    ),
    quantity: Type.Optional(
      Type.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product or service in the subscription.',
      }),
    ),
    shipping_amount: Type.Optional(MoneySchema),
    shipping_address: Type.Optional(ShippingDetailSchema),
    application_context: Type.Optional(
      Type.Object(
        {
          brand_name: Type.Optional(
            Type.String({
              pattern: '^.*$',
              minLength: 1,
              maxLength: 127,
              description:
                'The label that overrides the business name in the PayPal account on the PayPal site.',
            }),
          ),
          locale: Type.Optional(LanguageSchema),
          shipping_preference: Type.Optional(
            Type.Union(
              [
                Type.Literal('GET_FROM_FILE'),
                Type.Literal('NO_SHIPPING'),
                Type.Literal('SET_PROVIDED_ADDRESS'),
              ],
              {
                description: 'The location from which the shipping address is derived.',
                default: 'GET_FROM_FILE',
              },
            ),
          ),
          payment_method: Type.Optional(
            Type.Object(
              { payee_preferred: Type.Optional(PayeePaymentMethodPreferenceSchema) },
              { description: 'The customer and merchant payment preferences.' },
            ),
          ),
          return_url: Type.String({
            format: 'uri',
            minLength: 10,
            maxLength: 4000,
            description:
              'The URL where the customer is redirected after the customer approves the payment.',
          }),
          cancel_url: Type.String({
            format: 'uri',
            minLength: 10,
            maxLength: 4000,
            description:
              'The URL where the customer is redirected after the customer cancels the payment.',
          }),
        },
        {
          description:
            'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
        },
      ),
    ),
    plan: Type.Optional(PlanOverrideSchema),
  },
  {
    ref: 'subscription_revise_request',
    description:
      "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  },
)

export type SubscriptionReviseRequest = Static<typeof SubscriptionReviseRequestSchema>

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = Type.Array(
  LinkDescriptionSchema,
  {
    ref: 'subscription_revise_response_definitions-link_description_list',
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  },
)

export type SubscriptionReviseResponseDefinitionsLinkDescriptionList = Static<
  typeof SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema
>

export const SubscriptionReviseResponseSchema = Type.Object(
  {
    plan_id: Type.Optional(
      Type.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
      }),
    ),
    quantity: Type.Optional(
      Type.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product or service in the subscription.',
      }),
    ),
    shipping_amount: Type.Optional(MoneySchema),
    shipping_address: Type.Optional(ShippingDetailSchema),
    plan: Type.Optional(PlanOverrideSchema),
    plan_overridden: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the subscription has overridden any plan attributes.',
        readOnly: true,
      }),
    ),
    links: Type.Optional(SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'subscription_revise_response',
    description:
      "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  },
)

export type SubscriptionReviseResponse = Static<typeof SubscriptionReviseResponseSchema>

export const SubscriptionSuspendRequestSchema = Type.Object(
  {
    reason: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason for suspension of the Subscription.',
    }),
  },
  { ref: 'subscription_suspend_request', description: 'The suspend subscription request details.' },
)

export type SubscriptionSuspendRequest = Static<typeof SubscriptionSuspendRequestSchema>

export const SubscriptionsActivate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.activate-400' },
)

export type SubscriptionsActivate400 = Static<typeof SubscriptionsActivate400Schema>

export const SubscriptionsActivate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid subscription status for activate action; subscription status should be suspended.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: Type.Optional(
              Type.Literal(
                'Subscription cannot be activated after payment failure threshold has reached.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: Type.Optional(
              Type.Literal('This subscription should be activated by the system.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: Type.Optional(
              Type.Literal('This subscription should be activated by the merchant.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.activate-422' },
)

export type SubscriptionsActivate422 = Static<typeof SubscriptionsActivate422Schema>

export const SubscriptionsCancel400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.cancel-400' },
)

export type SubscriptionsCancel400 = Static<typeof SubscriptionsCancel400Schema>

export const SubscriptionsCancel422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid subscription status for cancel action; subscription status should be active or suspended.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.cancel-422' },
)

export type SubscriptionsCancel422 = Static<typeof SubscriptionsCancel422Schema>

export const SubscriptionsCapture400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUEST_BODY')),
            description: Type.Optional(Type.Literal('Request body is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.capture-400' },
)

export type SubscriptionsCapture400 = Static<typeof SubscriptionsCapture400Schema>

export const SubscriptionsCapture422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIBER_ACCOUNT_LOCKED')),
            description: Type.Optional(Type.Literal('Subscriber Account Locked.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIBER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('Subscriber Account Closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIBER_ACCOUNT_RESTRICTED')),
            description: Type.Optional(Type.Literal('Subscriber Account Restricted.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid subscription status for capture action; subscription status should be active or suspended or expired.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('ZERO_OUTSTANDING_BALANCE')),
            description: Type.Optional(
              Type.Literal('Current outstanding balance should be greater than zero.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal("The currency code is different from the subscription's currency code."),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
            description: Type.Optional(
              Type.Literal(
                'The capture amount can not be greater than the current outstanding balance.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.capture-422' },
)

export type SubscriptionsCapture422 = Static<typeof SubscriptionsCapture422Schema>

export const SubscriptionsCreate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too small.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too large.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(
              Type.Literal('Start time must be a valid future date and time.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUEST_BODY')),
            description: Type.Optional(Type.Literal('Request body is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.create-400' },
)

export type SubscriptionsCreate400 = Static<typeof SubscriptionsCreate400Schema>

export const SubscriptionsCreate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PLAN_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid plan status for subscription creation; plan status should be active.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_CANNOT_HAVE_QUANTITY')),
            description: Type.Optional(
              Type.Literal(
                "Subscription can't have quantity as the plan does not support quantity.",
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
            description: Type.Optional(
              Type.Literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('3DS_CARDS_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Cards that require 3DS authentication not supported.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: Type.Optional(
              Type.Literal('The provided billing cycle sequence is not available.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_SCHEME')),
            description: Type.Optional(
              Type.Literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: Type.Optional(Type.Literal('Free tiers are not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(Type.Literal('Tier(s) are missing for some quantities.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(
              Type.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_MODEL')),
            description: Type.Optional(
              Type.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: Type.Optional(
              Type.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal("The currency code is different from the plan's currency code."),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.create-422' },
)

export type SubscriptionsCreate422 = Static<typeof SubscriptionsCreate422Schema>

export const SubscriptionsPatch400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: Type.Optional(
              Type.Literal('The specified patch operation not supported for this field.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PATCH_PATH')),
            description: Type.Optional(Type.Literal('The specified field cannot be patched.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PATCH_PATH')),
            description: Type.Optional(
              Type.Literal('Multiple operations on the same field are not allowed.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MIN_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too short.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too small.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too large.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUEST_BODY')),
            description: Type.Optional(Type.Literal('Request body is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.patch-400' },
)

export type SubscriptionsPatch400 = Static<typeof SubscriptionsPatch400Schema>

export const SubscriptionsPatch422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid subscription status for patch action; subscription status should be either active or suspended.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
            description: Type.Optional(
              Type.Literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('3DS_CARDS_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Cards that require 3DS authentication not supported.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('BILLING_CYCLE_EXECUTION_COMPLETED')),
            description: Type.Optional(
              Type.Literal(
                'Update cannot be performed on a billing cycle that has completed execution.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
            description: Type.Optional(
              Type.Literal(
                'The new outstanding balance cannot be greater than the current outstanding balance.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_TOTAL_CYCLES')),
            description: Type.Optional(
              Type.Literal(
                'The total cycles cannot be less than the number of billing cycles completed.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: Type.Optional(Type.Literal('Free tiers are not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(Type.Literal('Tier(s) are missing for some quantities.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(
              Type.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_MODEL')),
            description: Type.Optional(
              Type.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: Type.Optional(
              Type.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_START_TIME')),
            description: Type.Optional(
              Type.Literal(
                'The start time cannot be updated for a subscription that has been activated.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal("The currency code is different from the subscription's currency code."),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.patch-422' },
)

export type SubscriptionsPatch422 = Static<typeof SubscriptionsPatch422Schema>

export const SubscriptionsRevise400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too small.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('The integer value of a field is too large.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUEST_BODY')),
            description: Type.Optional(Type.Literal('Request body is missing.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.revise-400' },
)

export type SubscriptionsRevise400 = Static<typeof SubscriptionsRevise400Schema>

export const SubscriptionsRevise404Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_RESOURCE_ID')),
            description: Type.Optional(Type.Literal('Requested resource ID was not found.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.revise-404' },
)

export type SubscriptionsRevise404 = Static<typeof SubscriptionsRevise404Schema>

export const SubscriptionsRevise422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PLAN_PRODUCT_NOT_COMPATIBLE')),
            description: Type.Optional(
              Type.Literal('The old and the new plans should be for the same product.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: Type.Optional(
              Type.Literal('The provided billing cycle sequence is not available.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_SCHEME')),
            description: Type.Optional(
              Type.Literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: Type.Optional(Type.Literal('Free tiers are not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(Type.Literal('Tier(s) are missing for some quantities.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: Type.Optional(
              Type.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_MODEL')),
            description: Type.Optional(
              Type.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: Type.Optional(
              Type.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CURRENCY_MISMATCH')),
            description: Type.Optional(
              Type.Literal("The currency code is different from the plan's currency code."),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.revise-422' },
)

export type SubscriptionsRevise422 = Static<typeof SubscriptionsRevise422Schema>

export const SubscriptionsSuspend400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('The value of a field is too long.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.suspend-400' },
)

export type SubscriptionsSuspend400 = Static<typeof SubscriptionsSuspend400Schema>

export const SubscriptionsSuspend422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_ACCOUNT_CLOSED')),
            description: Type.Optional(Type.Literal('User account locked or closed.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: Type.Optional(
              Type.Literal(
                'Invalid subscription status for suspend action; subscription status should be active.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.suspend-422' },
)

export type SubscriptionsSuspend422 = Static<typeof SubscriptionsSuspend422Schema>

export const SubscriptionsTransactions400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value of a field does not conform to the expected format.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('The value of a field is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(Type.Literal('A required field is missing.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'subscriptions.transactions-400' },
)

export type SubscriptionsTransactions400 = Static<typeof SubscriptionsTransactions400Schema>

export const TransactionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('DECLINED'),
          Type.Literal('PARTIALLY_REFUNDED'),
          Type.Literal('PENDING'),
          Type.Literal('REFUNDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The status of the captured payment.', readOnly: true },
      ),
    ),
    id: Type.String({
      minLength: 3,
      maxLength: 50,
      description: 'The PayPal-generated transaction ID.',
      readOnly: true,
    }),
    amount_with_breakdown: AmountWithBreakdownSchema,
    payer_name: Type.Optional(NameSchema),
    payer_email: Type.Optional(EmailAddressSchema),
    time: DateTimeSchema,
  },
  { ref: 'transaction', description: 'The transaction details.' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionListSchema = Type.Array(TransactionSchema, {
  ref: 'transaction_list',
  minItems: 0,
  maxItems: 32767,
  description: 'An array of transactions.',
})

export type TransactionList = Static<typeof TransactionListSchema>

export const TransactionsListSchema = Type.Object(
  {
    transactions: Type.Optional(TransactionListSchema),
    total_items: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'transactions_list',
    description: 'The list transactions for a subscription request details.',
  },
)

export type TransactionsList = Static<typeof TransactionsListSchema>

export const UpdatePricingSchemeRequestSchema = Type.Object(
  {
    billing_cycle_sequence: Type.Integer({
      minimum: 1,
      maximum: 99,
      description: 'The billing cycle sequence.',
    }),
    pricing_scheme: PricingSchemeSchema,
  },
  {
    ref: 'update_pricing_scheme_request',
    description: 'The update pricing scheme request details.',
  },
)

export type UpdatePricingSchemeRequest = Static<typeof UpdatePricingSchemeRequestSchema>

export const UpdatePricingSchemeRequestListSchema = Type.Array(UpdatePricingSchemeRequestSchema, {
  ref: 'update_pricing_scheme_request_list',
  minItems: 1,
  maxItems: 99,
  description: 'An array of pricing schemes.',
})

export type UpdatePricingSchemeRequestList = Static<typeof UpdatePricingSchemeRequestListSchema>

export const UpdatePricingSchemesListRequestSchema = Type.Object(
  { pricing_schemes: UpdatePricingSchemeRequestListSchema },
  {
    ref: 'update_pricing_schemes_list_request',
    description: 'The update pricing scheme request details.',
  },
)

export type UpdatePricingSchemesListRequest = Static<typeof UpdatePricingSchemesListRequestSchema>

export const PreferParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'return=minimal' }))),
)
export const PaypalRequestIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProductIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 6, maxLength: 50 })),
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
          (value) => Number(value) <= 20,
          () => 'must be <= 20',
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
          (value) => Number(value) <= 100000,
          () => 'must be <= 100000',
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
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 100 })),
)
export const StartTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)
export const EndTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
  ),
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: { 'https://uri.paypal.com/services/subscriptions': 'Manage plan & subscription' },
    },
  },
}

export const PatchRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PatchRequestSchema)) } },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDefaultSchema)) } },
}
