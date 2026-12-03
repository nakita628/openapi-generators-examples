import { t } from 'elysia'

export const _400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
          description: t.Optional(t.Literal('The value of a field is invalid.')),
        },
        { title: 'INVALID_PARAMETER_VALUE' },
      ),
    ),
  ),
})

export const _401Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_ACCOUNT_STATUS')),
          description: t.Optional(t.Literal('Account validations failed for the user.')),
        },
        { title: 'INVALID_ACCOUNT_STATUS' },
      ),
    ),
  ),
})

export const _403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('PERMISSION_DENIED')),
          description: t.Optional(
            t.Literal(
              'You do not have permission to access or perform operations on this resource.',
            ),
          ),
        },
        { title: 'PERMISSION_DENIED' },
      ),
    ),
  ),
})

export const _404Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_RESOURCE_ID')),
          description: t.Optional(
            t.Literal(
              'Specified resource ID does not exist. Please check the resource ID and try again.',
            ),
          ),
        },
        { title: 'INVALID_RESOURCE_ID' },
      ),
    ),
  ),
})

export const _422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal('All currency codes in the request should be of similar value.'),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED')),
            description: t.Optional(t.Literal('Only one free trial billing cycle is allowed.')),
          },
          { title: 'MULTIPLE_FREE_TRIAL_BILLING_CYCLES_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED')),
            description: t.Optional(t.Literal('Only two trial billing cycles are allowed.')),
          },
          { title: 'MORE_THAN_TWO_TRIAL_BILLING_CYCLE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REGULAR_BILLING_CYCLE')),
            description: t.Optional(
              t.Literal('Plan should have at least one regular billing cycle.'),
            ),
          },
          { title: 'MISSING_REGULAR_BILLING_CYCLE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED')),
            description: t.Optional(t.Literal('Only one regular billing cycle is allowed.')),
          },
          { title: 'MULTIPLE_REGULAR_BILLING_CYCLES_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: t.Optional(
              t.Literal('Billing cycle sequence should start with `1` and be consecutive.'),
            ),
          },
          { title: 'INVALID_BILLING_CYCLE_SEQUENCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: t.Optional(
              t.Literal('Trial Billing cycle should precede regular billing cycle.'),
            ),
          },
          { title: 'INVALID_BILLING_CYCLE_SEQUENCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_TRIAL_BILLING_TOTAL_CYCLES')),
            description: t.Optional(
              t.Literal("Total cycles for trial billing must be greater than '0'."),
            ),
          },
          { title: 'INVALID_TRIAL_BILLING_TOTAL_CYCLES' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: t.Optional(t.Literal('Free tiers are not supported.')),
          },
          { title: 'INVALID_PRICING_TIER_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: t.Optional(t.Literal('Tier(s) are missing for some quantities.')),
          },
          { title: 'MISSING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: t.Optional(
              t.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          },
          { title: 'OVERLAPPING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_MODEL')),
            description: t.Optional(
              t.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          },
          { title: 'INVALID_PRICING_MODEL' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          },
          { title: 'FIXED_PRICE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: t.Optional(
              t.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          },
          { title: 'INVALID_PRICING_TIER_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_QUANTITY_SUPPORTED')),
            description: t.Optional(
              t.Literal('Quantity is always supported for volume and tiered plans.'),
            ),
          },
          { title: 'INVALID_QUANTITY_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_NOT_SUPPORTED_FOR_RECEIVER')),
            description: t.Optional(
              t.Literal('This currency cannot be accepted for this recipient’s account.'),
            ),
          },
          { title: 'CURRENCY_NOT_SUPPORTED_FOR_RECEIVER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_METADATA_CUSTOM_NOTE')),
            description: t.Optional(
              t.Literal('Merchant custom note cannot exceed 255 characters.'),
            ),
          },
          { title: 'INVALID_METADATA_CUSTOM_NOTE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_METADATA_INVOICE_ID')),
            description: t.Optional(t.Literal('Invoice id cannot exceed 127 characters.')),
          },
          { title: 'INVALID_METADATA_INVOICE_ID' },
        ),
      ]),
    ),
  ),
})

export const AccountIdSchema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  title: 'PayPal Account Identifier',
  description: 'The account identifier for a PayPal account.',
})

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

export const AmountWithBreakdownSchema = t.Object(
  {
    gross_amount: t.Readonly(MoneySchema),
    total_item_amount: t.ReadonlyOptional(MoneySchema),
    fee_amount: t.ReadonlyOptional(MoneySchema),
    shipping_amount: t.ReadonlyOptional(MoneySchema),
    tax_amount: t.ReadonlyOptional(MoneySchema),
    net_amount: t.ReadonlyOptional(MoneySchema),
  },
  {
    title: 'Amount with Breakdown',
    description:
      'The breakdown details for the amount. Includes the gross, tax, fee, and shipping amounts.',
  },
)

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export const PayeePaymentMethodPreferenceSchema = t.UnionEnum(
  ['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'],
  { description: 'The merchant-preferred payment methods.', default: 'UNRESTRICTED' },
)

export const ApplicationContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site.',
      }),
    ),
    locale: t.Optional(LanguageSchema),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        description: 'The location from which the shipping address is derived.',
        default: 'GET_FROM_FILE',
      }),
    ),
    user_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'SUBSCRIBE_NOW'], {
        description:
          'Configures the label name to `Continue` or `Subscribe Now` for subscription consent experience.',
        default: 'SUBSCRIBE_NOW',
      }),
    ),
    payment_method: t.Optional(
      t.Object(
        { payee_preferred: t.Optional(PayeePaymentMethodPreferenceSchema) },
        { title: 'Payment Method', description: 'The customer and merchant payment preferences.' },
      ),
    ),
    return_url: t.String({
      format: 'uri',
      minLength: 10,
      maxLength: 4000,
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
    }),
    cancel_url: t.String({
      format: 'uri',
      minLength: 10,
      maxLength: 4000,
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
    }),
  },
  {
    title: 'Application Context',
    description:
      'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
  },
)

export const LiabilityShiftSchema = t.UnionEnum(['NO', 'POSSIBLE', 'UNKNOWN'], {
  description: "Liability shift indicator. The outcome of the issuer's authentication.",
  default: undefined,
})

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
    title: '3D Secure Authentication Response',
    description: 'Results of 3D Secure Authentication.',
  },
)

export const AuthenticationResponseSchema = t.Object(
  {
    liability_shift: t.Optional(LiabilityShiftSchema),
    three_d_secure: t.Optional(ThreeDSecureAuthenticationResponseSchema),
  },
  { title: 'Authentication Response', description: 'Results of Authentication such as 3D Secure.' },
)

export const PricingTierSchema = t.Object(
  {
    starting_quantity: t.String({
      pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
      minLength: 1,
      maxLength: 32,
      description: 'The starting quantity for the tier.',
    }),
    ending_quantity: t.Optional(
      t.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The ending quantity for the tier. Optional for the last tier.',
      }),
    ),
    amount: MoneySchema,
  },
  { title: 'Pricing Tier', description: 'The pricing tier details.' },
)

export const PricingTierListSchema = t.Array(PricingTierSchema, {
  minItems: 1,
  maxItems: 32,
  description:
    'An array of pricing tiers which are used for billing volume/tiered plans. pricing_model field has to be specified.',
})

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const PricingSchemeSchema = t.Object(
  {
    version: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description: 'The version of the pricing scheme.',
        readOnly: true,
      }),
    ),
    fixed_price: t.Optional(MoneySchema),
    pricing_model: t.Optional(
      t.UnionEnum(['VOLUME', 'TIERED'], {
        description: 'The pricing model for tiered plan. The `tiers` parameter is required.',
        default: undefined,
      }),
    ),
    tiers: t.Optional(PricingTierListSchema),
    create_time: t.ReadonlyOptional(DateTimeSchema),
    update_time: t.ReadonlyOptional(DateTimeSchema),
  },
  { title: 'Pricing Scheme', description: 'The pricing scheme details.' },
)

export const FrequencySchema = t.Object(
  {
    interval_unit: t.UnionEnum(['DAY', 'WEEK', 'MONTH', 'YEAR'], {
      description: 'The interval at which the subscription is charged or billed.',
      default: undefined,
    }),
    interval_count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 365,
        description:
          'The number of intervals after which a subscriber is billed. For example, if the `interval_unit` is `DAY` with an `interval_count` of  `2`, the subscription is billed once every two days. The following table lists the maximum allowed values for the `interval_count` for each `interval_unit`:<table><thead><tr><th><code>Interval unit</code></th><th>Maximum interval count</th></tr></thead><tbody><tr><td><code>DAY</code></td><td align="right">365</td></tr><tr><td><code>WEEK</code></td><td align="right">52</td></tr><tr><td><code>MONTH</code></td><td align="right">12</td></tr><tr><td><code>YEAR</code></td><td align="right">1</td></tr></tbody></table>',
        default: 1,
      }),
    ),
  },
  { title: 'Billing Cycle Frequency', description: 'The frequency of the billing cycle.' },
)

export const BillingCycleSchema = t.Object(
  {
    pricing_scheme: t.Optional(PricingSchemeSchema),
    frequency: FrequencySchema,
    tenure_type: t.UnionEnum(['REGULAR', 'TRIAL'], {
      description:
        'The tenure type of the billing cycle. In case of a plan having trial cycle, only 2 trial cycles are allowed per plan.',
      default: undefined,
    }),
    sequence: t.Integer({
      minimum: 1,
      maximum: 99,
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
    total_cycles: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
  },
  { title: 'Billing Cycle', description: 'The billing cycle details.' },
)

export const BillingCycleListSchema = t.Array(BillingCycleSchema, {
  minItems: 1,
  maxItems: 12,
  description:
    'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
})

export const BillingCycleOverrideSchema = t.Object(
  {
    pricing_scheme: t.Optional(PricingSchemeSchema),
    sequence: t.Integer({
      minimum: 1,
      maximum: 99,
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
    total_cycles: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      }),
    ),
  },
  {
    title: 'Billing Cycle Override',
    description:
      'The billing cycle details to override at subscription level. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
  },
)

export const BillingCycleOverrideListSchema = t.Array(BillingCycleOverrideSchema, {
  minItems: 1,
  maxItems: 12,
  description:
    'An array of billing cycles for trial billing and regular billing. The subscription billing cycle definition has to adhere to the plan billing cycle definition.',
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

export const MerchantPartnerCustomerIdSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  description: 'The unique ID for a customer generated by PayPal.',
})

export const EmailSchema = t.String({
  pattern:
    "(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])",
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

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

export const CustomerSchema = t.Object(
  {
    id: t.Optional(MerchantPartnerCustomerIdSchema),
    email_address: t.Optional(EmailSchema),
    phone: t.Optional(PhoneWithTypeSchema),
  },
  {
    title: 'Customer Information',
    description: "The details about a customer in PayPal's system of record.",
  },
)

export const StoreInVaultInstructionSchema = t.Literal('ON_SUCCESS', {
  description: 'Defines how and when the payment source gets vaulted.',
})

export const VaultInstructionBaseSchema = t.Object(
  { store_in_vault: t.Optional(StoreInVaultInstructionSchema) },
  {
    title: 'Vault Instruction Base',
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  },
)

export const CardVerificationSchema = t.Object(
  {
    method: t.Optional(
      t.UnionEnum(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'], {
        description: 'The method used for card verification.',
        default: 'SCA_WHEN_REQUIRED',
      }),
    ),
  },
  {
    title: 'Card Verification',
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  },
)

export const CardAttributesSchema = t.Object(
  {
    customer: t.Optional(CustomerSchema),
    vault: t.Optional(VaultInstructionBaseSchema),
    verification: t.Optional(CardVerificationSchema),
  },
  {
    title: 'Card Attributes',
    description: 'Additional attributes associated with the use of this card.',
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

export const DefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 10,
  description: 'An array of request-related HATEOAS links.',
  readOnly: true,
})

export const VaultResponseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The PayPal-generated ID for the saved payment source.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['VAULTED', 'CREATED', 'APPROVED'], {
        title: 'Vault Status',
        description: 'The vault status.',
        deprecated: true,
        default: undefined,
      }),
    ),
    customer: t.Optional(
      t.Object(
        { id: t.Optional(MerchantPartnerCustomerIdSchema) },
        {
          title: 'Customer Information',
          description: "The details about a customer in PayPal's system of record.",
        },
      ),
    ),
    links: t.Optional(DefinitionsLinkDescriptionListSchema),
  },
  { title: 'Vault Response', description: 'The details about a saved payment source.' },
)

export const CardAttributesResponseSchema = t.Object(
  { vault: t.Optional(VaultResponseSchema) },
  {
    title: 'Card Attributes Response',
    description: 'Additional attributes associated with the use of this card.',
  },
)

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
    'UNKNOWN',
  ],
  {
    title: 'Card Brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
    default: undefined,
  },
)

export const CardBrandListSchema = t.Array(CardBrandSchema, {
  minItems: 1,
  maxItems: 256,
  description: 'Array of brands or networks associated with the card.',
  readOnly: true,
})

export const DateYearMonthSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export const CardFromRequestSchema = t.Object(
  {
    expiry: t.Optional(DateYearMonthSchema),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '[0-9]{2,}',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Card from Request',
    description: 'Representation of card details as received in the request.',
  },
)

export const CardTypeSchema = t.UnionEnum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'], {
  title: 'Card Type',
  description: 'Type of card. i.e Credit, Debit and so on.',
  default: undefined,
})

export const CardResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '[0-9]{2,}',
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: t.ReadonlyOptional(CardBrandSchema),
    available_networks: t.Optional(CardBrandListSchema),
    type: t.Optional(CardTypeSchema),
    authentication_result: t.Optional(AuthenticationResponseSchema),
    attributes: t.Optional(CardAttributesResponseSchema),
    from_request: t.Optional(CardFromRequestSchema),
    expiry: t.Optional(DateYearMonthSchema),
    bin_details: t.Optional(BinDetailsSchema),
  },
  {
    title: 'Card Response',
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  },
)

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const CardResponseWithBillingAddressSchema = t.Intersect([
  CardResponseSchema,
  t.Object({
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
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
    expiry: t.Optional(DateYearMonthSchema),
    currency_code: t.Optional(CurrencyCodeSchema),
  }),
  t.Object(
    {},
    {
      title: 'Card Response with billing address and name',
      description: 'The payment card used to fund the payment. Card can be a credit or debit card.',
    },
  ),
])

export const CycleExecutionSchema = t.Object(
  {
    tenure_type: t.Readonly(
      t.UnionEnum(['REGULAR', 'TRIAL'], {
        description: 'The type of the billing cycle.',
        readOnly: true,
        default: undefined,
      }),
    ),
    sequence: t.Integer({
      minimum: 0,
      maximum: 99,
      description: 'The order in which to run this cycle among other billing cycles.',
    }),
    cycles_completed: t.Readonly(
      t.Integer({
        minimum: 0,
        maximum: 9999,
        description: 'The number of billing cycles that have completed.',
        readOnly: true,
      }),
    ),
    cycles_remaining: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 9999,
        description:
          'For a finite billing cycle, cycles_remaining is the number of remaining cycles. For an infinite billing cycle, cycles_remaining is set as 0.',
        readOnly: true,
      }),
    ),
    current_pricing_scheme_version: t.ReadonlyOptional(
      t.Integer({
        minimum: 1,
        maximum: 99,
        description: 'The active pricing scheme version for the billing cycle.',
        readOnly: true,
      }),
    ),
    total_cycles: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Billing Cycle Execution Details',
    description: 'The regular and trial execution details for a billing cycle.',
  },
)

export const CycleExecutionListSchema = t.Array(CycleExecutionSchema, {
  minItems: 0,
  maxItems: 3,
  description: 'The trial and regular billing executions.',
  readOnly: true,
})

export const EmailAddressSchema = t.String({
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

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

export const FailedPaymentDetailsSchema = t.Object(
  {
    amount: t.Readonly(MoneySchema),
    time: t.Readonly(DateTimeSchema),
    reason_code: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PAYMENT_DENIED',
          'INTERNAL_SERVER_ERROR',
          'PAYEE_ACCOUNT_RESTRICTED',
          'PAYER_ACCOUNT_RESTRICTED',
          'PAYER_CANNOT_PAY',
          'SENDING_LIMIT_EXCEEDED',
          'TRANSACTION_RECEIVING_LIMIT_EXCEEDED',
          'CURRENCY_MISMATCH',
        ],
        {
          description: 'The reason code for the payment failure.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    next_payment_retry_time: t.ReadonlyOptional(DateTimeSchema),
  },
  {
    title: 'Failed Payment Details',
    description: 'The details for the failed payment of the subscription.',
  },
)

export const LastPaymentDetailsSchema = t.Object({
  amount: t.ReadonlyOptional(MoneySchema),
  time: t.ReadonlyOptional(DateTimeSchema),
})

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 10,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export const MerchantInventorySchema = t.Unknown()

export const NameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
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
    middle_name: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: t.Optional(
      t.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    full_name: t.Optional(
      t.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { title: 'Name', description: 'The name of the party.' },
)

export const PatchSchema = t.Object(
  {
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'The operation.',
      default: undefined,
    }),
    path: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: t.Optional(t.Unknown()),
    from: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { title: 'Patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export const PatchRequestSchema = t.Array(PatchSchema, {
  title: 'Patch Request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export const PayerBaseSchema = t.Object(
  { email_address: t.Optional(EmailSchema), payer_id: t.ReadonlyOptional(AccountIdSchema) },
  {
    title: 'Payer Base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export const PaymentPreferencesSchema = t.Object(
  {
    auto_bill_outstanding: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
        default: true,
      }),
    ),
    setup_fee: t.Optional(MoneySchema),
    setup_fee_failure_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'CANCEL'], {
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
        default: 'CANCEL',
      }),
    ),
    payment_failure_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
        default: 0,
      }),
    ),
  },
  { title: 'Payment Preferences', description: 'The payment preferences for a subscription.' },
)

export const PaymentPreferencesOverrideSchema = t.Object(
  {
    auto_bill_outstanding: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to automatically bill the outstanding amount in the next billing cycle.',
      }),
    ),
    setup_fee: t.Optional(MoneySchema),
    setup_fee_failure_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'CANCEL'], {
        description:
          'The action to take on the subscription if the initial payment for the setup fails.',
        default: undefined,
      }),
    ),
    payment_failure_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The maximum number of payment failures before a subscription is suspended. For example, if `payment_failure_threshold` is `2`, the subscription automatically updates to the `SUSPEND` state if two consecutive payments fail.',
      }),
    ),
  },
  {
    title: 'Payment Preferences Override',
    description: 'The payment preferences to override at subscription level.',
  },
)

export const PaymentSourceSchema = t.Object(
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
          attributes: t.Optional(CardAttributesSchema),
        },
        {
          title: 'Card',
          description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
        },
      ),
    ),
  },
  {
    title: 'Payment Source',
    description:
      'The payment source definition. To be eligible to create subscription using debit or credit card, you will need to sign up here (https://www.paypal.com/bizsignup/entry/product/ppcp). Please note, its available only for non-3DS cards and for merchants in US and AU regions.',
  },
)

export const PaymentSourceResponseSchema = t.Object(
  { card: t.Optional(CardResponseWithBillingAddressSchema) },
  { title: 'Payment Source Response', description: 'The payment source used to fund the payment.' },
)

export const PercentageSchema = t.String({
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export const TaxesSchema = t.Object(
  {
    percentage: PercentageSchema,
    inclusive: t.Optional(
      t.Boolean({
        description: 'Indicates whether the tax was already included in the billing amount.',
        default: true,
      }),
    ),
  },
  { title: 'Taxes', description: 'The tax details.' },
)

export const PlanSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
        readOnly: true,
      }),
    ),
    product_id: t.Optional(
      t.String({
        pattern: '^PROD-[A-Z0-9]*$',
        minLength: 22,
        maxLength: 22,
        description: 'The ID for the product.',
      }),
    ),
    name: t.Optional(
      t.String({ pattern: '^.*$', minLength: 1, maxLength: 127, description: 'The plan name.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['CREATED', 'INACTIVE', 'ACTIVE'], {
        description: 'The plan status.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description: 'The detailed description of the plan.',
      }),
    ),
    billing_cycles: t.Optional(BillingCycleListSchema),
    payment_preferences: t.Optional(PaymentPreferencesSchema),
    taxes: t.Optional(TaxesSchema),
    quantity_supported: t.Optional(
      t.Boolean({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        default: false,
      }),
    ),
    create_time: t.ReadonlyOptional(DateTimeSchema),
    update_time: t.ReadonlyOptional(DateTimeSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Plan', description: 'The plan details.' },
)

export const PlanListSchema = t.Array(PlanSchema, {
  minItems: 0,
  maxItems: 32767,
  description: 'An array of plans.',
})

export const PlanCollectionSchema = t.Object(
  {
    plans: t.Optional(PlanListSchema),
    total_items: t.Optional(
      t.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: t.Optional(
      t.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Plan Collection', description: 'The list of plans with details.' },
)

export const TaxesOverrideSchema = t.Object(
  {
    percentage: t.Optional(PercentageSchema),
    inclusive: t.Optional(
      t.Boolean({
        description: 'Indicates whether the tax was already included in the billing amount.',
      }),
    ),
  },
  { title: 'Taxes Override', description: 'The tax details.' },
)

export const PlanOverrideSchema = t.Object(
  {
    billing_cycles: t.Optional(BillingCycleOverrideListSchema),
    payment_preferences: t.Optional(PaymentPreferencesOverrideSchema),
    taxes: t.Optional(TaxesOverrideSchema),
  },
  {
    title: 'Plan Override',
    description:
      'An inline plan object to customise the subscription. You can override plan level default attributes by providing customised values for the subscription in this object.',
  },
)

export const PlanRequestPOSTSchema = t.Object(
  {
    product_id: t.String({
      pattern: '^PROD-[A-Z0-9]*$',
      minLength: 22,
      maxLength: 22,
      description: 'The ID of the product created through Catalog Products API.',
    }),
    name: t.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 127,
      description: 'The plan name.',
    }),
    status: t.Optional(
      t.UnionEnum(['CREATED', 'INACTIVE', 'ACTIVE'], {
        description: 'The initial state of the plan. Allowed input values are CREATED and ACTIVE.',
        default: 'ACTIVE',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description: 'The detailed description of the plan.',
      }),
    ),
    billing_cycles: BillingCycleListSchema,
    payment_preferences: PaymentPreferencesSchema,
    taxes: t.Optional(TaxesSchema),
    quantity_supported: t.Optional(
      t.Boolean({
        description:
          'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
        default: false,
      }),
    ),
  },
  { title: 'Create Plan Request', description: 'The create plan request details.' },
)

export const PlansActivate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PLAN_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid plan status for activate action; plan status should be either created or inactive.',
              ),
            ),
          },
          { title: 'PLAN_STATUS_INVALID' },
        ),
      ]),
    ),
  ),
})

export const PlansCreate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MIN_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too short.')),
          },
          { title: 'INVALID_STRING_MIN_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too small.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too large.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
      ]),
    ),
  ),
})

export const PlansDeactivate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PLAN_STATUS_INVALID')),
            description: t.Optional(
              t.Literal('Invalid plan status for deactivate action; plan status should be active.'),
            ),
          },
          { title: 'PLAN_STATUS_INVALID' },
        ),
      ]),
    ),
  ),
})

export const PlansPatch400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: t.Optional(
              t.Literal('The specified patch operation not supported for this field.'),
            ),
          },
          { title: 'UNSUPPORTED_PATCH_OPERATION' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PATCH_PATH')),
            description: t.Optional(t.Literal('The specified field cannot be patched.')),
          },
          { title: 'INVALID_PATCH_PATH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PATCH_PATH')),
            description: t.Optional(
              t.Literal('Multiple operations on the same field are not allowed.'),
            ),
          },
          { title: 'INVALID_PATCH_PATH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(
              t.Literal("The field is not eligible for '$value' patch operation."),
            ),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
      ]),
    ),
  ),
})

export const PlansPatch422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PLAN_STATUS_INACTIVE')),
            description: t.Optional(
              t.Literal('Status update is the only patchable filed on an inactive plan.'),
            ),
          },
          { title: 'PLAN_STATUS_INACTIVE' },
        ),
      ]),
    ),
  ),
})

export const PlansUpdatePricingSchemes400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
      ]),
    ),
  ),
})

export const PlansUpdatePricingSchemes422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal("The currency code is different from the plan's currency code."),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: t.Optional(
              t.Literal('The provided billing cycle sequence is not available.'),
            ),
          },
          { title: 'INVALID_BILLING_CYCLE_SEQUENCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_SCHEME')),
            description: t.Optional(
              t.Literal(
                'The new pricing scheme should be of the same type as that of the old one.',
              ),
            ),
          },
          { title: 'INVALID_PRICING_SCHEME' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: t.Optional(t.Literal('Free tiers are not supported.')),
          },
          { title: 'INVALID_PRICING_TIER_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: t.Optional(t.Literal('Tier(s) are missing for some quantities.')),
          },
          { title: 'MISSING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: t.Optional(
              t.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          },
          { title: 'OVERLAPPING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_MODEL')),
            description: t.Optional(
              t.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          },
          { title: 'INVALID_PRICING_MODEL' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          },
          { title: 'FIXED_PRICE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: t.Optional(
              t.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          },
          { title: 'INVALID_PRICING_TIER_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PRICING_SCHEME_UPDATE_NOT_ALLOWED')),
            description: t.Optional(
              t.Literal('Pricing scheme update is not allowed for the plan.'),
            ),
          },
          { title: 'PRICING_SCHEME_UPDATE_NOT_ALLOWED' },
        ),
      ]),
    ),
  ),
})

export const ShippingTypeSchema = t.UnionEnum(
  ['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'],
  {
    title: 'Shipping Type',
    description: 'A classification for the method of purchase fulfillment.',
    default: undefined,
  },
)

export const ShippingOptionSchema = t.Object(
  {
    id: t.String({
      maxLength: 127,
      description: 'A unique ID that identifies a payer-selected shipping option.',
    }),
    label: t.String({
      maxLength: 127,
      description:
        "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    }),
    type: t.Optional(ShippingTypeSchema),
    amount: t.Optional(MoneySchema),
    selected: t.Boolean({
      description:
        'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
    }),
  },
  {
    title: 'Shipping Option',
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  },
)

export const ShippingOptionListSchema = t.Array(ShippingOptionSchema, {
  minItems: 0,
  maxItems: 10,
  description:
    'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
})

export const ShippingDetailSchema = t.Object(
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
    type: t.Optional(
      t.UnionEnum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'], {
        title: 'Fullfillment Type',
        description:
          'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
        default: undefined,
      }),
    ),
    options: t.Optional(ShippingOptionListSchema),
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
)

export const SubscriberSchema = t.Intersect([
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
  }),
  t.Object(
    {},
    {
      title: 'Payer',
      description:
        'The customer who approves and pays for the order. The customer is also known as the payer.',
    },
  ),
  t.Object({
    shipping_address: t.Optional(ShippingDetailSchema),
    payment_source: t.Optional(PaymentSourceResponseSchema),
  }),
  t.Object(
    {},
    {
      title: 'Subscriber Response Information',
      description: 'The subscriber response information.',
    },
  ),
])

export const SubscriberRequestSchema = t.Intersect([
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
  }),
  t.Object(
    {},
    {
      title: 'Payer',
      description:
        'The customer who approves and pays for the order. The customer is also known as the payer.',
    },
  ),
  t.Object({
    shipping_address: t.Optional(ShippingDetailSchema),
    payment_source: t.Optional(PaymentSourceSchema),
  }),
  t.Object(
    {},
    {
      title: 'Subscriber Request Information',
      description: 'The subscriber request information .',
    },
  ),
])

export const SubscriptionStatusSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['APPROVAL_PENDING', 'APPROVED', 'ACTIVE', 'SUSPENDED', 'CANCELLED', 'EXPIRED'], {
        description: 'The status of the subscription.',
        default: undefined,
      }),
    ),
    status_change_note: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description: 'The reason or notes for the status of the subscription.',
      }),
    ),
    status_update_time: t.ReadonlyOptional(DateTimeSchema),
  },
  { title: 'Subscription Status', description: 'The subscription status details.' },
)

export const SubscriptionBillingInfoSchema = t.Object(
  {
    outstanding_balance: MoneySchema,
    cycle_executions: t.Optional(CycleExecutionListSchema),
    last_payment: t.ReadonlyOptional(LastPaymentDetailsSchema),
    next_billing_time: t.ReadonlyOptional(DateTimeSchema),
    final_payment_time: t.ReadonlyOptional(DateTimeSchema),
    failed_payments_count: t.Readonly(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of consecutive payment failures. Resets to `0` after a successful payment. If this reaches the `payment_failure_threshold` value, the subscription updates to the `SUSPENDED` state.',
        readOnly: true,
      }),
    ),
    last_failed_payment: t.ReadonlyOptional(FailedPaymentDetailsSchema),
  },
  {
    title: 'Subscription Billing Information',
    description:
      'The billing details for the subscription. If the subscription was or is active, these fields are populated.',
  },
)

export const SubscriptionSchema = t.Intersect([
  SubscriptionStatusSchema,
  t.Unknown(),
  t.Object({
    id: t.ReadonlyOptional(
      t.String({
        minLength: 3,
        maxLength: 50,
        description: 'The PayPal-generated ID for the subscription.',
        readOnly: true,
      }),
    ),
    plan_id: t.Optional(
      t.String({ minLength: 3, maxLength: 50, description: 'The ID of the plan.' }),
    ),
    start_time: t.Optional(DateTimeSchema),
    quantity: t.Optional(
      t.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product in the subscription.',
      }),
    ),
    shipping_amount: t.Optional(MoneySchema),
    subscriber: t.Optional(SubscriberSchema),
    billing_info: t.ReadonlyOptional(SubscriptionBillingInfoSchema),
    create_time: t.ReadonlyOptional(DateTimeSchema),
    update_time: t.ReadonlyOptional(DateTimeSchema),
    custom_id: t.Optional(
      t.String({
        pattern: '^[\\x20-\\x7E]+',
        minLength: 1,
        maxLength: 127,
        description: 'The custom id for the subscription. Can be invoice id.',
      }),
    ),
    plan_overridden: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether the subscription has overridden any plan attributes.',
        readOnly: true,
      }),
    ),
    plan: t.Optional(
      t.Object(
        {
          product_id: t.Optional(
            t.String({
              pattern: '^PROD-[A-Z0-9]*$',
              minLength: 22,
              maxLength: 22,
              description: 'The ID for the product.',
            }),
          ),
          name: t.Optional(
            t.String({
              pattern: '^.*$',
              minLength: 1,
              maxLength: 127,
              description: 'The plan name.',
            }),
          ),
          description: t.Optional(
            t.String({
              pattern: '^.*$',
              minLength: 1,
              maxLength: 127,
              description: 'The detailed description of the plan.',
            }),
          ),
          billing_cycles: t.Optional(BillingCycleListSchema),
          payment_preferences: t.Optional(PaymentPreferencesSchema),
          taxes: t.Optional(TaxesSchema),
          quantity_supported: t.Optional(
            t.Boolean({
              description:
                'Indicates whether you can subscribe to this plan by providing a quantity for the goods or service.',
              default: false,
            }),
          ),
        },
        { title: 'Plan', description: 'The plan details.' },
      ),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  }),
  t.Object({}, { title: 'Subscription', description: 'The subscription details.' }),
])

export const SubscriptionActivateRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 128,
        description:
          'The reason for activation of a subscription. Required to reactivate the subscription.',
      }),
    ),
  },
  {
    title: 'Activate Subscription Request',
    description: 'The activate subscription request details.',
  },
)

export const SubscriptionCancelRequestSchema = t.Object(
  {
    reason: t.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason for the cancellation of a subscription.',
    }),
  },
  { title: 'Cancel Subscription Request', description: 'The cancel subscription request details.' },
)

export const SubscriptionCaptureRequestSchema = t.Object(
  {
    note: t.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason or note for the subscription charge.',
    }),
    capture_type: t.Literal('OUTSTANDING_BALANCE', { description: 'The type of capture.' }),
    amount: MoneySchema,
  },
  { title: 'Charge Amount from Subscriber', description: 'The charge amount from the subscriber.' },
)

export const SubscriptionRequestPostSchema = t.Object(
  {
    plan_id: t.String({
      pattern: '^P-[A-Z0-9]*$',
      minLength: 26,
      maxLength: 26,
      description: 'The ID of the plan.',
    }),
    start_time: t.Optional(DateTimeSchema),
    quantity: t.Optional(
      t.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product in the subscription.',
      }),
    ),
    shipping_amount: t.Optional(MoneySchema),
    subscriber: t.Optional(SubscriberRequestSchema),
    auto_renewal: t.Optional(
      t.Boolean({
        description:
          'DEPRECATED. Indicates whether the subscription auto-renews after the billing cycles complete.',
        default: false,
        deprecated: true,
      }),
    ),
    application_context: t.Optional(ApplicationContextSchema),
    custom_id: t.Optional(
      t.String({
        pattern: '^[\\x20-\\x7E]+',
        minLength: 1,
        maxLength: 127,
        description: 'The custom id for the subscription. Can be invoice id.',
      }),
    ),
    plan: t.Optional(PlanOverrideSchema),
    merchant_inventory: t.Optional(MerchantInventorySchema),
  },
  { title: 'Create Subscription Request', description: 'The create subscription request details.' },
)

export const SubscriptionReviseRequestSchema = t.Object(
  {
    plan_id: t.Optional(
      t.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
      }),
    ),
    quantity: t.Optional(
      t.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product or service in the subscription.',
      }),
    ),
    shipping_amount: t.Optional(MoneySchema),
    shipping_address: t.Optional(ShippingDetailSchema),
    application_context: t.Optional(
      t.Object(
        {
          brand_name: t.Optional(
            t.String({
              pattern: '^.*$',
              minLength: 1,
              maxLength: 127,
              description:
                'The label that overrides the business name in the PayPal account on the PayPal site.',
            }),
          ),
          locale: t.Optional(LanguageSchema),
          shipping_preference: t.Optional(
            t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
              description: 'The location from which the shipping address is derived.',
              default: 'GET_FROM_FILE',
            }),
          ),
          payment_method: t.Optional(
            t.Object(
              { payee_preferred: t.Optional(PayeePaymentMethodPreferenceSchema) },
              {
                title: 'Payment Method',
                description: 'The customer and merchant payment preferences.',
              },
            ),
          ),
          return_url: t.String({
            format: 'uri',
            minLength: 10,
            maxLength: 4000,
            description:
              'The URL where the customer is redirected after the customer approves the payment.',
          }),
          cancel_url: t.String({
            format: 'uri',
            minLength: 10,
            maxLength: 4000,
            description:
              'The URL where the customer is redirected after the customer cancels the payment.',
          }),
        },
        {
          title: 'Application Context',
          description:
            'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
        },
      ),
    ),
    plan: t.Optional(PlanOverrideSchema),
  },
  {
    title: 'Subscription Modify Plan Request',
    description:
      "The request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  },
)

export const SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema = t.Array(
  LinkDescriptionSchema,
  {
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  },
)

export const SubscriptionReviseResponseSchema = t.Object(
  {
    plan_id: t.Optional(
      t.String({
        pattern: '^P-[A-Z0-9]*$',
        minLength: 26,
        maxLength: 26,
        description: 'The unique PayPal-generated ID for the plan.',
      }),
    ),
    quantity: t.Optional(
      t.String({
        pattern: '^([0-9]+|([0-9]+)?[.][0-9]+)$',
        minLength: 1,
        maxLength: 32,
        description: 'The quantity of the product or service in the subscription.',
      }),
    ),
    shipping_amount: t.Optional(MoneySchema),
    shipping_address: t.Optional(ShippingDetailSchema),
    plan: t.Optional(PlanOverrideSchema),
    plan_overridden: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether the subscription has overridden any plan attributes.',
        readOnly: true,
      }),
    ),
    links: t.Optional(SubscriptionReviseResponseDefinitionsLinkDescriptionListSchema),
  },
  {
    title: 'Update Product Quantity in Subscription Response',
    description:
      "The response to a request to update the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount` and `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
  },
)

export const SubscriptionSuspendRequestSchema = t.Object(
  {
    reason: t.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 128,
      description: 'The reason for suspension of the Subscription.',
    }),
  },
  { title: 'Suspend Subscription', description: 'The suspend subscription request details.' },
)

export const SubscriptionsActivate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
          description: t.Optional(t.Literal('The value of a field is too long.')),
        },
        { title: 'INVALID_STRING_MAX_LENGTH' },
      ),
    ),
  ),
})

export const SubscriptionsActivate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid subscription status for activate action; subscription status should be suspended.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_STATUS_INVALID' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: t.Optional(
              t.Literal(
                'Subscription cannot be activated after payment failure threshold has reached.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_CANNOT_BE_ACTIVATED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: t.Optional(
              t.Literal('This subscription should be activated by the system.'),
            ),
          },
          { title: 'SUBSCRIPTION_CANNOT_BE_ACTIVATED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_CANNOT_BE_ACTIVATED')),
            description: t.Optional(
              t.Literal('This subscription should be activated by the merchant.'),
            ),
          },
          { title: 'SUBSCRIPTION_CANNOT_BE_ACTIVATED' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsCancel400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
          description: t.Optional(t.Literal('The value of a field is too long.')),
        },
        { title: 'INVALID_STRING_MAX_LENGTH' },
      ),
    ),
  ),
})

export const SubscriptionsCancel422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid subscription status for cancel action; subscription status should be active or suspended.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_STATUS_INVALID' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsCapture400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUEST_BODY')),
            description: t.Optional(t.Literal('Request body is missing.')),
          },
          { title: 'MISSING_REQUEST_BODY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsCapture422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIBER_ACCOUNT_LOCKED')),
            description: t.Optional(t.Literal('Subscriber Account Locked.')),
          },
          { title: 'SUBSCRIBER_ACCOUNT_LOCKED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIBER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('Subscriber Account Closed.')),
          },
          { title: 'SUBSCRIBER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIBER_ACCOUNT_RESTRICTED')),
            description: t.Optional(t.Literal('Subscriber Account Restricted.')),
          },
          { title: 'SUBSCRIBER_ACCOUNT_RESTRICTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid subscription status for capture action; subscription status should be active or suspended or expired.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_STATUS_INVALID' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('ZERO_OUTSTANDING_BALANCE')),
            description: t.Optional(
              t.Literal('Current outstanding balance should be greater than zero.'),
            ),
          },
          { title: 'ZERO_OUTSTANDING_BALANCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal("The currency code is different from the subscription's currency code."),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
            description: t.Optional(
              t.Literal(
                'The capture amount can not be greater than the current outstanding balance.',
              ),
            ),
          },
          { title: 'AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsCreate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too small.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too large.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('Start time must be a valid future date and time.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUEST_BODY')),
            description: t.Optional(t.Literal('Request body is missing.')),
          },
          { title: 'MISSING_REQUEST_BODY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsCreate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PLAN_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid plan status for subscription creation; plan status should be active.',
              ),
            ),
          },
          { title: 'PLAN_STATUS_INVALID' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_CANNOT_HAVE_QUANTITY')),
            description: t.Optional(
              t.Literal("Subscription can't have quantity as the plan does not support quantity."),
            ),
          },
          { title: 'SUBSCRIPTION_CANNOT_HAVE_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
            description: t.Optional(
              t.Literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            ),
          },
          { title: 'CARD_SUBSCRIPTIONS_NOT_ENABLED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('3DS_CARDS_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Cards that require 3DS authentication not supported.'),
            ),
          },
          { title: '3DS_CARDS_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: t.Optional(
              t.Literal('The provided billing cycle sequence is not available.'),
            ),
          },
          { title: 'INVALID_BILLING_CYCLE_SEQUENCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_SCHEME')),
            description: t.Optional(
              t.Literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            ),
          },
          { title: 'INVALID_PRICING_SCHEME' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: t.Optional(t.Literal('Free tiers are not supported.')),
          },
          { title: 'INVALID_PRICING_TIER_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: t.Optional(t.Literal('Tier(s) are missing for some quantities.')),
          },
          { title: 'MISSING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: t.Optional(
              t.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          },
          { title: 'OVERLAPPING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_MODEL')),
            description: t.Optional(
              t.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          },
          { title: 'INVALID_PRICING_MODEL' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          },
          { title: 'FIXED_PRICE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: t.Optional(
              t.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          },
          { title: 'INVALID_PRICING_TIER_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal("The currency code is different from the plan's currency code."),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsPatch400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('UNSUPPORTED_PATCH_OPERATION')),
            description: t.Optional(
              t.Literal('The specified patch operation not supported for this field.'),
            ),
          },
          { title: 'UNSUPPORTED_PATCH_OPERATION' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PATCH_PATH')),
            description: t.Optional(t.Literal('The specified field cannot be patched.')),
          },
          { title: 'INVALID_PATCH_PATH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PATCH_PATH')),
            description: t.Optional(
              t.Literal('Multiple operations on the same field are not allowed.'),
            ),
          },
          { title: 'INVALID_PATCH_PATH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MIN_LENGTH')),
            description: t.Optional(t.Literal('The value of a field is too short.')),
          },
          { title: 'INVALID_STRING_MIN_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too small.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too large.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUEST_BODY')),
            description: t.Optional(t.Literal('Request body is missing.')),
          },
          { title: 'MISSING_REQUEST_BODY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsPatch422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid subscription status for patch action; subscription status should be either active or suspended.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_STATUS_INVALID' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CARD_SUBSCRIPTIONS_NOT_ENABLED')),
            description: t.Optional(
              t.Literal(
                'The account is not setup to be able to process subscriptions funded by card payments. Please contact PayPal customer support.',
              ),
            ),
          },
          { title: 'CARD_SUBSCRIPTIONS_NOT_ENABLED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('3DS_CARDS_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Cards that require 3DS authentication not supported.'),
            ),
          },
          { title: '3DS_CARDS_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('BILLING_CYCLE_EXECUTION_COMPLETED')),
            description: t.Optional(
              t.Literal(
                'Update cannot be performed on a billing cycle that has completed execution.',
              ),
            ),
          },
          { title: 'BILLING_CYCLE_EXECUTION_COMPLETED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE')),
            description: t.Optional(
              t.Literal(
                'The new outstanding balance cannot be greater than the current outstanding balance.',
              ),
            ),
          },
          { title: 'AMOUNT_GREATER_THAN_OUTSTANDING_BALANCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_TOTAL_CYCLES')),
            description: t.Optional(
              t.Literal(
                'The total cycles cannot be less than the number of billing cycles completed.',
              ),
            ),
          },
          { title: 'INVALID_BILLING_TOTAL_CYCLES' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: t.Optional(t.Literal('Free tiers are not supported.')),
          },
          { title: 'INVALID_PRICING_TIER_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: t.Optional(t.Literal('Tier(s) are missing for some quantities.')),
          },
          { title: 'MISSING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: t.Optional(
              t.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          },
          { title: 'OVERLAPPING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_MODEL')),
            description: t.Optional(
              t.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          },
          { title: 'INVALID_PRICING_MODEL' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          },
          { title: 'FIXED_PRICE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: t.Optional(
              t.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          },
          { title: 'INVALID_PRICING_TIER_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_START_TIME')),
            description: t.Optional(
              t.Literal(
                'The start time cannot be updated for a subscription that has been activated.',
              ),
            ),
          },
          { title: 'INVALID_START_TIME' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal("The currency code is different from the subscription's currency code."),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsRevise400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too small.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('The integer value of a field is too large.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUEST_BODY')),
            description: t.Optional(t.Literal('Request body is missing.')),
          },
          { title: 'MISSING_REQUEST_BODY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsRevise404Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_RESOURCE_ID')),
          description: t.Optional(t.Literal('Requested resource ID was not found.')),
        },
        { title: 'INVALID_RESOURCE_ID' },
      ),
    ),
  ),
})

export const SubscriptionsRevise422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PLAN_PRODUCT_NOT_COMPATIBLE')),
            description: t.Optional(
              t.Literal('The old and the new plans should be for the same product.'),
            ),
          },
          { title: 'PLAN_PRODUCT_NOT_COMPATIBLE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_BILLING_CYCLE_SEQUENCE')),
            description: t.Optional(
              t.Literal('The provided billing cycle sequence is not available.'),
            ),
          },
          { title: 'INVALID_BILLING_CYCLE_SEQUENCE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_SCHEME')),
            description: t.Optional(
              t.Literal(
                'The override plan pricing scheme should be of the same type as that of the original plan.',
              ),
            ),
          },
          { title: 'INVALID_PRICING_SCHEME' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_AMOUNT')),
            description: t.Optional(t.Literal('Free tiers are not supported.')),
          },
          { title: 'INVALID_PRICING_TIER_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_PRICING_SCHEME_TIERS')),
            description: t.Optional(t.Literal('Tier(s) are missing for some quantities.')),
          },
          { title: 'MISSING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('OVERLAPPING_PRICING_SCHEME_TIERS')),
            description: t.Optional(
              t.Literal('The specified quantity overlaps with multiple pricing tiers.'),
            ),
          },
          { title: 'OVERLAPPING_PRICING_SCHEME_TIERS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_MODEL')),
            description: t.Optional(
              t.Literal('The specified pricing model is not supported for trial billing cycle.'),
            ),
          },
          { title: 'INVALID_PRICING_MODEL' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('FIXED_PRICE_NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Fixed price is not supported for tiered pricing schemes.'),
            ),
          },
          { title: 'FIXED_PRICE_NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PRICING_TIER_QUANTITY')),
            description: t.Optional(
              t.Literal('Tier starting quantity must be less than ending quantity.'),
            ),
          },
          { title: 'INVALID_PRICING_TIER_QUANTITY' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CURRENCY_MISMATCH')),
            description: t.Optional(
              t.Literal("The currency code is different from the plan's currency code."),
            ),
          },
          { title: 'CURRENCY_MISMATCH' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsSuspend400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
          description: t.Optional(t.Literal('The value of a field is too long.')),
        },
        { title: 'INVALID_STRING_MAX_LENGTH' },
      ),
    ),
  ),
})

export const SubscriptionsSuspend422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_ACCOUNT_CLOSED')),
            description: t.Optional(t.Literal('User account locked or closed.')),
          },
          { title: 'USER_ACCOUNT_CLOSED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('SUBSCRIPTION_STATUS_INVALID')),
            description: t.Optional(
              t.Literal(
                'Invalid subscription status for suspend action; subscription status should be active.',
              ),
            ),
          },
          { title: 'SUBSCRIPTION_STATUS_INVALID' },
        ),
      ]),
    ),
  ),
})

export const SubscriptionsTransactions400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('The value of a field is invalid.')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(t.Literal('A required field is missing.')),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
      ]),
    ),
  ),
})

export const TransactionSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(
        ['COMPLETED', 'DECLINED', 'PARTIALLY_REFUNDED', 'PENDING', 'REFUNDED', 'FAILED'],
        {
          title: 'Capture Status',
          description: 'The status of the captured payment.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id: t.Readonly(
      t.String({
        minLength: 3,
        maxLength: 50,
        description: 'The PayPal-generated transaction ID.',
        readOnly: true,
      }),
    ),
    amount_with_breakdown: AmountWithBreakdownSchema,
    payer_name: t.ReadonlyOptional(NameSchema),
    payer_email: t.ReadonlyOptional(EmailAddressSchema),
    time: t.Readonly(DateTimeSchema),
  },
  { title: 'Transaction Details', description: 'The transaction details.' },
)

export const TransactionListSchema = t.Array(TransactionSchema, {
  minItems: 0,
  maxItems: 32767,
  description: 'An array of transactions.',
})

export const TransactionsListSchema = t.Object(
  {
    transactions: t.Optional(TransactionListSchema),
    total_items: t.Optional(
      t.Integer({ minimum: 0, maximum: 500000000, description: 'The total number of items.' }),
    ),
    total_pages: t.Optional(
      t.Integer({ minimum: 0, maximum: 100000000, description: 'The total number of pages.' }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'List Transactions',
    description: 'The list transactions for a subscription request details.',
  },
)

export const UpdatePricingSchemeRequestSchema = t.Object(
  {
    billing_cycle_sequence: t.Integer({
      minimum: 1,
      maximum: 99,
      description: 'The billing cycle sequence.',
    }),
    pricing_scheme: PricingSchemeSchema,
  },
  { title: 'Update Pricing Scheme', description: 'The update pricing scheme request details.' },
)

export const UpdatePricingSchemeRequestListSchema = t.Array(UpdatePricingSchemeRequestSchema, {
  minItems: 1,
  maxItems: 99,
  description: 'An array of pricing schemes.',
})

export const UpdatePricingSchemesListRequestSchema = t.Object(
  { pricing_schemes: UpdatePricingSchemeRequestListSchema },
  {
    title: 'Update Pricing Scheme Request',
    description: 'The update pricing scheme request details.',
  },
)
